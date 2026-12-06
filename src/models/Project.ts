import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  tech: [{ type: String }],
  github: { type: String },
  link: { type: String },
  image: { type: String, required: true },
  order: { type: Number, default: 0 }
}, { timestamps: true });

export const ProjectModel = mongoose.model('Project', projectSchema);
