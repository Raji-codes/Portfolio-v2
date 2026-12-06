export interface Project {
  id: string;
  title: string;
  description: string;
  tech: string[];
  link?: string;
  github?: string;
  image: string;
}

export interface Skill {
  name: string;
  category: 'Frontend' | 'Backend' | 'Tools' | 'Other' | 'Language' | 'Framework';
  level: number; // 1-5
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  description: string[];
}

export interface Education {
  school: string;
  degree: string;
  period: string;
  details?: string;
}

export interface Theme {
  templateId?: 'terminal' | string;
  accentColor: string;
  backgroundColor: string;
  surfaceColor?: string;
  textColor?: string;
  mutedColor?: string;
  borderColor?: string;
  syntaxCyan?: string;
  syntaxAmber?: string;
  syntaxPurple?: string;
  fontFamily: 'sans' | 'serif' | 'mono';
  heroFontSize?: number; // in vw
  baseFontSize?: number; // in px
  heroAlignment?: 'left' | 'center' | 'right';
  sectionTitleAlignment?: 'left' | 'center' | 'right';
  cardStyle?: 'minimal' | 'brutal' | 'glass';
  isLight?: boolean;
  hideCodeDecorations?: boolean;
}

export interface PersonalInfo {
  name: string;
  role: string;
  bio: string;
  email: string;
  github: string;
  linkedin: string;
  twitter?: string;
  // Hero Section
  availability?: string;
  heroGreeting?: string;
  heroConnective1?: string; // "i"
  heroDesignText?: string;
  heroConnective2?: string; // "and"
  heroDevelopText?: string;
  heroUXText?: string;
  heroViewProjectsText?: string;
  heroContactText?: string;
  heroStartText?: string;
  heroScrollText?: string;
  // Navigation
  navProjects?: string;
  navSkills?: string;
  navExperience?: string;
  // Section Titles
  projectsTitle?: string;
  projectsSubtitle?: string;
  skillsTitle?: string;
  skillsSubtitle?: string;
  experienceTitle?: string;
  educationTitle?: string;
  // Footer
  footerDescription?: string;
  // Symbols
  codePrefix?: string;
  codeSuffix?: string;
  // Theme
  theme?: Theme;
}
