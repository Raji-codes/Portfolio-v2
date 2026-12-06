import mongoose from 'mongoose';

const personalInfoSchema = new mongoose.Schema({
  name: { type: String, required: true },
  role: { type: String, required: true },
  bio: { type: String, required: true },
  email: { type: String, required: true },
  github: { type: String, required: true },
  linkedin: { type: String, required: true },
  twitter: { type: String },
  // Hero Section
  availability: { type: String },
  heroGreeting: { type: String },
  heroConnective1: { type: String },
  heroDesignText: { type: String },
  heroConnective2: { type: String },
  heroDevelopText: { type: String },
  heroUXText: { type: String },
  heroViewProjectsText: { type: String },
  heroContactText: { type: String },
  heroStartText: { type: String },
  heroScrollText: { type: String },
  // Navigation
  navProjects: { type: String },
  navSkills: { type: String },
  navExperience: { type: String },
  // Section Titles
  projectsTitle: { type: String },
  projectsSubtitle: { type: String },
  skillsTitle: { type: String },
  skillsSubtitle: { type: String },
  experienceTitle: { type: String },
  educationTitle: { type: String },
  // Footer
  footerDescription: { type: String },
  // Symbols
  codePrefix: { type: String },
  codeSuffix: { type: String },
  // Theme
  theme: {
    templateId: { type: String },
    accentColor: { type: String },
    backgroundColor: { type: String },
    surfaceColor: { type: String },
    textColor: { type: String },
    mutedColor: { type: String },
    borderColor: { type: String },
    syntaxCyan: { type: String },
    syntaxAmber: { type: String },
    syntaxPurple: { type: String },
    fontFamily: { type: String, enum: ['sans', 'serif', 'mono'] },
    heroFontSize: { type: Number },
    baseFontSize: { type: Number },
    heroAlignment: { type: String, enum: ['left', 'center', 'right'] },
    sectionTitleAlignment: { type: String, enum: ['left', 'center', 'right'] },
    cardStyle: { type: String, enum: ['minimal', 'brutal', 'glass'] },
    isLight: { type: Boolean },
    hideCodeDecorations: { type: Boolean },
  },
}, { timestamps: true });

export const PersonalInfoModel = mongoose.model('PersonalInfo', personalInfoSchema);
