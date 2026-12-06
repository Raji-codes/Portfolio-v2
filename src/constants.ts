import { Project, Skill, Experience, Education, PersonalInfo } from './types';

export const PERSONAL_INFO: PersonalInfo = {
  name: 'Rajeswari',
  role: 'Computer Science Student',
  bio: 'Let me show You...',
  email: 'rajeswaric225@gmail.com',
  github: 'https://github.com/hudsonsally',
  linkedin: 'https://www.linkedin.com/in/rajeswari-c-22399924a/',
  availability: 'Available for internships & full-time roles',
  heroGreeting: 'Hi, my name is',
  heroConnective1: 'i',
  heroDesignText: 'design',
  heroConnective2: 'and',
  heroDevelopText: 'develop',
  heroUXText: 'ux/ui',
  heroViewProjectsText: 'View Projects',
  heroContactText: 'Contact Me',
  heroStartText: 'Start',
  heroScrollText: 'Scroll',
  navProjects: 'Projects',
  navSkills: 'Skills',
  navExperience: 'Experience',
  projectsTitle: 'Featured Projects',
  projectsSubtitle: 'A selection of my recent work and experiments.',
  skillsTitle: 'Technical Skills',
  skillsSubtitle: 'My toolbox for building modern web applications.',
  experienceTitle: 'Experience',
  educationTitle: 'Education',
  footerDescription: 'Designed and built with passion. Always open to new opportunities and collaborations.',
  codePrefix: '< ',
  codeSuffix: ' />',
  theme: {
    templateId: 'terminal',
    accentColor: '#F59E0B',
    backgroundColor: '#0C0B0A',
    surfaceColor: '#151311',
    textColor: '#F3EFEA',
    mutedColor: '#9C948A',
    borderColor: 'rgba(243, 239, 234, 0.1)',
    syntaxCyan: '#2DD4BF',
    syntaxAmber: '#FB7185',
    syntaxPurple: '#C084FC',
    fontFamily: 'mono',
    heroFontSize: 3.8,
    baseFontSize: 15,
    heroAlignment: 'left',
    sectionTitleAlignment: 'left',
    cardStyle: 'minimal',
    isLight: false,
    hideCodeDecorations: false,
  },
};

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'DataSage',
    description: 'An AI-powered data analytics platform that transforms raw datasets into actionable insights using advanced LLM processing.',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Google Gemini SDK', ],
    github: 'https://github.com/hudsonsally/DataSage',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800&h=600',
  },
  {
    id: '2',
    title: 'CollabCanvas',
    description: 'A real-time collaborative whiteboard application allowing multiple users to draw, brainstorm, and share ideas simultaneously.',
    tech: [' React', 'TypeScript', 'Firebase' ,'Vite'],  
 
    link: 'https://github.com/hudsonsally/CollabCanvas',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800&h=600',
  },
  {
    id: '3',
    title: 'Vehicle Detector',
    description: 'A computer vision system that detects and tracks vehicles in real-time traffic footage using YOLOv8 and OpenCV.',
    tech: ['Python', 'OpenCV', 'PyTorch', 'Streamlit'],
    github: 'https://github.com',
    image: 'https://images.unsplash.com/photo-1545144447-38d114918571?auto=format&fit=crop&q=80&w=800&h=600',
  },
  {
    id: '4',
    title: 'ElectroFlow',
    description: 'An intelligent inventory management system with automated stock tracking, predictive ordering, and barcode integration.',
    tech: ['React','TypeScript', 'SQLite', 'Prisma', 'Tailwind CSS','WebSockets'],
    github: 'https://github.com/hudsonsally/ElectroFlow',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800&h=600',
  },
  {
    id: '5',
    title: 'FinWise',
    description: 'A personal finance management tool that uses AI to provide personalized budgeting advice and investment insights.',
    tech: ['React Native', 'Firebase', 'Plaid API', 'Gemini API'],
    github: 'https://github.com/hudsonsally/FinWise',
    image: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?auto=format&fit=crop&q=80&w=800&h=600',
  },
  {
    id: '6',
    title: 'Duplicate Video Detection',
    description: 'A Flask-based web app that detects duplicate videos using hashing and generates thumbnails for quick visual comparison.',
    tech: ['flask', 'OpenCV', 'hashlib', 'webkitdirectory'],
    github: 'https://github.com/hudsonsally/Duplicate_detection',
    image: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?auto=format&fit=crop&q=80&w=800&h=600',
  },

];

export const SKILLS: Skill[] = [
  { name: 'Python', category: 'Language', level: 4 },
  { name: 'Java', category: 'Language', level: 3 },
  { name: 'Flask', category: 'Framework', level: 3 },
  { name: 'React', category: 'Frontend', level: 4 },
  { name: 'TypeScript', category: 'Frontend', level: 4 },
  { name: 'Tailwind CSS', category: 'Frontend', level: 4 },
  { name: 'Node.js', category: 'Backend', level: 4 },
  { name: 'PostgreSQL', category: 'Backend', level: 3 },
  { name: 'Git', category: 'Tools', level: 4 }
];

export const EXPERIENCES: Experience[] = [];


export const EDUCATION: Education[] = [
    {
    school: 'DG Vaishnav',
    degree: 'M.C.A - Computer Applications',
    period: '2025 - 2027',
  },
  {
    school: 'Shri krishnaswamy College for women',
    degree: 'B.Sc. in Computer Science',
    period: '2022 - 2025',
    details: 'Focus on Software Engineering and Artificial Intelligence. GPA: 7.9/10.0',
  },
];
