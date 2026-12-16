export type Language = 'en' | 'vi';
export type ViewMode = 'cli' | 'gui';

export interface LocalizedText {
  en: string;
  vi: string;
}

export interface SkillItem {
  name: string;
  depth: 'core' | 'working';
}

export interface SkillDomain {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  skills: SkillItem[];
}

export interface ProjectArchitectureDetail {
  problem: LocalizedText;
  solution: LocalizedText;
  highlights: {
    en: string[];
    vi: string[];
  };
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  subtitle: LocalizedText;
  status: 'completed' | 'in-progress';
  role: LocalizedText;
  repoUrl: string;
  liveUrl?: string;
  techStack: string[];
  architecture: ProjectArchitectureDetail;
  featured: boolean;
}

export interface EducationInfo {
  institution: LocalizedText;
  degree: LocalizedText;
  period: string;
  gpa: string;
  credits: string;
  focusAreas: {
    en: string[];
    vi: string[];
  };
  careerObjective: LocalizedText;
}
