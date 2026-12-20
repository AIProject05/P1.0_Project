export type ProjectGroupId = 'independent' | 'mitek' | 'fpt' | 'applied';

export type FilterTabId = 'featured' | 'all' | 'mitek' | 'fpt' | 'applied';

export type TopicTag =
  | 'RAG'
  | 'Memory'
  | 'Agents/MCP'
  | 'Search/Retrieval'
  | 'Full-Stack'
  | 'OCR/Vision'
  | 'Docker/Ops';

export type PipelinePart = 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G';

export interface ProjectMediaItem {
  type: 'video' | 'image';
  src: string;
  alt: string;
  caption?: string;
  poster?: string;
}

export interface ProjectWorkflowStep {
  step: string;
  title: string;
  flow: string;
}

export interface ProjectContribution {
  title: string;
  detail: string;
}

export interface ProjectLinks {
  liveUrl?: string;
  liveLabel?: string;
  relatedUrl?: string;
  relatedLabel?: string;
  repoUrl?: string;
}

export interface ProjectItem {
  id: string; // '01' .. '17'
  number: number; // 1 .. 17
  slug: string; // 'project-01' .. 'project-17'
  code?: string; // e.g. 'R1.0_Project' or 'Part A'
  pipelinePart?: PipelinePart;
  title: string;
  shortTitle?: string;
  group: ProjectGroupId;
  groupLabel: string;
  company: string;
  period: string;
  ownership: string;
  featured?: boolean;
  summary: string;
  objective: string;
  badges: string[];
  validationBadge?: string;
  topics: TopicTag[];
  contributions: ProjectContribution[];
  tradeoffs: string[];
  results: string;
  workflow: [ProjectWorkflowStep, ProjectWorkflowStep, ProjectWorkflowStep];
  tech: string[];
  media: ProjectMediaItem[];
  repoStatus: string;
  links?: ProjectLinks;
}

export interface CredibilityStat {
  value: string;
  label: string;
}

export interface ProfileData {
  name: string;
  initials: string;
  role: string;
  location: string;
  timezone: string;
  hiringPitchPrefix: string;
  /** Optional availability phrase, e.g. "Available immediately" or "Available with 2 weeks notice". Empty string omits it. */
  availability: string;
  languageBadge: string;
  summary: string;
  email: string;
  phone: string;
  githubUrl: string;
  githubLabel: string;
  huggingfaceUrl: string;
  huggingfaceLabel: string;
  shopUrl: string;
  shopLabel: string;
  tiktokUrl: string;
  tiktokLabel: string;
  /** Optional LinkedIn profile URL. Leave empty to hide the icon. */
  linkedinUrl: string;
  /** Headshot path inside /public. Falls back cleanly to initials when absent or unreadable. */
  avatarUrl: string;
  /** Short CV PDF path inside /public for HR quick review. */
  shortCvUrl: string;
  shortCvFilename: string;
  /** Optional 19-page expanded appendix PDF path inside /public. Leave empty (or omit file) to hide the button. */
  expandedCvUrl: string;
  expandedCvFilename: string;
  credibilityStrip: CredibilityStat[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  type: 'work' | 'independent';
  summary: string;
  highlights: string[];
  projectIds: string[];
  exploreTab: FilterTabId;
  exploreLabel: string;
}

export interface SkillGroup {
  id: string;
  category: string;
  description: string;
  items: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  detail: string;
}

export interface CertificationItem {
  name: string;
  level: string;
  note: string;
}

export interface PortfolioData {
  profile: ProfileData;
  topics: TopicTag[];
  projects: ProjectItem[];
  experience: ExperienceItem[];
  skills: SkillGroup[];
  education: EducationItem[];
  certifications: CertificationItem[];
}
