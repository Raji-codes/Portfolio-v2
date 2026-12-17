import React, { useState, useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import axios from 'axios';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plus, Trash2, Edit2, Save, X, LogOut, Layout, 
  Terminal, Briefcase, GraduationCap, Palette, 
  Settings, User, Check, Loader2, RefreshCw,
  AlignLeft, AlignCenter, AlignRight, Type
} from 'lucide-react';
import RichTextEditor from './RichTextEditor';
import { PersonalInfo, Theme } from '../types';
import { AMBER_CARBON_THEME } from '../templates';
import { resolveProjectImage } from '../utils/projectAssets';

type Tab = 'projects' | 'skills' | 'experience' | 'education' | 'design' | 'profile';

export default function Admin({ token, onLogout }: { token: string; onLogout: () => void }) {
  const [activeTab, setActiveTab] = useState<Tab>('projects');
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<any>({ projects: [], skills: [], experiences: [], education: [], personalInfo: null });
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const api = axios.create({
    headers: { Authorization: `Bearer ${token}` }
  });

  const { control, handleSubmit, reset, setValue, watch } = useForm();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [projects, skills, experiences, education, personalInfo] = await Promise.all([
        axios.get('/api/projects'),
        axios.get('/api/skills'),
        axios.get('/api/experiences'),
        axios.get('/api/education'),
        axios.get('/api/personal-info')
      ]);
      setData({
        projects: projects.data,
        skills: skills.data,
        experiences: experiences.data,
        education: education.data,
        personalInfo: personalInfo.data
      });
    } catch (err) {
      console.error('Error fetching data', err);
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = async (formData: any) => {
    setSaving(true);
    try {
      let endpoint = '';
      if (activeTab === 'projects') endpoint = '/api/projects';
      else if (activeTab === 'skills') endpoint = '/api/skills';
      else if (activeTab === 'experience') endpoint = '/api/experiences';
      else if (activeTab === 'education') endpoint = '/api/education';
      else if (activeTab === 'profile' || activeTab === 'design') endpoint = '/api/personal-info';

      if (activeTab === 'profile' || activeTab === 'design') {
        const updatedInfo = activeTab === 'design' 
          ? { ...data.personalInfo, theme: { ...data.personalInfo.theme, ...formData } }
          : { ...data.personalInfo, ...formData };
        await api.put('/api/personal-info', updatedInfo);
      } else if (editingId === 'new') {
        await api.post(endpoint, formData);
      } else {
        await api.put(`${endpoint}/${editingId}`, formData);
      }

      setEditingId(null);
      await fetchData();
    } catch (err) {
      alert('Error saving data');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this item?')) return;
    try {
      let endpoint = '';
      if (activeTab === 'projects') endpoint = '/api/projects';
      else if (activeTab === 'skills') endpoint = '/api/skills';
      else if (activeTab === 'experience') endpoint = '/api/experiences';
      else if (activeTab === 'education') endpoint = '/api/education';
      
      await api.delete(`${endpoint}/${id}`);
      await fetchData();
    } catch (err) {
      alert('Error deleting item');
    }
  };

  const startEditing = (item: any) => {
    setEditingId(item._id);
    reset(item);
  };

  const startNew = () => {
    setEditingId('new');
    if (activeTab === 'projects') {
      reset({
        title: '',
        subtitle: '',
        description: '',
        problemStatement: '',
        solutionOverview: '',
        architectureDiagram: '',
        highlights: [],
        tech: [],
        techDetails: [],
        screenshots: [],
        link: '',
        github: '',
        image: '',
      });
    } else if (activeTab === 'skills') reset({ name: '', category: 'Frontend', level: 3 });
    else if (activeTab === 'experience') reset({ role: '', company: '', period: '', description: [] });
    else if (activeTab === 'education') reset({ school: '', degree: '', period: '', details: '' });
  };

  if (loading) return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center gap-4">
      <Loader2 className="animate-spin text-accent" size={40} />
      <p className="text-zinc-500 font-mono text-sm uppercase tracking-widest">Initializing CMS...</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#050505] text-white flex">
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/5 bg-black/50 backdrop-blur-xl flex flex-col hidden md:flex">
        <div className="p-8">
          <h1 className="text-xl font-black tracking-tighter flex items-center gap-2">
            <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center text-black">
              <Settings size={18} />
            </div>
            CMS PANEL
          </h1>
        </div>

        <nav className="flex-1 px-4 space-y-2">
          <SidebarLink active={activeTab === 'profile'} onClick={() => setActiveTab('profile')} icon={<User size={18} />} label="Profile" />
          <SidebarLink active={activeTab === 'design'} onClick={() => setActiveTab('design')} icon={<Palette size={18} />} label="Design" />
          <div className="h-[1px] bg-white/5 my-4 mx-4" />
          <SidebarLink active={activeTab === 'projects'} onClick={() => setActiveTab('projects')} icon={<Layout size={18} />} label="Projects" />
          <SidebarLink active={activeTab === 'skills'} onClick={() => setActiveTab('skills')} icon={<Terminal size={18} />} label="Skills" />
          <SidebarLink active={activeTab === 'experience'} onClick={() => setActiveTab('experience')} icon={<Briefcase size={18} />} label="Experience" />
          <SidebarLink active={activeTab === 'education'} onClick={() => setActiveTab('education')} icon={<GraduationCap size={18} />} label="Education" />
        </nav>

        <div className="p-4 border-t border-white/5">
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-zinc-500 hover:text-white hover:bg-white/5 rounded-xl transition-all"
          >
            <LogOut size={18} />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-8 md:p-12">
        <div className="max-w-5xl mx-auto">
          <header className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl font-black uppercase tracking-tighter mb-2">
                {activeTab}
              </h2>
              <p className="text-zinc-500 font-mono text-xs uppercase tracking-widest">
                Manage your {activeTab} data and settings
              </p>
            </div>
            
            {['projects', 'skills', 'experience', 'education'].includes(activeTab) && (
              <button
                onClick={startNew}
                className="bg-accent text-black px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:scale-105 transition-transform"
              >
                <Plus size={20} />
                Add New
              </button>
            )}
          </header>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {activeTab === 'profile' && (
                <ProfileForm data={data.personalInfo} onSubmit={onSubmit} saving={saving} />
              )}
              {activeTab === 'design' && (
                <DesignForm theme={data.personalInfo.theme} onSubmit={onSubmit} saving={saving} />
              )}
              {activeTab === 'projects' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {data.projects.map((p: any) => (
                    <ProjectCard key={p._id} project={p} onEdit={() => startEditing(p)} onDelete={() => handleDelete(p._id)} />
                  ))}
                </div>
              )}
              {activeTab === 'skills' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {data.skills.map((s: any) => (
                    <SkillCard key={s._id} skill={s} onEdit={() => startEditing(s)} onDelete={() => handleDelete(s._id)} />
                  ))}
                </div>
              )}
              {activeTab === 'experience' && (
                <div className="space-y-4">
                  {data.experiences.map((e: any) => (
                    <ExperienceCard key={e._id} experience={e} onEdit={() => startEditing(e)} onDelete={() => handleDelete(e._id)} />
                  ))}
                </div>
              )}
              {activeTab === 'education' && (
                <div className="space-y-4">
                  {data.education.map((e: any) => (
                    <EducationCard key={e._id} education={e} onEdit={() => startEditing(e)} onDelete={() => handleDelete(e._id)} />
                  ))}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* Modals */}
      {editingId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-3xl bg-[#0a0a0a] border border-white/10 p-8 rounded-[2rem] max-h-[90vh] overflow-y-auto shadow-2xl"
          >
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-2xl font-black uppercase tracking-tighter">
                {editingId === 'new' ? 'Create' : 'Edit'} {activeTab.slice(0, -1)}
              </h3>
              <button onClick={() => setEditingId(null)} className="p-2 hover:bg-white/5 rounded-full transition-colors">
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {activeTab === 'projects' && <ProjectFormFields control={control} />}
              {activeTab === 'skills' && <SkillFormFields control={control} />}
              {activeTab === 'experience' && <ExperienceFormFields control={control} />}
              {activeTab === 'education' && <EducationFormFields control={control} />}

              <div className="pt-6 flex gap-4">
                <button
                  type="submit"
                  disabled={saving}
                  className="flex-1 bg-accent text-black font-black py-4 rounded-2xl hover:scale-[1.02] transition-transform flex items-center justify-center gap-2"
                >
                  {saving ? <Loader2 size={20} className="animate-spin" /> : <Check size={20} />}
                  SAVE CHANGES
                </button>
                <button
                  type="button"
                  onClick={() => setEditingId(null)}
                  className="px-8 bg-white/5 text-white font-bold py-4 rounded-2xl hover:bg-white/10 transition-colors"
                >
                  CANCEL
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}

// --- Sub-components ---

function SidebarLink({ active, onClick, icon, label }: any) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all group ${
        active 
          ? 'bg-accent text-black font-bold shadow-lg shadow-accent/20' 
          : 'text-zinc-500 hover:text-white hover:bg-white/5'
      }`}
    >
      <span className={active ? 'text-black' : 'text-zinc-500 group-hover:text-accent transition-colors'}>
        {icon}
      </span>
      <span>{label}</span>
    </button>
  );
}

function ProfileForm({ data, onSubmit, saving }: any) {
  const { register, handleSubmit, control } = useForm({ defaultValues: data });
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 glass p-8 rounded-[2rem]">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FormField label="Full Name" register={register('name')} />
        <FormField label="Role / Title" register={register('role')} />
        <FormField label="Email Address" register={register('email')} />
        <FormField label="GitHub Profile" register={register('github')} />
        <FormField label="LinkedIn Profile" register={register('linkedin')} />
        <FormField label="Twitter (Optional)" register={register('twitter')} />
      </div>
      
      <div>
        <label className="block text-[10px] font-mono text-zinc-500 uppercase tracking-widest mb-3">Bio / About Me (Rich Text)</label>
        <Controller
          name="bio"
          control={control}
          render={({ field }) => <RichTextEditor content={field.value} onChange={field.onChange} />}
        />
      </div>

      <button
        type="submit"
        disabled={saving}
        className="bg-white text-black font-black px-8 py-4 rounded-2xl flex items-center gap-2 hover:scale-105 transition-transform"
      >
        {saving ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
        UPDATE PROFILE
      </button>
    </form>
  );
}

function DesignForm({ theme, onSubmit, saving }: any) {
  const { register, handleSubmit, setValue, watch, reset } = useForm({ defaultValues: theme });
  const currentTheme = watch();

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 glass p-8 rounded-[2rem]">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <h3 className="text-lg font-bold flex items-center gap-2">
            <Terminal size={20} className="text-accent" />
            Terminal Shell — Amber Carbon
          </h3>
          <p className="text-xs text-zinc-400 mt-1">
            Minimal multi-color CLI theme with warm amber, teal, coral, and violet accents.
          </p>
        </div>
        <button
          type="button"
          onClick={() => reset({ ...currentTheme, ...AMBER_CARBON_THEME })}
          className="px-4 py-2 rounded-xl border border-accent/40 bg-accent/15 text-accent text-xs font-mono font-bold hover:bg-accent/25 transition-colors flex items-center gap-2 w-fit"
        >
          <RefreshCw size={14} />
          Reset to Amber Carbon
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-4 border-t border-white/10">
        <div className="space-y-8">
          <h3 className="text-lg font-bold flex items-center gap-2">
            <Palette size={20} className="text-accent" />
            Visual Identity
          </h3>
          
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-[10px] font-mono text-zinc-500 uppercase tracking-widest mb-3">Accent Color</label>
              <div className="flex items-center gap-3">
                <input type="color" {...register('accentColor')} className="w-12 h-12 rounded-xl bg-transparent border-none cursor-pointer" />
                <span className="font-mono text-sm">{currentTheme.accentColor}</span>
              </div>
            </div>
            <div>
              <label className="block text-[10px] font-mono text-zinc-500 uppercase tracking-widest mb-3">Background</label>
              <div className="flex items-center gap-3">
                <input type="color" {...register('backgroundColor')} className="w-12 h-12 rounded-xl bg-transparent border-none cursor-pointer" />
                <span className="font-mono text-sm">{currentTheme.backgroundColor}</span>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-mono text-zinc-500 uppercase tracking-widest mb-3">Typography Family</label>
            <div className="grid grid-cols-3 gap-3">
              {['sans', 'serif', 'mono'].map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setValue('fontFamily', f as any)}
                  className={`py-3 rounded-xl text-xs font-bold transition-all ${
                    currentTheme.fontFamily === f ? 'bg-accent text-black' : 'bg-white/5 text-zinc-500 hover:bg-white/10'
                  }`}
                >
                  {f.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <h3 className="text-lg font-bold flex items-center gap-2">
            <Layout size={20} className="text-accent" />
            Layout & Sizing
          </h3>

          <div className="space-y-6">
            <div>
              <div className="flex justify-between mb-3">
                <label className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Hero Font Size</label>
                <span className="text-xs font-mono text-accent">{currentTheme.heroFontSize}vw</span>
              </div>
              <input type="range" min="4" max="15" step="0.5" {...register('heroFontSize')} className="w-full accent-accent" />
            </div>

            <div>
              <div className="flex justify-between mb-3">
                <label className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Base Font Size</label>
                <span className="text-xs font-mono text-accent">{currentTheme.baseFontSize}px</span>
              </div>
              <input type="range" min="12" max="24" step="1" {...register('baseFontSize')} className="w-full accent-accent" />
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-[10px] font-mono text-zinc-500 uppercase tracking-widest mb-3">Hero Align</label>
                <div className="flex gap-2">
                  {(['left', 'center', 'right'] as const).map(a => (
                    <button
                      key={a}
                      type="button"
                      onClick={() => setValue('heroAlignment', a)}
                      className={`p-3 rounded-lg transition-all ${currentTheme.heroAlignment === a ? 'bg-accent text-black' : 'bg-white/5 text-zinc-500'}`}
                    >
                      {a === 'left' ? <AlignLeft size={18} /> : a === 'center' ? <AlignCenter size={18} /> : <AlignRight size={18} />}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-mono text-zinc-500 uppercase tracking-widest mb-3">Card Style</label>
                <select {...register('cardStyle')} className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-sm focus:outline-none focus:border-accent">
                  <option value="minimal">Minimal</option>
                  <option value="brutal">Brutal</option>
                  <option value="glass">Glass</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>

      <button
        type="submit"
        disabled={saving}
        className="bg-accent text-black font-black px-8 py-4 rounded-2xl flex items-center gap-2 hover:scale-105 transition-transform"
      >
        {saving ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
        SAVE DESIGN SYSTEM
      </button>
    </form>
  );
}

function FormField({ label, register, type = "text", placeholder }: any) {
  return (
    <div>
      <label className="block text-[10px] font-mono text-zinc-500 uppercase tracking-widest mb-2">{label}</label>
      <input
        type={type}
        {...register}
        placeholder={placeholder}
        className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-accent transition-colors"
      />
    </div>
  );
}

function ProjectCard({ project, onEdit, onDelete }: any) {
  const imgSrc = resolveProjectImage(project);
  return (
    <div className="glass p-6 rounded-[2rem] group relative overflow-hidden">
      <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
        <button onClick={onEdit} className="p-2 bg-black/50 backdrop-blur-md rounded-lg text-white hover:text-accent"><Edit2 size={18} /></button>
        <button onClick={onDelete} className="p-2 bg-black/50 backdrop-blur-md rounded-lg text-white hover:text-red-500"><Trash2 size={18} /></button>
      </div>
      <img src={imgSrc} alt={project.title} className="w-full h-48 object-cover rounded-2xl mb-6 grayscale group-hover:grayscale-0 transition-all duration-500" />
      <h3 className="text-xl font-black uppercase tracking-tighter mb-2">{project.title}</h3>
      <p className="text-zinc-500 text-sm line-clamp-2 mb-4">{project.description}</p>
      <div className="flex flex-wrap gap-2">
        {project.tech.map((t: string) => (
          <span key={t} className="text-[10px] font-mono text-accent uppercase tracking-widest">{t}</span>
        ))}
      </div>
    </div>
  );
}

function SkillCard({ skill, onEdit, onDelete }: any) {
  return (
    <div className="glass p-6 rounded-2xl flex justify-between items-center group">
      <div>
        <h3 className="font-bold uppercase tracking-tight">{skill.name}</h3>
        <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">{skill.category} • LVL {skill.level}</p>
      </div>
      <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <button onClick={onEdit} className="p-2 text-zinc-500 hover:text-white"><Edit2 size={16} /></button>
        <button onClick={onDelete} className="p-2 text-zinc-500 hover:text-red-500"><Trash2 size={16} /></button>
      </div>
    </div>
  );
}

function ExperienceCard({ experience, onEdit, onDelete }: any) {
  return (
    <div className="glass p-6 rounded-2xl flex justify-between items-center group">
      <div>
        <h3 className="font-black uppercase tracking-tighter text-xl">{experience.role}</h3>
        <p className="text-sm font-mono text-accent uppercase tracking-widest">{experience.company} • {experience.period}</p>
      </div>
      <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <button onClick={onEdit} className="p-3 bg-white/5 rounded-xl text-zinc-500 hover:text-white"><Edit2 size={18} /></button>
        <button onClick={onDelete} className="p-3 bg-white/5 rounded-xl text-zinc-500 hover:text-red-500"><Trash2 size={18} /></button>
      </div>
    </div>
  );
}

function EducationCard({ education, onEdit, onDelete }: any) {
  return (
    <div className="glass p-6 rounded-2xl flex justify-between items-center group">
      <div>
        <h3 className="font-black uppercase tracking-tighter text-xl">{education.school}</h3>
        <p className="text-sm font-mono text-accent uppercase tracking-widest">{education.degree} • {education.period}</p>
      </div>
      <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <button onClick={onEdit} className="p-3 bg-white/5 rounded-xl text-zinc-500 hover:text-white"><Edit2 size={18} /></button>
        <button onClick={onDelete} className="p-3 bg-white/5 rounded-xl text-zinc-500 hover:text-red-500"><Trash2 size={18} /></button>
      </div>
    </div>
  );
}

// --- Form Fields for Modals ---

function ProjectFormFields({ control }: any) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Controller name="title" control={control} render={({ field }) => <FormField label="Project Title" register={field} />} />
        <Controller name="subtitle" control={control} render={({ field }) => <FormField label="Subtitle (Optional)" register={field} />} />
      </div>
      <Controller name="description" control={control} render={({ field }) => (
        <div>
          <label className="block text-[10px] font-mono text-zinc-500 uppercase tracking-widest mb-2">Short Summary</label>
          <textarea {...field} className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white h-20 focus:outline-none focus:border-accent" />
        </div>
      )} />
      <Controller name="problemStatement" control={control} render={({ field }) => (
        <div>
          <label className="block text-[10px] font-mono text-zinc-500 uppercase tracking-widest mb-2">Problem Statement</label>
          <textarea {...field} className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white h-24 focus:outline-none focus:border-accent" />
        </div>
      )} />
      <Controller name="solutionOverview" control={control} render={({ field }) => (
        <div>
          <label className="block text-[10px] font-mono text-zinc-500 uppercase tracking-widest mb-2">Solution &amp; Architecture Overview</label>
          <textarea {...field} className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white h-28 focus:outline-none focus:border-accent" />
        </div>
      )} />
      <Controller name="architectureDiagram" control={control} render={({ field }) => (
        <div>
          <label className="block text-[10px] font-mono text-zinc-500 uppercase tracking-widest mb-2">System Architecture Diagram (Mermaid)</label>
          <textarea
            {...field}
            placeholder="flowchart TD&#10;    UI[Client] --> API[Server]"
            className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white h-32 focus:outline-none focus:border-accent font-mono text-xs"
          />
        </div>
      )} />
      <Controller name="highlights" control={control} render={({ field }) => (
        <div>
          <label className="block text-[10px] font-mono text-zinc-500 uppercase tracking-widest mb-2">Key Highlights (one per line)</label>
          <textarea
            value={field.value?.join('\n') || ''}
            onChange={(e) => field.onChange(e.target.value.split('\n').map(s => s.trim()).filter(Boolean))}
            className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white h-28 focus:outline-none focus:border-accent"
          />
        </div>
      )} />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Controller name="image" control={control} render={({ field }) => <FormField label="Cover Image URL" register={field} />} />
        <Controller name="github" control={control} render={({ field }) => <FormField label="GitHub Repo URL" register={field} />} />
        <Controller name="link" control={control} render={({ field }) => <FormField label="Live Demo URL" register={field} />} />
      </div>
      <Controller name="screenshots" control={control} render={({ field }) => (
        <div>
          <label className="block text-[10px] font-mono text-zinc-500 uppercase tracking-widest mb-2">
            Screenshots (one per line: URL | Caption | Label)
          </label>
          <textarea
            value={(field.value || []).map((s: any) => [s.url, s.caption, s.label].filter(Boolean).join(' | ')).join('\n')}
            onChange={(e) =>
              field.onChange(
                e.target.value
                  .split('\n')
                  .map(line => line.trim())
                  .filter(Boolean)
                  .map(line => {
                    const [url = '', caption = '', label = ''] = line.split('|').map(part => part.trim());
                    return { url, caption, label };
                  })
              )
            }
            placeholder="https://... | Main dashboard view | Dashboard"
            className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white h-24 focus:outline-none focus:border-accent font-mono text-xs"
          />
        </div>
      )} />
      <Controller name="tech" control={control} render={({ field }) => (
        <div>
          <label className="block text-[10px] font-mono text-zinc-500 uppercase tracking-widest mb-2">Technologies (comma separated)</label>
          <input 
            type="text" 
            value={field.value?.join(', ') || ''} 
            onChange={(e) => field.onChange(e.target.value.split(',').map(s => s.trim()))}
            className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-accent"
          />
        </div>
      )} />
    </div>
  );
}

function SkillFormFields({ control }: any) {
  return (
    <div className="space-y-6">
      <Controller name="name" control={control} render={({ field }) => <FormField label="Skill Name" register={field} />} />
      <div className="grid grid-cols-2 gap-4">
        <Controller name="category" control={control} render={({ field }) => (
          <div>
            <label className="block text-[10px] font-mono text-zinc-500 uppercase tracking-widest mb-2">Category</label>
            <select {...field} className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-accent">
              {['Cloud', 'Frontend', 'Backend', 'Database', 'AI/ML', 'Data', 'Tools', 'Language', 'Framework', 'Other'].map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        )} />
        <Controller name="level" control={control} render={({ field }) => (
          <div>
            <label className="block text-[10px] font-mono text-zinc-500 uppercase tracking-widest mb-2">Level (1-5)</label>
            <input type="number" min="1" max="5" {...field} className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-accent" />
          </div>
        )} />
      </div>
    </div>
  );
}

function ExperienceFormFields({ control }: any) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <Controller name="role" control={control} render={({ field }) => <FormField label="Role" register={field} />} />
        <Controller name="company" control={control} render={({ field }) => <FormField label="Company" register={field} />} />
      </div>
      <Controller name="period" control={control} render={({ field }) => <FormField label="Period" register={field} />} />
      <Controller name="description" control={control} render={({ field }) => (
        <div>
          <label className="block text-[10px] font-mono text-zinc-500 uppercase tracking-widest mb-2">Description (one per line)</label>
          <textarea 
            value={field.value?.join('\n') || ''} 
            onChange={(e) => field.onChange(e.target.value.split('\n').filter(s => s.trim()))}
            className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white h-32 focus:outline-none focus:border-accent"
          />
        </div>
      )} />
    </div>
  );
}

function EducationFormFields({ control }: any) {
  return (
    <div className="space-y-6">
      <Controller name="school" control={control} render={({ field }) => <FormField label="School" register={field} />} />
      <div className="grid grid-cols-2 gap-4">
        <Controller name="degree" control={control} render={({ field }) => <FormField label="Degree" register={field} />} />
        <Controller name="period" control={control} render={({ field }) => <FormField label="Period" register={field} />} />
      </div>
      <Controller name="details" control={control} render={({ field }) => <FormField label="Details" register={field} />} />
    </div>
  );
}
