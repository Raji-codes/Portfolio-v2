import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'motion/react';
import { ArrowRight, ExternalLink, GitFork, Github, Layers, Loader2, Plus, Trash2 } from 'lucide-react';
import { PROJECTS as STATIC_PROJECTS, PERSONAL_INFO as FALLBACK_INFO } from '../constants';
import { useEdit } from '../context/EditContext';
import { enrichProjectWithDefaults, getProjectSlug, resolveProjectImage } from '../utils/projectAssets';
import ArchitectureDiagram from './ArchitectureDiagram';

export default function Projects() {
  const { isEditMode, activeTheme } = useEdit();
  const [projects, setProjects] = useState<any[]>([]);
  const [info, setInfo] = useState(FALLBACK_INFO);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [expandedArchKey, setExpandedArchKey] = useState<string | null>(null);
  const currentTheme = activeTheme || info.theme;

  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState<string | null>(null);

  useEffect(() => {
    Promise.all([
      axios.get('/api/projects'),
      axios.get('/api/personal-info')
    ]).then(([projectsRes, infoRes]) => {
      if (Array.isArray(projectsRes.data) && projectsRes.data.length > 0) {
        setProjects(projectsRes.data.map(enrichProjectWithDefaults));
      } else {
        setProjects(STATIC_PROJECTS.map(enrichProjectWithDefaults));
      }
      if (infoRes.data && typeof infoRes.data === 'object' && 'name' in infoRes.data) {
        setInfo(infoRes.data);
      }
      setLoading(false);
    }).catch(() => {
      setProjects(STATIC_PROJECTS.map(enrichProjectWithDefaults));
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

  const syntaxColors = [
    'text-accent',
    'text-syntax-cyan',
    'text-syntax-amber',
    'text-syntax-purple',
  ];

  return (
    <section id="projects" className="py-20 scroll-mt-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`mb-12 flex justify-between items-end ${
            currentTheme?.sectionTitleAlignment === 'center' ? 'text-center justify-center' : ''
          }`}
        >
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-accent block mb-2">
              01 · Architecture &amp; Engineering
            </span>
            <h2
              contentEditable={isEditMode}
              onBlur={(e) => handleInfoUpdate('projectsTitle', e.currentTarget.innerText)}
              suppressContentEditableWarning
              className="text-3xl font-bold mb-2 outline-none"
            >
              {info.projectsTitle || 'Featured Projects'}
            </h2>
            <p
              contentEditable={isEditMode}
              onBlur={(e) => handleInfoUpdate('projectsSubtitle', e.currentTarget.innerText)}
              suppressContentEditableWarning
              className="text-text-muted text-sm sm:text-base outline-none max-w-2xl"
            >
              {info.projectsSubtitle || 'Cloud infrastructure, CI/CD automation, 3D spatial interfaces, and AI systems.'}
            </p>
            {isEditMode && (
              <button
                type="button"
                onClick={async () => {
                  const token = localStorage.getItem('admin_token');
                  const res = await axios.post('/api/projects', {
                    title: 'New Project',
                    subtitle: 'Project Subtitle',
                    description: 'Description of the new project.',
                    problemStatement: 'Describe the core technical problem solved by this project.',
                    solutionOverview: 'Explain the system architecture and engineering implementation.',
                    highlights: ['Key architectural highlight or outcome'],
                    tech: ['React', 'TypeScript'],
                    image: '/src/assets/images/project_collab_canvas_1797427278958.jpg'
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

        <div className="space-y-6">
          {projects.map((project, index) => {
            const key = project._id || project.id || String(index);
            const imgSrc = resolveProjectImage(project);
            const showFallback = !imgSrc || failedImages[key];
            const slug = getProjectSlug(project);
            const detailPath = `/projects/${slug}`;
            const isArchOpen = expandedArchKey === key;

            return (
              <motion.article
                key={key}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="border border-theme-border bg-secondary/60 overflow-hidden transition-colors hover:border-accent/40"
              >
                <div className="grid grid-cols-1 md:grid-cols-12">
                  <div className="md:col-span-4 min-h-[220px] md:min-h-full overflow-hidden border-b md:border-b-0 md:border-r border-theme-border relative bg-bg-dark">
                    {showFallback ? (
                      <Link
                        to={detailPath}
                        className="w-full h-full min-h-[220px] flex flex-col items-center justify-center p-6 bg-gradient-to-br from-secondary via-bg-dark to-secondary text-center"
                      >
                        <Layers size={28} className="text-accent mb-3 opacity-80" />
                        <span className="font-mono text-xs uppercase tracking-widest text-text-muted">
                          {project.title}
                        </span>
                      </Link>
                    ) : (
                      <Link to={detailPath} className="block w-full h-full">
                        <img
                          src={imgSrc}
                          alt={`${project.title} — ${project.subtitle || 'Technical architecture visual'}`}
                          onError={() => setFailedImages(prev => ({ ...prev, [key]: true }))}
                          className="w-full h-full object-cover opacity-90 hover:opacity-100 transition-opacity"
                        />
                      </Link>
                    )}
                    {savingId === project._id && (
                      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center">
                        <Loader2 className="animate-spin text-accent" size={22} />
                      </div>
                    )}
                  </div>

                  <div className="md:col-span-8 p-6 sm:p-7 flex flex-col justify-between gap-5">
                    <div>
                      <div className="flex justify-between items-center mb-3 pb-2.5 border-b border-theme-border/70">
                        <span className="font-mono text-xs tabular-nums text-text-muted">
                          <span className="text-accent font-semibold">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                          <span className="mx-2 text-text-muted/50">·</span>
                          <span className="text-syntax-cyan">
                            {(project.title || 'project').toLowerCase().replace(/\s+/g, '-')}
                          </span>
                        </span>
                        <div className="flex items-center gap-3">
                          {project.github && (
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noreferrer"
                              aria-label={`${project.title} GitHub repository`}
                              className="inline-flex items-center gap-1.5 font-mono text-xs text-text-muted hover:text-syntax-cyan transition-colors"
                            >
                              <Github size={15} />
                              <span className="hidden sm:inline">Source</span>
                            </a>
                          )}
                          {project.link && (
                            <a
                              href={project.link}
                              target="_blank"
                              rel="noreferrer"
                              aria-label={`${project.title} live demo`}
                              className="inline-flex items-center gap-1 font-mono text-xs text-text-muted hover:text-syntax-purple transition-colors"
                            >
                              <ExternalLink size={15} />
                              <span className="hidden sm:inline">Demo</span>
                            </a>
                          )}
                          {isEditMode && project._id && (
                            <button
                              type="button"
                              onClick={async () => {
                                if (!confirm('Delete this project?')) return;
                                const token = localStorage.getItem('admin_token');
                                await axios.delete(`/api/projects/${project._id}`, {
                                  headers: { Authorization: `Bearer ${token}` }
                                });
                                setProjects(projects.filter(p => p._id !== project._id));
                              }}
                              className="text-red-500/70 hover:text-red-500"
                            >
                              <Trash2 size={15} />
                            </button>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-2">
                        {isEditMode ? (
                          <h3
                            contentEditable
                            onBlur={(e) => handleUpdate(project, 'title', e.currentTarget.innerText)}
                            suppressContentEditableWarning
                            className="text-xl font-bold text-text-main outline-none"
                          >
                            {project.title}
                          </h3>
                        ) : (
                          <h3 className="text-xl font-bold text-text-main">
                            <Link to={detailPath} className="hover:text-accent transition-colors">
                              {project.title}
                            </Link>
                          </h3>
                        )}
                        {(project.subtitle || isEditMode) && (
                          <span
                            contentEditable={isEditMode}
                            onBlur={(e) => handleUpdate(project, 'subtitle', e.currentTarget.innerText)}
                            suppressContentEditableWarning
                            className="text-sm text-syntax-cyan font-medium outline-none"
                          >
                            {project.subtitle || (isEditMode ? 'Add subtitle...' : '')}
                          </span>
                        )}
                      </div>

                      <p
                        contentEditable={isEditMode}
                        onBlur={(e) => handleUpdate(project, 'description', e.currentTarget.innerText)}
                        suppressContentEditableWarning
                        className="text-sm text-text-muted mb-4 leading-relaxed outline-none"
                      >
                        {project.description}
                      </p>

                      {Array.isArray(project.highlights) && project.highlights.length > 0 && (
                        <ul className="space-y-1.5">
                          {project.highlights.map((bullet: string, bIdx: number) => (
                            <li key={bIdx} className="text-xs sm:text-[13px] text-text-muted/95 flex gap-2.5 leading-relaxed">
                              <span className="text-accent font-mono shrink-0">&gt;</span>
                              <span
                                contentEditable={isEditMode}
                                onBlur={(e) => {
                                  const nextHighlights = [...project.highlights];
                                  nextHighlights[bIdx] = e.currentTarget.innerText;
                                  handleUpdate(project, 'highlights', nextHighlights);
                                }}
                                suppressContentEditableWarning
                                className="outline-none"
                              >
                                {bullet}
                              </span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    {/* Bottom bar: unboxed stack list + Architecture toggle + Click for more info */}
                    <div className="pt-3 border-t border-theme-border/60 flex flex-col gap-3">
                      <div className="font-mono text-xs flex flex-wrap items-center gap-x-2 gap-y-1">
                        {Array.isArray(project.tech) && project.tech.map((t: string, i: number) => (
                          <span key={i} className="inline-flex items-center gap-2">
                            <span
                              contentEditable={isEditMode}
                              onBlur={(e) => {
                                const newTech = [...project.tech];
                                newTech[i] = e.currentTarget.innerText.trim();
                                handleUpdate(project, 'tech', newTech);
                              }}
                              suppressContentEditableWarning
                              className={`outline-none ${syntaxColors[i % syntaxColors.length]}`}
                            >
                              {t}
                            </span>
                            {i < project.tech.length - 1 && (
                              <span className="text-text-muted/40" aria-hidden="true">·</span>
                            )}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5">
                        {project.architectureDiagram && (
                          <button
                            type="button"
                            onClick={() => setExpandedArchKey(isArchOpen ? null : key)}
                            className={`inline-flex items-center gap-2 px-3.5 py-2 border font-mono text-xs uppercase tracking-wider transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                              isArchOpen
                                ? 'border-syntax-cyan bg-syntax-cyan text-[#0C0B0A] font-semibold'
                                : 'border-theme-border bg-bg-dark/60 text-syntax-cyan hover:border-syntax-cyan'
                            }`}
                          >
                            <GitFork size={13} />
                            <span>{isArchOpen ? 'Hide Architecture' : 'Architecture Diagram'}</span>
                          </button>
                        )}

                        <Link
                          to={detailPath}
                          className="inline-flex items-center gap-2 px-3.5 py-2 border border-accent/45 bg-accent/10 text-accent hover:bg-accent hover:text-[#0C0B0A] font-mono text-xs font-semibold uppercase tracking-wider transition-colors whitespace-nowrap shrink-0"
                        >
                          <span>Click for more info</span>
                          <ArrowRight size={13} />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Expandable inline Mermaid Architecture Diagram */}
                {isArchOpen && project.architectureDiagram && (
                  <div className="border-t border-theme-border p-4 sm:p-6 bg-bg-dark/60">
                    <ArchitectureDiagram
                      chart={project.architectureDiagram}
                      title={project.title}
                      compact
                    />
                  </div>
                )}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
