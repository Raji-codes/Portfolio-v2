import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema({
  slug: { type: String },
  title: { type: String, required: true },
  subtitle: { type: String },
  description: { type: String, required: true },
  problemStatement: { type: String },
  solutionOverview: { type: String },
  architectureDiagram: { type: String },
  highlights: [{ type: String }],
  tech: [{ type: String }],
  techDetails: [
    {
      layer: { type: String },
      tools: { type: String },
      rationale: { type: String },
    },
  ],
  screenshots: [
    {
      url: { type: String },
      caption: { type: String },
      label: { type: String },
    },
  ],
  github: { type: String },
  link: { type: String },
  image: { type: String, required: true },
  order: { type: Number, default: 0 }
}, { timestamps: true });

export const ProjectModel = mongoose.model('Project', projectSchema);
