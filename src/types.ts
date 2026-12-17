export interface ProjectTechDetail {
  layer: string;
  tools: string;
  rationale: string;
}

export interface ProjectScreenshot {
  url: string;
  caption: string;
  label?: string;
}

export interface Project {
  id: string;
  slug?: string;
  title: string;
  subtitle?: string;
  description: string;
  problemStatement?: string;
  solutionOverview?: string;
  architectureDiagram?: string;
  highlights?: string[];
  tech: string[];
  techDetails?: ProjectTechDetail[];
  screenshots?: ProjectScreenshot[];
  link?: string;
  github?: string;
  image: string;
  order?: number;
}

export interface Skill {
  name: string;
  category:
    | 'Cloud'
    | 'Language'
    | 'Frontend'
    | 'Backend'
    | 'Database'
    | 'AI/ML'
    | 'Data'
    | 'Tools'
    | 'Framework'
    | 'Other';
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

export interface Accomplishment {
  title: string;
  organization: string;
  year: string;
  category: string;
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
  phone?: string;
  location?: string;
  resumeUrl?: string;
  github: string;
  linkedin: string;
  twitter?: string;
  softSkills?: string[];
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
