import mongoose from 'mongoose';

const experienceSchema = new mongoose.Schema({
  company: { type: String, required: true },
  role: { type: String, required: true },
  period: { type: String, required: true },
  description: [{ type: String }],
  order: { type: Number, default: 0 }
}, { timestamps: true });

export const ExperienceModel = mongoose.model('Experience', experienceSchema);
