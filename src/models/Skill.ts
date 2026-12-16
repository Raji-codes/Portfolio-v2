import mongoose from 'mongoose';

const skillSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { 
    type: String, 
    required: true,
    enum: ['Cloud', 'Frontend', 'Backend', 'Database', 'AI/ML', 'Data', 'Tools', 'Other', 'Language', 'Framework']
  },
  level: { type: Number, required: true, min: 1, max: 5 },
  order: { type: Number, default: 0 }
}, { timestamps: true });

export const SkillModel = mongoose.model('Skill', skillSchema);
