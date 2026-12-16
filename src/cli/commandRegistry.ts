import { EDUCATION_DATA, PROFILE_DATA, PROJECTS_DATA, SKILL_DOMAINS } from '@/data/profile';
import { getStoredRemaining, sendPortfolioQuestion, unlockChatWithCode } from '@/services/chatService';
import { Language, ViewMode } from '@/types/portfolio';
import { VFS_TREE, VfsDirectory } from './vfs';

export type OutputTone = 'default' | 'accent' | 'cyan' | 'muted' | 'error' | 'success';

export interface OutputLine {
  text: string;
  tone?: OutputTone;
  link?: {
    label: string;
    url: string;
  };
}

export interface CommandContext {
  lang: Language;
  setLang: (lang: Language) => void;
  setViewMode: (mode: ViewMode) => void;
  cwd: VfsDirectory;
  setCwd: (dir: VfsDirectory) => void;
  clearHistory: () => void;
  copyToClipboard: (text: string) => Promise<boolean>;
}

export interface CliCommand {
  name: string;
  aliases?: string[];
  usage: string;
  description: {
    en: string;
    vi: string;
  };
  execute: (args: string[], ctx: CommandContext) => Promise<OutputLine[]> | OutputLine[];
}

export const COMMAND_REGISTRY: CliCommand[] = [
  {
    name: '/help',
    aliases: ['help', '?'],
    usage: '/help',
    description: {
      en: 'List all available CLI commands and usage syntax',
      vi: 'Hiển thị danh sách toàn bộ lệnh CLI và hướng dẫn sử dụng',
    },
    execute: (_, ctx) => {
      const isVi = ctx.lang === 'vi';
      const header: OutputLine[] = [
        {
          text: isVi
            ? 'DANH SÁCH LỆNH HỆ THỐNG (Hỗ trợ gõ có dấu "/" hoặc không có "/", nhấn Tab để tự động điền):'
            : 'AVAILABLE SHELL COMMANDS (Supports both "/cmd" and "cmd", press Tab for autocomplete):',
          tone: 'cyan',
        },
        { text: '--------------------------------------------------------------------------------', tone: 'muted' },
      ];

      const rows: OutputLine[] = COMMAND_REGISTRY.map((cmd) => ({
        text: `  ${cmd.usage.padEnd(24)} — ${cmd.description[ctx.lang]}`,
        tone: 'default',
      }));

      const footer: OutputLine[] = [
        { text: '--------------------------------------------------------------------------------', tone: 'muted' },
        {
          text: isVi
            ? 'Mẹo: Dùng phím mũi tên [↑ / ↓] để xem lại lịch sử lệnh, hoặc nhập "/gui" để chuyển sang giao diện đồ họa.'
            : 'Tip: Use [↑ / ↓] arrows for command history, or run "/gui" to switch to Graphical Mode.',
          tone: 'muted',
        },
      ];

      return [...header, ...rows, ...footer];
    },
  },
  {
    name: '/whoami',
    aliases: ['whoami', 'about'],
    usage: '/whoami',
    description: {
      en: 'Display engineer identity, target roles, and core philosophy',
      vi: 'Xem thông tin định vị cá nhân, vị trí mục tiêu và triết lý kỹ thuật',
    },
    execute: (_, ctx) => {
      const isVi = ctx.lang === 'vi';
      return [
        { text: `${PROFILE_DATA.fullName} (${PROFILE_DATA.nickname})`, tone: 'accent' },
        { text: `Roles    : ${PROFILE_DATA.roles.join(' / ')}`, tone: 'cyan' },
        { text: `Location : ${PROFILE_DATA.location[ctx.lang]}`, tone: 'default' },
        { text: `Status   : ${PROFILE_DATA.availability[ctx.lang]}`, tone: 'success' },
        { text: '' },
        {
          text: isVi ? 'Triết lý phát triển:' : 'Engineering Focus:',
          tone: 'cyan',
        },
        { text: `  ${PROFILE_DATA.tagline[ctx.lang]}`, tone: 'default' },
      ];
    },
  },
  {
    name: '/neofetch',
    aliases: ['neofetch'],
    usage: '/neofetch',
    description: {
      en: 'Display system spec summary with ASCII emblem',
      vi: 'Hiển thị thông số hệ thống và cấu hình kỹ sư dạng Neofetch',
    },
    execute: (_, ctx) => {
      return [
        { text: '   ██████╗ ██████╗  ██████╗ ', tone: 'accent' },
        { text: '  ██╔════╝ ██╔══██╗██╔════╝     gbghost@portfolio-se', tone: 'accent' },
        { text: '  ██║  ███╗██████╔╝██║  ███╗    -------------------------', tone: 'accent' },
        { text: `  ██║   ██║██╔══██╗██║   ██║    Name   : ${PROFILE_DATA.fullName}`, tone: 'cyan' },
        { text: `  ╚██████╔╝██████╔╝╚██████╔╝    Roles  : SE / BE / Full-Stack`, tone: 'cyan' },
        { text: `   ╚═════╝ ╚═════╝  ╚═════╝     GPA    : ${EDUCATION_DATA.gpa}`, tone: 'cyan' },
        { text: `                                Stack  : TS, Node.js, C++, SQL, Docker`, tone: 'default' },
        { text: `                                Shell  : gbghost-sh v2.0 (${ctx.lang.toUpperCase()})`, tone: 'muted' },
      ];
    },
  },
  {
    name: '/ask',
    aliases: ['ask', 'ai'],
    usage: '/ask <question>',
    description: {
      en: 'Ask AI career assistant about Bao (max 5 questions; supports --status)',
      vi: 'Hỏi trợ lý AI về Bảo (tối đa 5 câu; hỗ trợ --status)',
    },
    execute: async (args, ctx) => {
      const isVi = ctx.lang === 'vi';
      const query = args.join(' ').trim();

      if (!query || query === '--status') {
        const rem = getStoredRemaining();
        return [
          {
            text: isVi
              ? `Trạng thái Trợ lý AI: Còn lại ${rem}/5 lượt hỏi. Cú pháp: /ask <câu hỏi của bạn>`
              : `AI Assistant Status: ${rem}/5 questions remaining. Usage: /ask <your question>`,
            tone: 'cyan',
          },
        ];
      }

      if (query.startsWith('--unlock ')) {
        const code = query.replace('--unlock ', '').trim();
        if (!code) {
          return [
            {
              text: isVi ? 'Vui lòng nhập mã sau cờ --unlock.' : 'Please provide a code after --unlock.',
              tone: 'error',
            },
          ];
        }
        const res = await unlockChatWithCode(code);
        return [
          {
            text: res.message,
            tone: res.success ? 'success' : 'error',
          },
        ];
      }

      if (getStoredRemaining() <= 0) {
        return [
          {
            text: isVi
              ? 'Bạn đã sử dụng hết 5 lượt hỏi trong 24 giờ qua. Vui lòng liên hệ trực tiếp qua email:'
              : 'You have used all 5 questions in the last 24 hours. Please reach out directly via email:',
            tone: 'error',
          },
          {
            text: `  ${PROFILE_DATA.contact.email}`,
            tone: 'accent',
          },
        ];
      }

      try {
        const result = await sendPortfolioQuestion(query, []);
        return [
          { text: result.reply, tone: 'default' },
          {
            text: isVi
              ? `[Lượt hỏi còn lại: ${result.remaining}/5]`
              : `[Questions remaining: ${result.remaining}/5]`,
            tone: 'muted',
          },
        ];
      } catch (err) {
        return [
          {
            text:
              err instanceof Error
                ? err.message
                : isVi
                  ? 'Không thể kết nối đến máy chủ trợ lý AI.'
                  : 'Failed to communicate with AI assistant.',
            tone: 'error',
          },
        ];
      }
    },
  },
  {
    name: '/skills',
    aliases: ['skills'],
    usage: '/skills',
    description: {
      en: 'Inspect technical stack grouped by engineering domains',
      vi: 'Xem hệ sinh thái công nghệ phân theo từng miền kỹ thuật',
    },
    execute: (_, ctx) => {
      const isVi = ctx.lang === 'vi';
      const lines: OutputLine[] = [
        {
          text: isVi
            ? 'HỆ SINH THÁI CÔNG NGHỆ (Chuyên sâu [CORE] vs Thực hành [WORK]):'
            : 'TECHNICAL DOMAINS ([CORE] = Deep Focus, [WORK] = Working Knowledge):',
          tone: 'cyan',
        },
      ];

      SKILL_DOMAINS.forEach((domain) => {
        lines.push({ text: '' });
        lines.push({ text: `[+] ${domain.title[ctx.lang]}`, tone: 'accent' });
        const formatted = domain.skills
          .map((s) => `${s.name} ${s.depth === 'core' ? '[CORE]' : '[WORK]'}`)
          .join('  |  ');
        lines.push({ text: `    ${formatted}`, tone: 'default' });
      });

      return lines;
    },
  },
  {
    name: '/projects',
    aliases: ['projects'],
    usage: '/projects [slug]',
    description: {
      en: 'List all featured projects or inspect architecture of a specific project',
      vi: 'Liệt kê các dự án hoặc xem chi tiết kiến trúc (vd: /projects quizforge)',
    },
    execute: (args, ctx) => {
      const isVi = ctx.lang === 'vi';
      const target = args[0]?.toLowerCase().replace(/\.md$/, '');

      if (!target) {
        const out: OutputLine[] = [
          {
            text: isVi
              ? 'DANH SÁCH DỰ ÁN TIÊU BIỂU (Gõ "/projects <tên>" để xem phân tích kiến trúc):'
              : 'FEATURED PROJECTS (Run "/projects <slug>" for full architectural breakdown):',
            tone: 'cyan',
          },
        ];

        PROJECTS_DATA.forEach((p, idx) => {
          out.push({ text: '' });
          out.push({
            text: `  0${idx + 1}. ${p.title} (slug: ${p.slug}) — [${p.status.toUpperCase()}]`,
            tone: 'accent',
          });
          out.push({ text: `      ${p.subtitle[ctx.lang]}`, tone: 'default' });
          out.push({ text: `      Stack: ${p.techStack.join(', ')}`, tone: 'muted' });
          out.push({
            text: `      Repo : `,
            tone: 'muted',
            link: { label: p.repoUrl, url: p.repoUrl },
          });
        });

        return out;
      }

      const found = PROJECTS_DATA.find(
        (p) => p.slug.toLowerCase() === target || p.id.toLowerCase() === target
      );

      if (!found) {
        return [
          {
            text: isVi
              ? `Không tìm thấy dự án "${target}". Các slug hợp lệ: ${PROJECTS_DATA.map((p) => p.slug).join(', ')}`
              : `Project "${target}" not found. Available slugs: ${PROJECTS_DATA.map((p) => p.slug).join(', ')}`,
            tone: 'error',
          },
        ];
      }

      const vfsProject = VFS_TREE['~/projects'].find((n) => n.name === `${found.slug}.md`);
      const rawLines = vfsProject?.renderContent ? vfsProject.renderContent(ctx.lang) : [];
      return [
        ...rawLines.map((line) => ({
          text: line,
          tone: (line.startsWith('[') || line.startsWith('PROJECT') ? 'accent' : 'default') as OutputTone,
        })),
        {
          text: 'Direct Link: ',
          tone: 'cyan',
          link: { label: found.repoUrl, url: found.repoUrl },
        },
      ];
    },
  },
  {
    name: '/education',
    aliases: ['education', 'edu'],
    usage: '/education',
    description: {
      en: 'View academic background at HCMUS and career objectives',
      vi: 'Xem thông tin học vấn tại HCMUS và mục tiêu nghề nghiệp',
    },
    execute: (_, ctx) => {
      const node = VFS_TREE['~'].find((n) => n.name === 'education.md');
      const lines = node?.renderContent ? node.renderContent(ctx.lang) : [];
      return lines.map((line) => ({
        text: line,
        tone: (line.startsWith('#') ? 'accent' : 'default') as OutputTone,
      }));
    },
  },
  {
    name: '/gpa',
    aliases: ['gpa'],
    usage: '/gpa',
    description: {
      en: 'Inspect cumulative GPA and accumulated academic credits',
      vi: 'Tra cứu nhanh điểm trung bình tích lũy (GPA) và số tín chỉ',
    },
    execute: (_, ctx) => {
      const isVi = ctx.lang === 'vi';
      return [
        {
          text: isVi ? 'CHỈ SỐ HỌC TẬP (HCMUS - KỸ THUẬT PHẦN MỀM):' : 'ACADEMIC METRICS (HCMUS - SOFTWARE ENGINEERING):',
          tone: 'cyan',
        },
        { text: `  Cumulative GPA : ${EDUCATION_DATA.gpa}`, tone: 'accent' },
        { text: `  Credits Earned : ${EDUCATION_DATA.credits}`, tone: 'default' },
        { text: `  Academic Period: ${EDUCATION_DATA.period}`, tone: 'muted' },
      ];
    },
  },
  {
    name: '/contact',
    aliases: ['contact'],
    usage: '/contact [--copy]',
    description: {
      en: 'Display Email, GitHub, LinkedIn (add --copy to copy email)',
      vi: 'Hiển thị Email, GitHub, LinkedIn (thêm --copy để sao chép email)',
    },
    execute: async (args, ctx) => {
      const isVi = ctx.lang === 'vi';
      const shouldCopy = args.includes('--copy') || args.includes('copy');
      const output: OutputLine[] = [
        { text: isVi ? 'KÊNH LIÊN HỆ TRỰC TIẾP:' : 'DIRECT CONTACT CHANNELS:', tone: 'cyan' },
        {
          text: `  Email    : ${PROFILE_DATA.contact.email}`,
          tone: 'accent',
        },
        {
          text: '  GitHub   : ',
          tone: 'default',
          link: { label: PROFILE_DATA.contact.github, url: PROFILE_DATA.contact.github },
        },
        {
          text: '  LinkedIn : ',
          tone: 'default',
          link: { label: 'Gia Bảo Phạm (LinkedIn)', url: PROFILE_DATA.contact.linkedin },
        },
      ];

      if (shouldCopy) {
        const ok = await ctx.copyToClipboard(PROFILE_DATA.contact.email);
        output.push({
          text: ok
            ? isVi
              ? `✓ Đã sao chép ${PROFILE_DATA.contact.email} vào clipboard.`
              : `✓ Copied ${PROFILE_DATA.contact.email} to clipboard.`
            : isVi
              ? '! Không thể truy cập clipboard tự động.'
              : '! Clipboard access blocked by browser.',
          tone: ok ? 'success' : 'error',
        });
      }

      return output;
    },
  },
  {
    name: '/ls',
    aliases: ['ls', 'dir'],
    usage: '/ls',
    description: {
      en: 'List files and directories in the current virtual directory',
      vi: 'Liệt kê các tệp và thư mục trong thư mục ảo hiện tại',
    },
    execute: (_, ctx) => {
      const entries = VFS_TREE[ctx.cwd] || [];
      return [
        { text: `Directory: ${ctx.cwd}`, tone: 'muted' },
        ...entries.map((item) => ({
          text: `${item.permissions}  ${item.size.padStart(5)}  ${item.name}`,
          tone: (item.type === 'dir' ? 'cyan' : 'default') as OutputTone,
        })),
      ];
    },
  },
  {
    name: '/cd',
    aliases: ['cd'],
    usage: '/cd <dir>',
    description: {
      en: 'Change virtual directory (e.g. /cd projects or /cd ~)',
      vi: 'Chuyển thư mục ảo (vd: /cd projects hoặc /cd ~)',
    },
    execute: (args, ctx) => {
      const target = (args[0] || '~').replace(/\/$/, '');
      if (target === '~' || target === '' || target === '..') {
        ctx.setCwd('~');
        return [{ text: 'Moved to ~', tone: 'muted' }];
      }
      if (target === 'projects' || target === '~/projects') {
        ctx.setCwd('~/projects');
        return [{ text: 'Moved to ~/projects', tone: 'muted' }];
      }
      return [
        {
          text:
            ctx.lang === 'vi'
              ? `cd: ${target}: Không tồn tại thư mục này`
              : `cd: ${target}: No such directory`,
          tone: 'error',
        },
      ];
    },
  },
  {
    name: '/cat',
    aliases: ['cat', 'open'],
    usage: '/cat <file>',
    description: {
      en: 'Read contents of a virtual file (e.g. /cat about.txt)',
      vi: 'Đọc nội dung tệp ảo (vd: /cat about.txt hoặc /cat quizforge.md)',
    },
    execute: (args, ctx) => {
      const fileName = args[0];
      if (!fileName) {
        return [
          {
            text:
              ctx.lang === 'vi'
                ? 'Cách dùng: /cat <tên_file> (Gõ /ls để xem danh sách file)'
                : 'Usage: /cat <filename> (Run /ls to list available files)',
            tone: 'error',
          },
        ];
      }

      const entries = VFS_TREE[ctx.cwd] || [];
      const node = entries.find((n) => n.name.toLowerCase() === fileName.toLowerCase());

      if (!node) {
        return [
          {
            text:
              ctx.lang === 'vi'
                ? `cat: ${fileName}: Không tìm thấy tệp trong ${ctx.cwd}`
                : `cat: ${fileName}: No such file in ${ctx.cwd}`,
            tone: 'error',
          },
        ];
      }

      if (node.type === 'dir') {
        return [
          {
            text: `cat: ${fileName}: Is a directory. Use "/cd ${fileName.replace('/', '')}" instead.`,
            tone: 'error',
          },
        ];
      }

      const content = node.renderContent ? node.renderContent(ctx.lang) : [];
      return content.map((line) => ({ text: line, tone: 'default' }));
    },
  },
  {
    name: '/lang',
    aliases: ['lang'],
    usage: '/lang [en|vi]',
    description: {
      en: 'Switch CLI & system language between English and Vietnamese',
      vi: 'Chuyển đổi ngôn ngữ hiển thị giữa Tiếng Anh (en) và Tiếng Việt (vi)',
    },
    execute: (args, ctx) => {
      const next = args[0]?.toLowerCase();
      if (next === 'en' || next === 'vi') {
        ctx.setLang(next);
        return [
          {
            text:
              next === 'vi'
                ? '✓ Đã chuyển ngôn ngữ hệ thống sang Tiếng Việt (VI).'
                : '✓ System language switched to English (EN).',
            tone: 'success',
          },
        ];
      }
      const toggled: Language = ctx.lang === 'en' ? 'vi' : 'en';
      ctx.setLang(toggled);
      return [
        {
          text:
            toggled === 'vi'
              ? '✓ Đã chuyển ngôn ngữ sang Tiếng Việt (VI). Dùng "/lang en" để quay lại Tiếng Anh.'
              : '✓ Switched language to English (EN). Run "/lang vi" for Vietnamese.',
          tone: 'success',
        },
      ];
    },
  },
  {
    name: '/gui',
    aliases: ['gui', 'exit'],
    usage: '/gui',
    description: {
      en: 'Switch to pure Graphical User Interface (GUI Mode)',
      vi: 'Chuyển sang chế độ Giao diện Đồ họa thuần túy (GUI Mode)',
    },
    execute: (_, ctx) => {
      ctx.setViewMode('gui');
      return [{ text: 'Switching to GUI Mode...', tone: 'success' }];
    },
  },
  {
    name: '/clear',
    aliases: ['clear', 'cls'],
    usage: '/clear',
    description: {
      en: 'Clear terminal scrollback buffer',
      vi: 'Xóa sạch màn hình lịch sử dòng lệnh',
    },
    execute: (_, ctx) => {
      ctx.clearHistory();
      return [];
    },
  },
];

export function resolveCommand(rawInput: string): { command?: CliCommand; args: string[]; cmdToken: string } {
  const trimmed = rawInput.trim();
  const tokens = trimmed.split(/\s+/);
  const cmdToken = tokens[0]?.toLowerCase() || '';
  const args = tokens.slice(1);

  const normalized = cmdToken.startsWith('/') ? cmdToken : `/${cmdToken}`;
  const command = COMMAND_REGISTRY.find(
    (c) =>
      c.name.toLowerCase() === normalized ||
      c.aliases?.some((alias) => alias.toLowerCase() === cmdToken || `/${alias.toLowerCase()}` === normalized)
  );

  return { command, args, cmdToken };
}