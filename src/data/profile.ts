import { EducationInfo, ProjectItem, SkillDomain } from '@/types/portfolio';

export const PROFILE_DATA = {
  fullName: 'Phạm Gia Bảo',
  nickname: 'GBGhost',
  githubHandle: 'GBGhost17',
  avatar: {
    url: 'https://github.com/GBGhost17.png',
    alt: 'Phạm Gia Bảo (GBGhost) — AI Agent, Automation & Software Engineer',
  },
  roles: [
    'AI Agent & Automation Developer',
    'Software Engineer',
    'Backend Engineer',
    'Full-Stack Developer',
  ],
  location: {
    en: 'Ho Chi Minh City, Vietnam',
    vi: 'TP. Hồ Chí Minh, Việt Nam',
  },
  availability: {
    en: 'Open to AI Agent & Automation / Software Engineer Intern Opportunities',
    vi: 'Sẵn sàng cho vị trí Thực tập sinh AI Agent & Automation / Software Engineer',
  },
  tagline: {
    en: 'Focused on building reliable AI agent workflows, browser/API automation, and Clean Architecture backend systems that solve real-world operational problems.',
    vi: 'Tập trung xây dựng các luồng AI Agent ổn định, tự động hóa quy trình (Automation) và hệ thống backend kiến trúc sạch (Clean Architecture) giải quyết bài toán thực tế.',
  },
  contact: {
    email: 'pgbaoforwork17@gmail.com',
    github: 'https://github.com/GBGhost17',
    linkedin: 'https://www.linkedin.com/in/pgbao17/',
  },
};

export const SKILL_DOMAINS: SkillDomain[] = [
  {
    id: 'ai-automation',
    title: {
      en: 'AI Agents & Workflow Automation',
      vi: 'AI Agents & Tự động hóa Quy trình',
    },
    description: {
      en: 'Designing LLM-powered workflows, browser automation pipelines, and safety guardrails.',
      vi: 'Thiết kế luồng xử lý ứng dụng LLM, tự động hóa trình duyệt và các cơ chế kiểm soát an toàn.',
    },
    skills: [
      { name: 'LLM APIs (Gemini, OpenAI, Groq)', depth: 'core' },
      { name: 'Playwright Automation', depth: 'core' },
      { name: 'Prompt Engineering', depth: 'core' },
      { name: 'Workflow Automation', depth: 'core' },
      { name: 'Human-in-the-Loop Guardrails', depth: 'working' },
    ],
  },
  {
    id: 'languages',
    title: {
      en: 'Core Languages & Low-Level',
      vi: 'Ngôn ngữ Cốt lõi & Nền tảng',
    },
    description: {
      en: 'Strong foundation in scripting, type safety, memory management, and relational querying.',
      vi: 'Nền tảng vững chắc về lập trình tự động hóa, an toàn kiểu dữ liệu, quản lý bộ nhớ và truy vấn quan hệ.',
    },
    skills: [
      { name: 'Python', depth: 'core' },
      { name: 'TypeScript', depth: 'core' },
      { name: 'JavaScript', depth: 'core' },
      { name: 'Kotlin', depth: 'working' },
      { name: 'C++', depth: 'core' },
      { name: 'SQL', depth: 'core' },
    ],
  },
  {
    id: 'backend',
    title: {
      en: 'Backend & System Architecture',
      vi: 'Backend & Kiến trúc Hệ thống',
    },
    description: {
      en: 'Designing modular services, strict API contracts, and clean separation of concerns.',
      vi: 'Thiết kế dịch vụ phân module, hợp đồng API chặt chẽ và phân tách tầng nghiệp vụ rõ ràng.',
    },
    skills: [
      { name: 'FastAPI', depth: 'core' },
      { name: 'Node.js', depth: 'core' },
      { name: 'RESTful APIs', depth: 'core' },
      { name: 'Clean Architecture', depth: 'core' },
    ],
  },
  {
    id: 'databases',
    title: {
      en: 'Databases & Data Integrity',
      vi: 'Cơ sở Dữ liệu & Toàn vẹn Dữ liệu',
    },
    description: {
      en: 'Schema modeling, migrations, offline-first local storage, and ACID-compliant persistence.',
      vi: 'Thiết kế lược đồ dữ liệu, quản lý migration, lưu trữ Offline-First và đảm bảo toàn vẹn ACID.',
    },
    skills: [
      { name: 'PostgreSQL', depth: 'core' },
      { name: 'SQLite / Room DB', depth: 'core' },
      { name: 'MS SQL Server', depth: 'working' },
    ],
  },
  {
    id: 'frontend',
    title: {
      en: 'Frontend & Mobile Engineering',
      vi: 'Phát triển Giao diện Web & Mobile',
    },
    description: {
      en: 'Building responsive dashboards and native Android apps with predictable state flow.',
      vi: 'Xây dựng dashboard trực quan và ứng dụng Android native với luồng trạng thái rõ ràng.',
    },
    skills: [
      { name: 'React', depth: 'core' },
      { name: 'Tailwind CSS', depth: 'core' },
      { name: 'Android SDK (WorkManager)', depth: 'working' },
    ],
  },
  {
    id: 'devops',
    title: {
      en: 'DevOps, OS & Tooling',
      vi: 'DevOps, Hệ điều hành & Công cụ',
    },
    description: {
      en: 'Containerized deployments, Unix/Linux environments, and disciplined Git workflows.',
      vi: 'Đóng gói môi trường triển khai đồng nhất, vận hành trên Linux và quy trình Git chuẩn mực.',
    },
    skills: [
      { name: 'Docker', depth: 'core' },
      { name: 'Linux', depth: 'core' },
      { name: 'Git', depth: 'core' },
    ],
  },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'mobile-ai-agent',
    slug: 'mobile-ai-agent',
    title: 'Mobile AI Agent (SocialAgent)',
    subtitle: {
      en: 'Multi-Agent Social Media Automation & Analytics Android App',
      vi: 'Ứng dụng Di động AI Agent Đa tác tử Tự động hóa & Phân tích Mạng xã hội',
    },
    status: 'in-progress',
    role: {
      en: 'Core Developer (AI Comment Moderation & Growth Analytics)',
      vi: 'Lập trình viên Chính (Module AI Phân loại Comment & Phân tích Tăng trưởng)',
    },
    repoUrl: 'https://github.com/hi0302/hcmus-mobile-dev-project-group1',
    techStack: ['Kotlin', 'Android SDK', 'Room DB', 'WorkManager', 'Coroutines', 'LLM APIs'],
    featured: true,
    architecture: {
      problem: {
        en: 'Managing multi-channel social media engagement manually is time-consuming and prone to delayed responses or unsafe automated replies on sensitive comments.',
        vi: 'Việc quản lý tương tác trên nhiều kênh mạng xã hội thủ công tốn nhiều thời gian, dễ phản hồi chậm hoặc gặp rủi ro nếu tự động trả lời các bình luận nhạy cảm.',
      },
      solution: {
        en: 'Built an Offline-First multi-agent Android application (supporting Groq, OpenAI, and Gemini APIs) combining automated background workers, LLM comment triage, and local analytics.',
        vi: 'Xây dựng ứng dụng Android đa tác tử theo kiến trúc Offline-First (hỗ trợ Groq, OpenAI, Gemini API), kết hợp tác vụ nền tự động, phân loại bình luận bằng LLM và thống kê dữ liệu cục bộ.',
      },
      highlights: {
        en: [
          '5-Label LLM Classification & Offline Fallback: Engineered a unified comment inbox that categorizes engagement into QUESTION, PRAISE, FEEDBACK, NEGATIVE, and SPAM with rule-based offline fallback.',
          'Human-in-the-Loop Safety Guardrails: Implemented automated AI reply generation strictly for positive praise while routing inquiries to admin review and blocking toxic/spam threads.',
          'Background Automation & Offline Analytics: Utilized WorkManager and Kotlin Coroutines for periodic comment syncing, paired with Room DB and MPAndroidChart for weekly growth tracking.',
        ],
        vi: [
          'Phân loại LLM 5 nhãn & Fallback Offline: Xây dựng hộp thư comment hợp nhất tự động gắn nhãn (QUESTION, PRAISE, FEEDBACK, NEGATIVE, SPAM) kèm bộ phân loại dự phòng khi mất mạng.',
          'Cơ chế An toàn Human-in-the-Loop: Chỉ cho phép AI tự động soạn và gửi phản hồi với bình luận tích cực (PRAISE), chuyển câu hỏi sang hàng đợi Admin duyệt tay và khóa bình luận tiêu cực/spam.',
          'Tự động hóa Nền & Dashboard Tăng trưởng: Dùng WorkManager và Kotlin Coroutines để đồng bộ comment định kỳ, kết hợp Room DB và MPAndroidChart theo dõi hiệu quả đa kênh theo tuần.',
        ],
      },
    },
  },
  {
    id: 'nexus-ai',
    slug: 'nexus-ai',
    title: 'NexusAI — LinkedIn Outreach Engine',
    subtitle: {
      en: 'B2B LinkedIn Prospecting & Conversational Inbox Automation Platform',
      vi: 'Nền tảng Tự động hóa Tìm kiếm Khách hàng & Trợ lý Hội thoại LinkedIn B2B',
    },
    status: 'completed',
    role: {
      en: 'Creator & Full-Stack AI Engineer',
      vi: 'Tác giả & Kỹ sư AI Full-Stack',
    },
    repoUrl: 'https://github.com/GBGhost17/linkedin-outreach-engine',
    techStack: ['Python', 'FastAPI', 'Playwright', 'Google Gemini API', 'React', 'TypeScript', 'Google Sheets API'],
    featured: true,
    architecture: {
      problem: {
        en: 'B2B lead generation and inbox follow-ups on LinkedIn require repetitive manual profile research, message drafting, and CRM logging.',
        vi: 'Quy trình tìm kiếm khách hàng tiềm năng và chăm sóc hộp thư trên LinkedIn đòi hỏi nhiều thao tác lặp lại từ lọc hồ sơ, soạn tin nhắn cá nhân hóa đến cập nhật CRM.',
      },
      solution: {
        en: 'Developed a full-stack automation platform pairing a FastAPI + Playwright browser automation engine and Google Gemini fallback chain with a React telemetry dashboard and Google Sheets CRM sync.',
        vi: 'Phát triển nền tảng tự động hóa toàn diện kết hợp engine điều khiển trình duyệt (FastAPI + Playwright), chuỗi model dự phòng Google Gemini với dashboard React và đồng bộ Google Sheets CRM.',
      },
      highlights: {
        en: [
          'Contextual Outbound & Inbox AI: Scrapes profile headlines to generate personalized <280-char connection notes and scans unread inbox threads while preventing double-texting.',
          'Account Safety & Session Resilience: Implemented Safe Dry-Run mode for human review before sending, randomized human-like delays, and persistent cookie session recovery.',
          'Real-Time Dual-Tab CRM Sync: Automatically logs contacted leads and inbox interactions into Google Sheets (Leads & Inbox_Logs tabs) alongside live dashboard KPIs.',
        ],
        vi: [
          'AI Cá nhân hóa Outbound & Xử lý Hộp thư: Tự động thu thập thông tin hồ sơ để tạo lời mời kết nối (<280 ký tự) và đọc ngữ cảnh tin nhắn chưa đọc để gợi ý phản hồi, tránh gửi trùng lặp.',
          'Bảo vệ Tài khoản & Khôi phục Phiên: Tích hợp chế độ Safe Dry-Run để kiểm tra nội dung trước khi gửi, độ trễ ngẫu nhiên mô phỏng người dùng thật và tự động lưu/khôi phục cookie đăng nhập.',
          'Đồng bộ Google Sheets CRM Thời gian thực: Tự động ghi nhận toàn bộ lịch sử tiếp cận và tương tác hộp thư vào 2 bảng dữ liệu riêng biệt kèm giao diện theo dõi KPI trực quan.',
        ],
      },
    },
  },
  {
    id: 'quizforge',
    slug: 'quizforge',
    title: 'QuizForge',
    subtitle: {
      en: 'Full-Stack Assessment & Real-Time Quiz Platform (Monorepo)',
      vi: 'Nền tảng Tạo đề, Thi trực tuyến & Phân tích Kết quả (Kiến trúc Monorepo)',
    },
    status: 'in-progress',
    role: {
      en: 'System Architect & Full-Stack Developer',
      vi: 'Kiến trúc sư Hệ thống & Lập trình viên Full-Stack',
    },
    repoUrl: 'https://github.com/GBGhost17/QuizForge',
    techStack: ['TypeScript', 'Node.js', 'React', 'PostgreSQL', 'Docker', 'RESTful APIs'],
    featured: true,
    architecture: {
      problem: {
        en: 'Educators and learners need a reliable, structured assessment workflow that supports rapid question authoring without sacrificing data integrity or extensibility.',
        vi: 'Giảng viên và người học cần một quy trình kiểm tra, đánh giá có cấu trúc chặt chẽ, hỗ trợ nhập đề nhanh nhưng vẫn đảm bảo tính toàn vẹn dữ liệu và khả năng mở rộng.',
      },
      solution: {
        en: 'Architected a pnpm Monorepo separating API services, Web SPA, shared-types, and validation packages with automated CI/CD and containerized infrastructure.',
        vi: 'Thiết kế kiến trúc Monorepo (pnpm-workspace) tách biệt rõ ràng tầng API, Web SPA, các gói dùng chung (shared-types, validation) cùng hệ thống CI/CD và Docker.',
      },
      highlights: {
        en: [
          'Modular Backend Architecture: Isolated auth (JWT + Google OAuth2), question-banks, tests, imports, and health-check modules with versioned database migrations.',
          'Markdown-to-Quiz & Deduplication Engine: Built a custom parser supporting math formulas & Vietnamese Unicode, paired with input sanitizers and similarity detection.',
          'End-to-End Type Safety & Testing: Shared validation schemas between client and server, backed by unit, integration, and Playwright E2E smoke tests.',
        ],
        vi: [
          'Kiến trúc Backend phân module: Tách biệt độc lập các module auth (JWT + Google OAuth2), ngân hàng câu hỏi, bài kiểm tra, import và health-check kèm migration database.',
          'Bộ phân tích Markdown & Chống trùng lặp: Xây dựng parser hỗ trợ công thức toán học, Unicode tiếng Việt, tích hợp bộ lọc bảo mật đầu vào và thuật toán phát hiện câu hỏi trùng.',
          'An toàn kiểu dữ liệu & Kiểm thử toàn diện: Dùng chung schema validation giữa client-server, đảm bảo chất lượng qua Unit, Integration và Playwright E2E tests.',
        ],
      },
    },
  },
  {
    id: 'ghost-tv',
    slug: 'ghost-tv',
    title: 'Ghost TV',
    subtitle: {
      en: 'Decoupled Media Streaming & Catalog Aggregation Platform',
      vi: 'Nền tảng Xem phim Trực tuyến & Tổng hợp Danh mục Đa phương tiện',
    },
    status: 'completed',
    role: {
      en: 'Full-Stack Developer',
      vi: 'Lập trình viên Full-Stack',
    },
    repoUrl: 'https://github.com/GBGhost17/ghost-tv',
    techStack: ['React', 'TypeScript', 'Python', 'RESTful APIs'],
    featured: true,
    architecture: {
      problem: {
        en: 'Delivering a fast, clutter-free media streaming interface capable of aggregating and navigating large multi-category movie catalogs with minimal latency.',
        vi: 'Xây dựng giao diện xem phim tốc độ cao, không rườm rà, có khả năng tổng hợp và điều hướng kho dữ liệu phim lớn đa danh mục với độ trễ thấp.',
      },
      solution: {
        en: 'Built a decoupled client-server architecture pairing a Python REST API data aggregation/streaming service with a responsive React + TypeScript SPA.',
        vi: 'Triển khai kiến trúc tách biệt Client-Server, kết hợp dịch vụ tổng hợp dữ liệu và stream bằng Python REST API với giao diện React + TypeScript tối ưu trải nghiệm.',
      },
      highlights: {
        en: [
          'Service-Oriented Backend: Separated media metadata endpoints, stream resolution, and automated data scraping services for independent maintenance.',
          'Client-Side State Persistence: Engineered local watch-history and favorites synchronization without requiring mandatory user registration.',
          'Adaptive Navigation UX: Designed responsive layouts supporting both desktop browsers and TV-style sidebar navigation patterns.',
        ],
        vi: [
          'Backend hướng dịch vụ: Tách biệt các endpoint metadata, xử lý luồng phát (stream) và dịch vụ thu thập dữ liệu để dễ dàng nâng cấp, bảo trì độc lập.',
          'Lưu trữ trạng thái phía Client: Tích hợp đồng bộ lịch sử xem và danh sách yêu thích cục bộ giúp trải nghiệm liền mạch ngay lập tức.',
          'Giao diện điều hướng thích ứng: Thiết kế bố cục tối ưu cho cả trình duyệt máy tính và trải nghiệm điều hướng dạng TV Sidebar.',
        ],
      },
    },
  },
];

export const EDUCATION_DATA: EducationInfo = {
  institution: {
    en: 'VNU-HCM — University of Science (HCMUS)',
    vi: 'Trường Đại học Khoa học Tự nhiên — ĐHQG TP.HCM (HCMUS)',
  },
  degree: {
    en: 'B.Sc. in Software Engineering',
    vi: 'Cử nhân Kỹ thuật Phần mềm (Chính quy)',
  },
  period: '2024 — 2028',
  gpa: '8.39 / 10.0',
  credits: '82 Credits',
  focusAreas: {
    en: [
      'Data Structures, Algorithms & Object-Oriented Design',
      'Database Management Systems & Relational Modeling',
      'Operating Systems Internals (Unix/xv6) & Computer Networks',
    ],
    vi: [
      'Cấu trúc dữ liệu, Giải thuật & Thiết kế Hướng đối tượng (OOP)',
      'Hệ quản trị Cơ sở dữ liệu & Mô hình hóa Dữ liệu Quan hệ',
      'Kiến trúc Hệ điều hành (Unix/xv6) & Mạng máy tính',
    ],
  },
  careerObjective: {
    en: 'Seeking an AI Agent & Automation or Software Engineering internship where I can build practical LLM-driven workflows, resilient backend services, and scalable automation tools alongside experienced teams.',
    vi: 'Hướng tới vị trí Thực tập sinh AI Agent & Automation hoặc Software Engineer để trực tiếp xây dựng các luồng tự động hóa ứng dụng LLM, dịch vụ backend ổn định và công cụ tối ưu quy trình cùng đội ngũ kỹ thuật chuyên nghiệp.',
  },
};