import { EDUCATION_DATA, PROFILE_DATA, PROJECTS_DATA, SKILL_DOMAINS } from '@/data/profile';
import { Language } from '@/types/portfolio';

export type VfsDirectory = '~' | '~/projects';

export interface VfsNode {
  name: string;
  type: 'dir' | 'file';
  permissions: string;
  size: string;
  renderContent?: (lang: Language) => string[];
}

export const VFS_TREE: Record<VfsDirectory, VfsNode[]> = {
  '~': [
    {
      name: 'projects/',
      type: 'dir',
      permissions: 'drwxr-xr-x',
      size: '4.0K',
    },
    {
      name: 'about.txt',
      type: 'file',
      permissions: '-rw-r--r--',
      size: '1.2K',
      renderContent: (lang) => [
        `IDENTITY  : ${PROFILE_DATA.fullName} (${PROFILE_DATA.nickname})`,
        `ROLES     : ${PROFILE_DATA.roles.join(' | ')}`,
        `LOCATION  : ${PROFILE_DATA.location[lang]}`,
        `STATUS    : ${PROFILE_DATA.availability[lang]}`,
        '',
        'SUMMARY:',
        `  ${PROFILE_DATA.tagline[lang]}`,
      ],
    },
    {
      name: 'skills.json',
      type: 'file',
      permissions: '-rw-r--r--',
      size: '2.4K',
      renderContent: (lang) => {
        const lines: string[] = ['{'];
        SKILL_DOMAINS.forEach((d, idx) => {
          const comma = idx < SKILL_DOMAINS.length - 1 ? ',' : '';
          const items = d.skills
            .map((s) => `${s.name}${s.depth === 'core' ? '*' : ''}`)
            .join(', ');
          lines.push(`  "${d.title[lang]}": [${items}]${comma}`);
        });
        lines.push('}');
        lines.push(
          lang === 'vi'
            ? '// (*) Kỹ năng chuyên sâu (Deep Focus)'
            : '// (*) Deep Focus / Core Engineering Stack'
        );
        return lines;
      },
    },
    {
      name: 'education.md',
      type: 'file',
      permissions: '-rw-r--r--',
      size: '1.8K',
      renderContent: (lang) => [
        `# ${EDUCATION_DATA.institution[lang]}`,
        `Degree  : ${EDUCATION_DATA.degree[lang]} (${EDUCATION_DATA.period})`,
        `GPA     : ${EDUCATION_DATA.gpa} (${EDUCATION_DATA.credits})`,
        '',
        lang === 'vi' ? '## Nền tảng Trọng tâm:' : '## Core Foundations:',
        ...EDUCATION_DATA.focusAreas[lang].map((f) => `  - ${f}`),
        '',
        lang === 'vi' ? '## Mục tiêu Nghề nghiệp:' : '## Career Objective:',
        `  ${EDUCATION_DATA.careerObjective[lang]}`,
      ],
    },
    {
      name: 'contact.env',
      type: 'file',
      permissions: '-rw-------',
      size: '512B',
      renderContent: () => [
        `EMAIL="${PROFILE_DATA.contact.email}"`,
        `GITHUB="${PROFILE_DATA.contact.github}"`,
        `LINKEDIN="${PROFILE_DATA.contact.linkedin}"`,
      ],
    },
  ],
  '~/projects': PROJECTS_DATA.map((proj) => ({
    name: `${proj.slug}.md`,
    type: 'file' as const,
    permissions: '-rw-r--r--',
    size: '3.1K',
    renderContent: (lang: Language) => [
      `====================================================================`,
      `PROJECT : ${proj.title} [${proj.status.toUpperCase()}]`,
      `ROLE    : ${proj.role[lang]}`,
      `REPO    : ${proj.repoUrl}`,
      `STACK   : ${proj.techStack.join(' · ')}`,
      `====================================================================`,
      '',
      lang === 'vi' ? '[BÀI TOÁN]' : '[PROBLEM]',
      `  ${proj.architecture.problem[lang]}`,
      '',
      lang === 'vi' ? '[GIẢI PHÁP KIẾN TRÚC]' : '[ARCHITECTURAL SOLUTION]',
      `  ${proj.architecture.solution[lang]}`,
      '',
      lang === 'vi' ? '[ĐIỂM NHẤN KỸ THUẬT]' : '[ENGINEERING HIGHLIGHTS]',
      ...proj.architecture.highlights[lang].map((h) => `  * ${h}`),
    ],
  })),
};
