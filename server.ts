import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { ProjectModel } from './src/models/Project';
import { SkillModel } from './src/models/Skill';
import { UserModel } from './src/models/User';
import { PersonalInfoModel } from './src/models/PersonalInfo';
import { ExperienceModel } from './src/models/Experience';
import { EducationModel } from './src/models/Education';
import { PERSONAL_INFO as PERSONAL_INFO_STATIC, PROJECTS as PROJECTS_STATIC, SKILLS as SKILLS_STATIC, EXPERIENCES as EXPERIENCES_STATIC, EDUCATION as EDUCATION_STATIC } from './src/constants';

dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET || 'fallback_secret_for_dev_only';

// Middleware to protect routes
const authenticateToken = (req: any, res: any, next: any) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) return res.status(401).json({ message: 'Access denied' });

  jwt.verify(token, JWT_SECRET, (err: any, user: any) => {
    if (err) return res.status(403).json({ message: 'Invalid token' });
    req.user = user;
    next();
  });
};

console.log('--- SERVER SCRIPT LOADED ---');
console.log('NODE_ENV:', process.env.NODE_ENV);

async function startServer() {
  console.log('--- STARTING EXPRESS SERVER ---');
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json());

  // Request logging
  app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
    next();
  });

  const MONGODB_URI = process.env.MONGODB_URI;
  if (MONGODB_URI) {
    console.log('Attempting to connect to MongoDB...');
    mongoose.connect(MONGODB_URI, {
      serverSelectionTimeoutMS: 5000, // Timeout after 5 seconds
    })
      .then(() => console.log('Successfully connected to MongoDB'))
      .catch(err => {
        console.error('CRITICAL: MongoDB connection failed!');
        console.error('Error details:', err.message);
        console.log('The app will continue running with static fallback data.');
      });
  } else {
    console.warn('MONGODB_URI not found. Running in offline mode with static data.');
  }

  // API routes FIRST
  app.get('/api/health', (req, res) => {
    res.json({ 
      status: 'ok', 
      dbConnected: mongoose.connection.readyState === 1,
      timestamp: new Date().toISOString()
    });
  });

  // --- AUTH ROUTES ---
  app.post('/api/auth/login', async (req, res) => {
    const { username, password } = req.body;
    try {
      const user = await UserModel.findOne({ username });
      if (!user) return res.status(400).json({ message: 'User not found' });

      const validPassword = await bcrypt.compare(password, user.password);
      if (!validPassword) return res.status(400).json({ message: 'Invalid password' });

      const token = jwt.sign({ id: user._id, username: user.username }, JWT_SECRET, { expiresIn: '24h' });
      res.json({ token });
    } catch (error) {
      res.status(500).json({ message: 'Server error' });
    }
  });

  // Bootstrap first admin if none exists (for development)
  app.post('/api/auth/bootstrap', async (req, res) => {
    const { username, password, secret } = req.body;
    if (secret !== 'bootstrap_secret_123') return res.status(403).json({ message: 'Forbidden' });
    
    try {
      const existing = await UserModel.findOne({ username });
      if (existing) return res.status(400).json({ message: 'User already exists' });

      const hashedPassword = await bcrypt.hash(password, 10);
      const newUser = new UserModel({ username, password: hashedPassword });
      await newUser.save();
      res.json({ message: 'Admin created successfully' });
    } catch (error) {
      res.status(500).json({ message: 'Server error' });
    }
  });

  // --- PERSONAL INFO ROUTES ---
  app.get('/api/personal-info', async (req, res) => {
    try {
      if (mongoose.connection.readyState === 1) {
        let info = await PersonalInfoModel.findOne();
        if (info) return res.json(info);
      }
      // Fallback to static data if DB not connected or no data found
      res.json(PERSONAL_INFO_STATIC);
    } catch (error) {
      console.error('Error fetching personal info:', error);
      res.json(PERSONAL_INFO_STATIC);
    }
  });

  app.put('/api/personal-info', authenticateToken, async (req, res) => {
    try {
      let info = await PersonalInfoModel.findOne();
      if (info) {
        info = await PersonalInfoModel.findByIdAndUpdate(info._id, req.body, { new: true });
      } else {
        info = new PersonalInfoModel(req.body);
        await info.save();
      }
      res.json(info);
    } catch (error) {
      res.status(500).json({ message: 'Error updating personal info' });
    }
  });

  // --- PROJECT ROUTES ---
  app.get('/api/projects', async (req, res) => {
    try {
      if (mongoose.connection.readyState === 1) {
        const projects = await ProjectModel.find().sort({ order: 1 });
        if (projects && projects.length > 0) return res.json(projects);
      }
      res.json(PROJECTS_STATIC);
    } catch (error) {
      console.error('Error fetching projects:', error);
      res.json(PROJECTS_STATIC);
    }
  });

  app.post('/api/projects', authenticateToken, async (req, res) => {
    try {
      const project = new ProjectModel(req.body);
      await project.save();
      res.json(project);
    } catch (error) {
      res.status(500).json({ message: 'Error creating project' });
    }
  });

  app.put('/api/projects/:id', authenticateToken, async (req, res) => {
    try {
      const project = await ProjectModel.findByIdAndUpdate(req.params.id, req.body, { new: true });
      res.json(project);
    } catch (error) {
      res.status(500).json({ message: 'Error updating project' });
    }
  });

  app.delete('/api/projects/:id', authenticateToken, async (req, res) => {
    try {
      await ProjectModel.findByIdAndDelete(req.params.id);
      res.json({ message: 'Project deleted' });
    } catch (error) {
      res.status(500).json({ message: 'Error deleting project' });
    }
  });

  // --- SKILL ROUTES ---
  app.get('/api/skills', async (req, res) => {
    try {
      if (mongoose.connection.readyState === 1) {
        const skills = await SkillModel.find().sort({ order: 1 });
        if (skills && skills.length > 0) return res.json(skills);
      }
      res.json(SKILLS_STATIC);
    } catch (error) {
      console.error('Error fetching skills:', error);
      res.json(SKILLS_STATIC);
    }
  });

  app.post('/api/skills', authenticateToken, async (req, res) => {
    const skill = new SkillModel(req.body);
    await skill.save();
    res.json(skill);
  });

  app.put('/api/skills/:id', authenticateToken, async (req, res) => {
    const skill = await SkillModel.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(skill);
  });

  app.delete('/api/skills/:id', authenticateToken, async (req, res) => {
    await SkillModel.findByIdAndDelete(req.params.id);
    res.json({ message: 'Skill deleted' });
  });

  // --- EXPERIENCE ROUTES ---
  app.get('/api/experiences', async (req, res) => {
    try {
      if (mongoose.connection.readyState === 1) {
        const experiences = await ExperienceModel.find().sort({ order: 1 });
        if (experiences && experiences.length > 0) return res.json(experiences);
      }
      res.json(EXPERIENCES_STATIC);
    } catch (error) {
      res.json(EXPERIENCES_STATIC);
    }
  });

  app.post('/api/experiences', authenticateToken, async (req, res) => {
    const exp = new ExperienceModel(req.body);
    await exp.save();
    res.json(exp);
  });

  app.put('/api/experiences/:id', authenticateToken, async (req, res) => {
    const exp = await ExperienceModel.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(exp);
  });

  app.delete('/api/experiences/:id', authenticateToken, async (req, res) => {
    await ExperienceModel.findByIdAndDelete(req.params.id);
    res.json({ message: 'Experience deleted' });
  });

  // --- EDUCATION ROUTES ---
  app.get('/api/education', async (req, res) => {
    try {
      if (mongoose.connection.readyState === 1) {
        const education = await EducationModel.find().sort({ order: 1 });
        if (education && education.length > 0) return res.json(education);
      }
      res.json(EDUCATION_STATIC);
    } catch (error) {
      res.json(EDUCATION_STATIC);
    }
  });

  app.post('/api/education', authenticateToken, async (req, res) => {
    const edu = new EducationModel(req.body);
    await edu.save();
    res.json(edu);
  });

  app.put('/api/education/:id', authenticateToken, async (req, res) => {
    const edu = await EducationModel.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(edu);
  });

  app.delete('/api/education/:id', authenticateToken, async (req, res) => {
    await EducationModel.findByIdAndDelete(req.params.id);
    res.json({ message: 'Education deleted' });
  });

  // Vite middleware
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
