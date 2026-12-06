import { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'motion/react';
import { ExternalLink, Github, Loader2, Plus, Trash2 } from 'lucide-react';
import { PROJECTS as STATIC_PROJECTS, PERSONAL_INFO as FALLBACK_INFO } from '../constants';
import { useEdit } from '../context/EditContext';

export default function Projects() {
  const { isEditMode, activeTheme } = useEdit();
  const [projects, setProjects] = useState<any[]>([]);
  const [info, setInfo] = useState(FALLBACK_INFO);
  const currentTheme = activeTheme || info.theme;

  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState<string | null>(null);

  useEffect(() => {
    Promise.all([
      axios.get('/api/projects'),
      axios.get('/api/personal-info')
    ]).then(([projectsRes, infoRes]) => {
      if (Array.isArray(projectsRes.data) && projectsRes.data.length > 0) {
        setProjects(projectsRes.data);
      } else {
        setProjects(STATIC_PROJECTS);
      }
      if (infoRes.data) setInfo(infoRes.data);
      setLoading(false);
    }).catch(() => {
      setProjects(STATIC_PROJECTS);
      setLoading(false);
    });
  }, []);

  const handleInfoUpdate = (field: string, value: string) => {
    const updated = { ...info, [field]: value };
    setInfo(updated);
    const token = localStorage.getItem('admin_token');
    axios.put('/api/personal-info', updated, {
      headers: { Authorization: `Bearer ${token}` }
    });
  };

  const handleUpdate = (project: any, field: string, value: any) => {
    const updatedProject = { ...project, [field]: value };
    const newProjects = projects.map(p => {
      if (project._id && p._id === project._id) return updatedProject;
      if (!project._id && project.id && p.id === project.id) return updatedProject;
      return p;
    });
    setProjects(newProjects);

    if (!project._id) return;
    setSavingId(project._id);
    const token = localStorage.getItem('admin_token');
    axios.put(`/api/projects/${project._id}`, updatedProject, {
      headers: { Authorization: `Bearer ${token}` }
    })
    .finally(() => setSavingId(null));
  };

  if (loading || projects.length === 0) return null;

  const syntaxTagClasses = [
    'text-accent border-accent/25',
    'text-syntax-cyan border-syntax-cyan/25',
    'text-syntax-amber border-syntax-amber/25',
    'text-syntax-purple border-syntax-purple/25',
  ];

  return (
    <section id="projects" className="py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`mb-12 flex justify-between items-end ${
          currentTheme?.sectionTitleAlignment === 'center' ? 'text-center justify-center' : ''
        }`}>
          <div>
            <span className="text-xs font-mono uppercase tracking-widest block mb-2">
              <span className="text-accent">$</span>{' '}
              <span className="text-syntax-cyan">ls -la</span>{' '}
              <span className="text-syntax-amber">./projects</span>
            </span>
            <h2
              contentEditable={isEditMode}
              onBlur={(e) => handleInfoUpdate('projectsTitle', e.currentTarget.innerText)}
              suppressContentEditableWarning
              className={`text-3xl font-bold mb-2 outline-none flex items-center ${
                currentTheme?.sectionTitleAlignment === 'center' ? 'justify-center' : ''
              }`}
            >
              <span>{info.projectsTitle || 'Featured Projects'}</span>
              <span className="text-syntax-purple opacity-60 ml-1 font-mono">{info.codeSuffix || ' />'}</span>
            </h2>
            <p
              contentEditable={isEditMode}
              onBlur={(e) => handleInfoUpdate('projectsSubtitle', e.currentTarget.innerText)}
              suppressContentEditableWarning
              className="text-text-muted outline-none"
            >
              {info.projectsSubtitle || 'A selection of my recent work and experiments.'}
            </p>
            {isEditMode && (
              <button
                onClick={async () => {
                  const token = localStorage.getItem('admin_token');
                  const res = await axios.post('/api/projects', {
                    title: 'New Project',
                    description: 'Description of the new project.',
                    tech: ['React'],
                    image: 'https://picsum.photos/seed/project/800/600'
                  }, { headers: { Authorization: `Bearer ${token}` } });
                  setProjects([...projects, res.data]);
                }}
                className="mt-4 px-4 py-2 bg-accent/20 text-accent border border-accent/30 hover:bg-accent/30 transition-colors flex items-center gap-2 w-fit text-sm font-mono"
              >
                <Plus size={16} />
                Add Project
              </button>
            )}
          </div>
        </div>

        <div className="space-y-5">
          {projects.map((project, index) => (
            <motion.div
              key={project._id || project.id || index}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="border border-theme-border bg-secondary/60 grid grid-cols-1 md:grid-cols-12 overflow-hidden transition-colors hover:border-syntax-cyan/35"
            >
              <div className="md:col-span-4 aspect-video md:aspect-auto overflow-hidden border-b md:border-b-0 md:border-r border-theme-border relative">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover opacity-85 hover:opacity-100 transition-opacity"
                  referrerPolicy="no-referrer"
                />
                {savingId === project._id && (
                  <div className="absolute inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center">
                    <Loader2 className="animate-spin text-accent" size={22} />
                  </div>
                )}
              </div>
              <div className="md:col-span-8 p-6 font-mono flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center mb-3 border-b border-theme-border/70 pb-2">
                    <span className="text-xs">
                      <span className="text-syntax-amber">[0{index + 1}]</span>{' '}
                      <span className="text-syntax-cyan">./{project.title.toLowerCase().replace(/\s+/g, '-')}</span>
                    </span>
                    <div className="flex gap-3">
                      {project.github && (
                        <a href={project.github} target="_blank" rel="noreferrer" className="text-text-muted hover:text-syntax-cyan transition-colors">
                          <Github size={16} />
                        </a>
                      )}
                      {project.link && (
                        <a href={project.link} target="_blank" rel="noreferrer" className="text-text-muted hover:text-syntax-purple transition-colors">
                          <ExternalLink size={16} />
                        </a>
                      )}
                      {isEditMode && (
                        <button
                          onClick={async () => {
                            if (!confirm('Delete this project?')) return;
                            const token = localStorage.getItem('admin_token');
                            await axios.delete(`/api/projects/${project._id}`, { headers: { Authorization: `Bearer ${token}` } });
                            setProjects(projects.filter(p => p._id !== project._id));
                          }}
                          className="text-red-500/70 hover:text-red-500"
                        >
                          <Trash2 size={15} />
                        </button>
                      )}
                    </div>
                  </div>
                  <h3
                    contentEditable={isEditMode}
                    onBlur={(e) => handleUpdate(project, 'title', e.currentTarget.innerText)}
                    suppressContentEditableWarning
                    className="text-lg sm:text-xl font-bold text-text-main mb-2 outline-none"
                  >
                    {project.title}
                  </h3>
                  <p
                    contentEditable={isEditMode}
                    onBlur={(e) => handleUpdate(project, 'description', e.currentTarget.innerText)}
                    suppressContentEditableWarning
                    className="text-xs sm:text-sm text-text-muted mb-4 leading-relaxed outline-none"
                  >
                    {project.description}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t: string, i: number) => (
                    <span
                      key={i}
                      contentEditable={isEditMode}
                      onBlur={(e) => {
                        const newTech = [...project.tech];
                        newTech[i] = e.currentTarget.innerText.replace(/^\[|\]$/g, '');
                        handleUpdate(project, 'tech', newTech);
                      }}
                      suppressContentEditableWarning
                      className={`text-[11px] px-2 py-0.5 border bg-bg-dark/50 outline-none ${syntaxTagClasses[i % syntaxTagClasses.length]}`}
                    >
                      [{t}]
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
