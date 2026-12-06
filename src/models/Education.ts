import mongoose from 'mongoose';

const educationSchema = new mongoose.Schema({
  school: { type: String, required: true },
  degree: { type: String, required: true },
  period: { type: String, required: true },
  details: { type: String },
  order: { type: Number, default: 0 }
}, { timestamps: true });

export const EducationModel = mongoose.model('Education', educationSchema);
