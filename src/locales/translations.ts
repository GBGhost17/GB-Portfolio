import { Language } from '@/types/portfolio';

export const TRANSLATIONS: Record<
  Language,
  {
    nav: {
      about: string;
      skills: string;
      projects: string;
      education: string;
      contact: string;
    };
    controls: {
      switchToCli: string;
      switchToGui: string;
    };
    hero: {
      greeting: string;
      viewProjects: string;
      copyEmail: string;
      emailCopied: string;
    };
    skills: {
      sectionTag: string;
      title: string;
      subtitle: string;
      coreBadge: string;
      workingBadge: string;
    };
    projects: {
      sectionTag: string;
      title: string;
      subtitle: string;
      statusCompleted: string;
      statusInProgress: string;
      problemLabel: string;
      solutionLabel: string;
      highlightsLabel: string;
      sourceCode: string;
      liveDemo: string;
    };
    education: {
      sectionTag: string;
      title: string;
      subtitle: string;
      gpaLabel: string;
      creditsLabel: string;
      toggleGpa: string;
      hideGpa: string;
      focusLabel: string;
      objectiveLabel: string;
    };
    contact: {
      sectionTag: string;
      title: string;
      subtitle: string;
      emailCardTitle: string;
      githubCardTitle: string;
      linkedinCardTitle: string;
      directMessageTitle: string;
      namePlaceholder: string;
      emailPlaceholder: string;
      messagePlaceholder: string;
      sendBtn: string;
      sentSuccess: string;
    };
    footer: {
      builtWith: string;
      rights: string;
    };
  }
> = {
  en: {
    nav: {
      about: 'Overview',
      skills: 'Tech Stack',
      projects: 'Projects',
      education: 'Education & Goals',
      contact: 'Contact',
    },
    controls: {
      switchToCli: 'CLI Shell',
      switchToGui: 'GUI Mode',
    },
    hero: {
      greeting: 'System & Software Engineer Profile',
      viewProjects: 'Explore Architecture & Projects',
      copyEmail: 'Copy Email',
      emailCopied: 'Copied!',
    },
    skills: {
      sectionTag: '01 // TECHNICAL DEPTH',
      title: 'Core Stack & Engineering Domains',
      subtitle:
        'Focused on deep understanding over superficial breadth—prioritizing reliability, type safety, and clean system boundaries.',
      coreBadge: 'Deep Focus',
      workingBadge: 'Working Knowledge',
    },
    projects: {
      sectionTag: '02 // CASE STUDIES',
      title: 'Featured Engineering Projects',
      subtitle:
        'Selected systems demonstrating modular architecture, data integrity, and end-to-end full-stack execution.',
      statusCompleted: 'Completed',
      statusInProgress: 'Active Development',
      problemLabel: 'Problem Statement',
      solutionLabel: 'Architectural Solution',
      highlightsLabel: 'Key Engineering Highlights',
      sourceCode: 'GitHub Repository',
      liveDemo: 'Live Demo',
    },
    education: {
      sectionTag: '03 // BACKGROUND & OBJECTIVES',
      title: 'Academic Foundation & Career Goals',
      subtitle:
        'Combining computer science fundamentals with practical software engineering discipline.',
      gpaLabel: 'Cumulative GPA',
      creditsLabel: 'Accumulated',
      toggleGpa: 'Inspect Academic Metrics',
      hideGpa: 'Hide Metrics',
      focusLabel: 'Core Computer Science Foundations',
      objectiveLabel: 'Engineering Objective',
    },
    contact: {
      sectionTag: '04 // INITIATE CONNECTION',
      title: "Let's Build Reliable Systems Together",
      subtitle:
        'Reach out directly for internship/fresher roles, technical discussions, or software engineering collaborations.',
      emailCardTitle: 'Direct Email',
      githubCardTitle: 'GitHub Profile',
      linkedinCardTitle: 'LinkedIn Network',
      directMessageTitle: 'Quick Mail Composer (Opens Default Mail Client)',
      namePlaceholder: 'Your Name / Organization',
      emailPlaceholder: 'Your Email Address',
      messagePlaceholder: 'Briefly describe the role, project, or topic...',
      sendBtn: 'Compose Email',
      sentSuccess: 'Opening your mail client with pre-filled details...',
    },
    footer: {
      builtWith: 'Engineered with Vite, React, TypeScript & Modular Architecture.',
      rights: 'All rights reserved.',
    },
  },
  vi: {
    nav: {
      about: 'Tổng quan',
      skills: 'Công nghệ',
      projects: 'Dự án',
      education: 'Học vấn & Mục tiêu',
      contact: 'Liên hệ',
    },
    controls: {
      switchToCli: 'Mở CLI',
      switchToGui: 'Giao diện GUI',
    },
    hero: {
      greeting: 'Hồ sơ Kỹ sư Phần mềm & Hệ thống',
      viewProjects: 'Xem Kiến trúc & Dự án',
      copyEmail: 'Sao chép Email',
      emailCopied: 'Đã chép!',
    },
    skills: {
      sectionTag: '01 // CHIỀU SÂU KỸ THUẬT',
      title: 'Hệ sinh thái Công nghệ Cốt lõi',
      subtitle:
        'Đề cao việc nắm sâu bản chất hơn chạy theo số lượng—ưu tiên sự ổn định, an toàn kiểu dữ liệu và phân tách kiến trúc rõ ràng.',
      coreBadge: 'Chuyên sâu',
      workingBadge: 'Thực hành tốt',
    },
    projects: {
      sectionTag: '02 // DỰ ÁN TIÊU BIỂU',
      title: 'Kiến trúc & Sản phẩm Đã triển khai',
      subtitle:
        'Các hệ thống thực tế thể hiện tư duy tổ chức mã nguồn module hóa, toàn vẹn dữ liệu và quy trình phát triển bài bản.',
      statusCompleted: 'Hoàn thiện',
      statusInProgress: 'Đang phát triển',
      problemLabel: 'Bài toán đặt ra',
      solutionLabel: 'Giải pháp Kiến trúc',
      highlightsLabel: 'Điểm nhấn Kỹ thuật Cốt lõi',
      sourceCode: 'Mã nguồn GitHub',
      liveDemo: 'Bản chạy thử',
    },
    education: {
      sectionTag: '03 // NỀN TẢNG & ĐỊNH HƯỚNG',
      title: 'Học vấn & Mục tiêu Nghề nghiệp',
      subtitle:
        'Kết hợp nền tảng khoa học máy tính vững chắc với kỷ luật phát triển phần mềm thực chiến.',
      gpaLabel: 'Điểm TB Tích lũy (GPA)',
      creditsLabel: 'Tín chỉ tích lũy',
      toggleGpa: 'Xem chỉ số học tập (GPA)',
      hideGpa: 'Thu gọn chỉ số',
      focusLabel: 'Nền tảng Khoa học Máy tính Trọng tâm',
      objectiveLabel: 'Mục tiêu Nghề nghiệp',
    },
    contact: {
      sectionTag: '04 // KẾT NỐI TRỰC TIẾP',
      title: 'Sẵn sàng Đồng hành & Xây dựng Hệ thống',
      subtitle:
        'Liên hệ trực tiếp với tôi về cơ hội thực tập/Fresher, trao đổi kỹ thuật hoặc hợp tác phát triển dự án.',
      emailCardTitle: 'Email Công việc',
      githubCardTitle: 'Tài khoản GitHub',
      linkedinCardTitle: 'Hồ sơ LinkedIn',
      directMessageTitle: 'Soạn nhanh Email (Mở ứng dụng Mail mặc định)',
      namePlaceholder: 'Tên của bạn / Doanh nghiệp',
      emailPlaceholder: 'Địa chỉ Email liên hệ',
      messagePlaceholder: 'Nội dung trao đổi, vị trí tuyển dụng hoặc dự án...',
      sendBtn: 'Gửi Email',
      sentSuccess: 'Đang mở ứng dụng Email với nội dung đã soạn sẵn...',
    },
    footer: {
      builtWith: 'Xây dựng với Vite, React, TypeScript & Kiến trúc Modular.',
      rights: 'Bảo lưu mọi quyền.',
    },
  },
};
