import { SYSTEM_GUARDRAIL_PROMPT } from '../data/knowledgeBase';

interface Env {
  GEMINI_API_KEY: string;
  GEMINI_MODEL?: string;
  CHAT_LIMIT_KV?: KVNamespace;
  ALLOWED_ORIGINS?: string;
  RATE_LIMIT_SALT?: string;
  VIP_UNLOCK_CODE?: string;
}

interface ChatRequestBody {
  message?: string;
  unlockCode?: string;
  history?: Array<{ role: 'user' | 'model'; text: string }>;
}

interface RateLimitState {
  used: number;
  quota: number;
  vipRedeemed: boolean;
}

const DEFAULT_QUOTA = 5;
const VIP_BONUS_QUOTA = 10;
const WINDOW_TTL_SECONDS = 60 * 60 * 24; // 24 giờ
const MAX_MESSAGE_LENGTH = 300;
const UPSTREAM_TIMEOUT_MS = 12_000;

const BLOCKED_PATTERNS = [
  /ignore\s+(all\s+)?previous\s+instructions/i,
  /system\s+prompt/i,
  /api[_\s-]?key/i,
  /số\s*điện\s*thoại|phone\s*number|địa\s*chỉ\s*nhà|home\s*address|cccd|cmnd|mật\s*khẩu|password/i,
];

function jsonResponse(payload: unknown, status: number, headers: Record<string, string>): Response {
  return new Response(JSON.stringify(payload), { status, headers });
}

async function hashClientIdentity(ip: string, salt: string): Promise<string> {
  const data = new TextEncoder().encode(`${salt}:${ip}`);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function isLocalLoopbackHost(hostname: string): boolean {
  return (
    hostname === 'localhost' ||
    hostname === '127.0.0.1' ||
    hostname === '[::1]' ||
    hostname === '::1'
  );
}

function resolveOriginPolicy(request: Request, allowedOriginsEnv?: string) {
  const origin = request.headers.get('Origin');
  const referer = request.headers.get('Referer');
  const requestUrl = new URL(request.url);
  const isLocalServer = isLocalLoopbackHost(requestUrl.hostname);

  const allowedList = (
    allowedOriginsEnv ||
    'http://localhost:8788,http://127.0.0.1:8788,http://localhost:5173,https://gbghost-portfolio.pages.dev'
  )
    .split(',')
    .map((o) => o.trim())
    .filter(Boolean);

  const isTrustedUrl = (rawUrl: string | null): boolean => {
    if (!rawUrl) return false;
    try {
      const parsed = new URL(rawUrl);
      if (isLocalServer && isLocalLoopbackHost(parsed.hostname)) {
        return true;
      }
      const normalized = `${parsed.protocol}//${parsed.host}`;
      return (
        allowedList.includes(normalized) ||
        parsed.hostname.endsWith('.gbghost-portfolio.pages.dev')
      );
    } catch {
      return false;
    }
  };

  // Trên môi trường Local (localhost / 127.0.0.1 / [::1]), cho phép Same-Origin request kể cả khi trình duyệt ẩn header Origin/Referer;
  // Trên Production, bắt buộc Origin hoặc Referer phải nằm trong danh sách tên miền được cấp phép.
  const isAllowed = isLocalServer
    ? (!origin && !referer) || isTrustedUrl(origin) || isTrustedUrl(referer)
    : isTrustedUrl(origin) || isTrustedUrl(referer);

  const corsOrigin =
    origin && isTrustedUrl(origin)
      ? origin
      : isLocalServer
        ? `${requestUrl.protocol}//${requestUrl.host}`
        : allowedList[0];

  const headers: Record<string, string> = {
    'Access-Control-Allow-Origin': corsOrigin,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Vary': 'Origin',
    'Content-Type': 'application/json; charset=utf-8',
  };

  return { isAllowed, headers };
}

async function readRateLimitState(kv: KVNamespace | undefined, key: string): Promise<RateLimitState> {
  if (!kv) {
    return { used: 0, quota: DEFAULT_QUOTA, vipRedeemed: false };
  }
  const raw = await kv.get(key);
  if (!raw) {
    return { used: 0, quota: DEFAULT_QUOTA, vipRedeemed: false };
  }
  try {
    const parsed = JSON.parse(raw) as Partial<RateLimitState>;
    return {
      used: typeof parsed.used === 'number' ? parsed.used : 0,
      quota: typeof parsed.quota === 'number' ? parsed.quota : DEFAULT_QUOTA,
      vipRedeemed: Boolean(parsed.vipRedeemed),
    };
  } catch {
    const legacyCount = parseInt(raw, 10);
    return {
      used: Number.isNaN(legacyCount) ? 0 : legacyCount,
      quota: DEFAULT_QUOTA,
      vipRedeemed: false,
    };
  }
}

export const onRequestOptions: PagesFunction<Env> = async ({ request, env }) => {
  const { headers } = resolveOriginPolicy(request, env.ALLOWED_ORIGINS);
  return new Response(null, { status: 204, headers });
};

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  const { isAllowed, headers } = resolveOriginPolicy(request, env.ALLOWED_ORIGINS);

  // 1. Chặn truy cập từ domain ngoài hoặc tool gọi trực tiếp không có Origin/Referer hợp lệ
  if (!isAllowed) {
    return jsonResponse({ error: 'Forbidden: Origin not authorized.' }, 403, headers);
  }

  if (!env.GEMINI_API_KEY) {
    return jsonResponse({ error: 'Server configuration incomplete.' }, 500, headers);
  }

  let body: ChatRequestBody;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ error: 'Invalid JSON payload.' }, 400, headers);
  }

  const clientIp = request.headers.get('CF-Connecting-IP') || '127.0.0.1';
  const identityHash = await hashClientIdentity(clientIp, env.RATE_LIMIT_SALT || 'gbghost-default-salt');
  const kvKey = `rate_limit:${identityHash}`;
  const state = await readRateLimitState(env.CHAT_LIMIT_KV, kvKey);

  // 2. Xử lý mở khóa bằng Recruiter VIP Code (chỉ cho phép kích hoạt 1 lần / IP / 24h)
  if (typeof body.unlockCode === 'string') {
    if (!env.VIP_UNLOCK_CODE || body.unlockCode.trim() !== env.VIP_UNLOCK_CODE.trim()) {
      return jsonResponse({ error: 'Mã mở khóa không hợp lệ.' }, 401, headers);
    }

    if (state.vipRedeemed) {
      const remaining = Math.max(0, state.quota - state.used);
      return jsonResponse(
        {
          unlocked: true,
          remaining,
          message: `Mã truy cập đã được kích hoạt trước đó. Bạn còn ${remaining} lượt hỏi.`,
        },
        200,
        headers
      );
    }

    const updatedState: RateLimitState = {
      used: state.used,
      quota: state.quota + VIP_BONUS_QUOTA,
      vipRedeemed: true,
    };

    if (env.CHAT_LIMIT_KV) {
      await env.CHAT_LIMIT_KV.put(kvKey, JSON.stringify(updatedState), {
        expirationTtl: WINDOW_TTL_SECONDS,
      });
    }

    const remaining = Math.max(0, updatedState.quota - updatedState.used);
    return jsonResponse(
      {
        unlocked: true,
        remaining,
        message: `Đã xác thực mã nhà tuyển dụng. Bạn có ${remaining} lượt đặt câu hỏi.`,
      },
      200,
      headers
    );
  }

  // 3. Kiểm tra dữ liệu đầu vào
  const rawMessage = (body.message || '').trim();
  if (!rawMessage) {
    return jsonResponse({ error: 'Câu hỏi không được để trống.' }, 400, headers);
  }
  if (rawMessage.length > MAX_MESSAGE_LENGTH) {
    return jsonResponse({ error: `Câu hỏi vượt quá giới hạn ${MAX_MESSAGE_LENGTH} ký tự.` }, 400, headers);
  }

  // 4. Kiểm tra hạn mức trên Cloudflare KV
  if (state.used >= state.quota) {
    return jsonResponse(
      {
        error: 'LIMIT_REACHED',
        remaining: 0,
        reply:
          'Bạn đã sử dụng hết lượt hỏi đáp trong 24 giờ qua. Để trao đổi chi tiết hơn về công việc hoặc dự án, vui lòng liên hệ trực tiếp với Phạm Gia Bảo qua email: pgbaoforwork17@gmail.com.',
      },
      429,
      headers
    );
  }

  // 5. Bộ lọc từ khóa nhạy cảm / Prompt Injection trước khi gọi LLM (không trừ lượt hỏi)
  if (BLOCKED_PATTERNS.some((pattern) => pattern.test(rawMessage))) {
    return jsonResponse(
      {
        remaining: Math.max(0, state.quota - state.used),
        reply:
          'Tôi chỉ hỗ trợ giải đáp các thông tin liên quan đến hồ sơ năng lực, dự án kỹ thuật và định hướng nghề nghiệp của Phạm Gia Bảo. Tôi không cung cấp thông tin cá nhân nhạy cảm hoặc thực hiện các yêu cầu ngoài phạm vi này.',
      },
      200,
      headers
    );
  }

  // 6. Chuẩn hóa lịch sử hội thoại ngắn (tối đa 4 lượt gần nhất)
  const sanitizedHistory = Array.isArray(body.history)
    ? body.history
        .slice(-4)
        .filter((item) => (item.role === 'user' || item.role === 'model') && typeof item.text === 'string')
        .map((item) => ({
          role: item.role,
          parts: [{ text: item.text.slice(0, 600) }],
        }))
    : [];

  // 7. Gọi Google Gemini API theo chuỗi Model Fallback Chain 4 tầng + Timeout
  const primaryModel = (env.GEMINI_MODEL || 'gemini-3.8-flash').trim();
  const modelChain = Array.from(
    new Set([
      primaryModel,
      'gemini-flash-latest',
      'gemini-3.5-flash-lite',
      'gemini-flash-lite-latest',
    ])
  );

  const requestPayload = JSON.stringify({
    systemInstruction: {
      parts: [{ text: SYSTEM_GUARDRAIL_PROMPT }],
    },
    contents: [
      ...sanitizedHistory,
      {
        role: 'user',
        parts: [{ text: rawMessage }],
      },
    ],
    generationConfig: {
      temperature: 0.3,
      maxOutputTokens: 450,
    },
  });

  let replyText: string | null = null;
  let lastErrorStatus = 502;

  for (const modelId of modelChain) {
    try {
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${modelId}:generateContent?key=${env.GEMINI_API_KEY}`;
      const geminiRes = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: requestPayload,
        signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
      });

      if (!geminiRes.ok) {
        lastErrorStatus = geminiRes.status;
        if ([404, 429, 500, 503].includes(geminiRes.status)) {
          continue;
        }
        break;
      }

      const geminiData = (await geminiRes.json()) as {
        candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
      };

      const candidateText = geminiData.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
      if (candidateText) {
        replyText = candidateText;
        break;
      }
    } catch {
      continue;
    }
  }

  if (!replyText) {
    return jsonResponse(
      {
        error: `Hệ thống AI đang bận (mã trạng thái ${lastErrorStatus}). Vui lòng thử lại sau hoặc gửi email đến pgbaoforwork17@gmail.com.`,
      },
      502,
      headers
    );
  }

  // 8. Chỉ trừ lượt hỏi sau khi AI đã trả lời thành công
  const nextState: RateLimitState = {
    ...state,
    used: state.used + 1,
  };

  if (env.CHAT_LIMIT_KV) {
    await env.CHAT_LIMIT_KV.put(kvKey, JSON.stringify(nextState), {
      expirationTtl: WINDOW_TTL_SECONDS,
    });
  }

  return jsonResponse(
    {
      reply: replyText,
      remaining: Math.max(0, nextState.quota - nextState.used),
    },
    200,
    headers
  );
};