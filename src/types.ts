export type Language = "en" | "ar";
export type SectionId = "home" | "about" | "projects" | "skills";
export type SkillGroupId = "frontend" | "backend" | "database" | "tools";
export type LocalizedText = Record<Language, string>;
export type Principle = [number: string, title: string, description: string];

export interface PortfolioCopy {
  nav: Record<SectionId, string>;
  principles: Principle[];
  skillGroups: Record<SkillGroupId, string>;
  name: string;
  role: string;
  navigation: string;
  skip: string;
  openMenu: string;
  closeMenu: string;
  available: string;
  hello: string;
  intro: string;
  viewProjects: string;
  heroNote: string;
  stackLabel: string;
  scroll: string;
  aboutLabel: string;
  aboutTitle: string;
  aboutText: string;
  aboutMore: string;
  projectsLabel: string;
  projectsTitle: string;
  projectsIntro: string;
  placeholderNote: string;
  placeholder: string;
  preview: string;
  projectScreenshot: string;
  viewScreenshot: string;
  featuredProject: string;
  live: string;
  github: string;
  skillsLabel: string;
  skillsTitle: string;
  skillsIntro: string;
  rights: string;
  top: string;
  notFound: string;
}

export interface Project {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  image?: string;
  imagePosition?: string;
  technologies: string[];
  liveUrl: string;
  githubUrl: string;
  featured?: boolean;
  placeholder?: boolean;
}

export interface SkillGroup {
  id: SkillGroupId;
  technologies: string[];
}

export interface TranslationProps {
  t: PortfolioCopy;
}

export interface PortfolioProps extends TranslationProps {
  language: Language;
}
