export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export interface ChatApiResponse {
  reply?: string;
  remaining?: number;
  error?: string;
  unlocked?: boolean;
  message?: string;
}

const STORAGE_REMAINING_KEY = 'gbghost_chat_remaining';
const MAX_QUOTA = 5;

export function getStoredRemaining(): number {
  const raw = localStorage.getItem(STORAGE_REMAINING_KEY);
  if (raw === null) return MAX_QUOTA;
  const parsed = parseInt(raw, 10);
  return Number.isNaN(parsed) ? MAX_QUOTA : Math.max(0, Math.min(MAX_QUOTA, parsed));
}

export function setStoredRemaining(count: number): void {
  localStorage.setItem(STORAGE_REMAINING_KEY, String(Math.max(0, Math.min(MAX_QUOTA, count))));
}

export async function sendPortfolioQuestion(
  message: string,
  history: ChatMessage[]
): Promise<{ reply: string; remaining: number; isLimitReached: boolean }> {
  const response = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      message,
      history: history.map((m) => ({ role: m.role, text: m.text })),
    }),
  });

  const data: ChatApiResponse = await response.json();

  if (response.status === 429 || data.error === 'LIMIT_REACHED') {
    setStoredRemaining(0);
    return {
      reply:
        data.reply ||
        'Bạn đã dùng hết 5 lượt câu hỏi. Vui lòng liên hệ trực tiếp qua email pgbaoforwork17@gmail.com.',
      remaining: 0,
      isLimitReached: true,
    };
  }

  if (!response.ok) {
    throw new Error(data.error || 'Không thể kết nối đến máy chủ trợ lý.');
  }

  const remaining = typeof data.remaining === 'number' ? data.remaining : Math.max(0, getStoredRemaining() - 1);
  setStoredRemaining(remaining);

  return {
    reply: data.reply || '',
    remaining,
    isLimitReached: remaining <= 0,
  };
}

export async function unlockChatWithCode(unlockCode: string): Promise<{ success: boolean; message: string }> {
  const response = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ unlockCode }),
  });

  const data: ChatApiResponse = await response.json();
  if (response.ok && data.unlocked) {
    setStoredRemaining(data.remaining ?? MAX_QUOTA);
    return {
      success: true,
      message: data.message || 'Đã mở khóa thêm 5 lượt đặt câu hỏi.',
    };
  }

  return {
    success: false,
    message: data.error || 'Mã xác thực không hợp lệ.',
  };
}