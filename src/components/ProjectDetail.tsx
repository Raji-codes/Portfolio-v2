import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Github,
  Layers,
  Loader2,
  Maximize2,
  X,
} from 'lucide-react';
import { PROJECTS as STATIC_PROJECTS } from '../constants';
import { useEdit } from '../context/EditContext';
import {
  enrichProjectWithDefaults,
  getProjectSlug,
  resolveProjectImage,
} from '../utils/projectAssets';
import ArchitectureDiagram from './ArchitectureDiagram';

export default function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { isEditMode } = useEdit();

  const [projects, setProjects] = useState<any[]>([]);
  const [project, setProject] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [activeShotIndex, setActiveShotIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [failedUrls, setFailedUrls] = useState<Record<string, boolean>>({});

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setActiveShotIndex(0);
    setLightboxOpen(false);
    setLoading(true);

    axios
      .get('/api/projects')
      .then((res) => {
        const list =
          Array.isArray(res.data) && res.data.length > 0 ? res.data : STATIC_PROJECTS;
        const enrichedList = list.map(enrichProjectWithDefaults);
        setProjects(enrichedList);

        const targetKey = (slug || '').toLowerCase();
        const found = enrichedList.find(
          (p: any) =>
            getProjectSlug(p) === targetKey ||
            p._id === slug ||
            p.id === slug ||
            p.title?.toLowerCase().replace(/[^a-z0-9]/g, '') ===
              targetKey.replace(/[^a-z0-9]/g, '')
        );
        setProject(found || null);
        setLoading(false);
      })
      .catch(() => {
        const enrichedList = STATIC_PROJECTS.map(enrichProjectWithDefaults);
        setProjects(enrichedList);
        const targetKey = (slug || '').toLowerCase();
        const found = enrichedList.find(
          (p: any) => getProjectSlug(p) === targetKey || p.id === slug
        );
        setProject(found || null);
        setLoading(false);
      });
  }, [slug]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleFieldUpdate = (field: string, value: any) => {
    if (!project) return;
    const updated = { ...project, [field]: value };
    setProject(updated);
    setProjects((prev) =>
      prev.map((p) =>
        (project._id && p._id === project._id) || (!project._id && p.id === project.id)
          ? updated
          : p
      )
    );

    if (!project._id) return;
    setSaving(true);
    const token = localStorage.getItem('admin_token');
    axios
      .put(`/api/projects/${project._id}`, updated, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .finally(() => setSaving(false));
  };

  if (loading) {
    return (
      <section className="min-h-[75vh] flex items-center justify-center pt-28 pb-20">
        <div className="flex items-center gap-3 font-mono text-sm text-text-muted">
          <Loader2 size={18} className="animate-spin text-accent" />
          <span>Loading project case study...</span>
        </div>
      </section>
    );
  }

  if (!project) {
    return (
      <section className="min-h-[75vh] flex items-center justify-center pt-28 pb-20">
        <div className="max-w-xl mx-auto px-6 text-center space-y-5 border border-theme-border bg-secondary/70 p-10">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            Project Not Found
          </p>
          <h1 className="text-2xl font-bold text-text-main">
            We couldn&apos;t locate that project case study.
          </h1>
          <button
            type="button"
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-accent text-[#0C0B0A] font-semibold text-sm cursor-pointer"
          >
            <ArrowLeft size={16} />
            <span>Back to Portfolio</span>
          </button>
        </div>
      </section>
    );
  }

  const currentIndex = projects.findIndex(
    (p) => getProjectSlug(p) === getProjectSlug(project)
  );
  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null;
  const nextProject =
    currentIndex >= 0 && currentIndex < projects.length - 1
      ? projects[currentIndex + 1]
      : null;

  const rawShots =
    Array.isArray(project.screenshots) && project.screenshots.length > 0
      ? project.screenshots
      : [
          {
            url: project.image,
            label: project.title,
            caption: project.subtitle || project.description,
          },
        ];

  const shots = rawShots.map((shot: any) => ({
    ...shot,
    resolvedUrl: resolveProjectImage(project, shot.url),
  }));

  const activeShot = shots[Math.min(activeShotIndex, shots.length - 1)];
  const activeImgFailed = !activeShot?.resolvedUrl || failedUrls[activeShot.resolvedUrl];

  const syntaxColors = [
    'text-accent',
    'text-syntax-cyan',
    'text-syntax-amber',
    'text-syntax-purple',
  ];

  return (
    <article className="pt-28 pb-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Top Back Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navigate('/', { state: { scrollTo: 'projects' } })}
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-text-muted hover:text-accent transition-colors cursor-pointer"
          >
            <ArrowLeft size={15} />
            <span>Back to Projects</span>
          </button>

          <div className="flex items-center gap-3 font-mono text-xs text-text-muted tabular-nums">
            {saving && <Loader2 size={14} className="animate-spin text-accent" />}
            <span>
              Project 0{currentIndex >= 0 ? currentIndex + 1 : 1} of 0{projects.length}
            </span>
          </div>
        </div>

        {/* Case Study Header */}
        <header className="border border-theme-border bg-secondary/75 p-6 sm:p-10 space-y-6">
          <div className="space-y-3">
            <span className="font-mono text-xs uppercase tracking-widest text-accent block">
              Project Case Study
            </span>
            <h1
              contentEditable={isEditMode}
              onBlur={(e) => handleFieldUpdate('title', e.currentTarget.innerText)}
              suppressContentEditableWarning
              className="text-[clamp(2rem,4vw,3.1rem)] font-bold text-text-main leading-tight outline-none"
            >
              {project.title}
            </h1>
            {(project.subtitle || isEditMode) && (
              <p
                contentEditable={isEditMode}
                onBlur={(e) => handleFieldUpdate('subtitle', e.currentTarget.innerText)}
                suppressContentEditableWarning
                className="font-mono text-sm sm:text-base text-syntax-cyan outline-none"
              >
                {project.subtitle || 'Add project subtitle...'}
              </p>
            )}
          </div>

          <p
            contentEditable={isEditMode}
            onBlur={(e) => handleFieldUpdate('description', e.currentTarget.innerText)}
            suppressContentEditableWarning
            className="text-base sm:text-[17px] text-text-muted max-w-3xl leading-relaxed outline-none"
          >
            {project.description}
          </p>

          {/* Primary Action Links: Demo & GitHub Repo */}
          <div className="pt-2 flex flex-wrap items-center gap-3">
            {project.link ? (
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="px-5 py-2.5 bg-accent text-[#0C0B0A] font-semibold text-sm hover:opacity-90 transition-opacity inline-flex items-center gap-2"
              >
                <span>Live Demo</span>
                <ExternalLink size={15} />
              </a>
            ) : (
              <span className="px-4 py-2.5 border border-theme-border/70 bg-bg-dark/40 text-text-muted font-mono text-xs inline-flex items-center gap-2">
                <span>Live Demo:</span>
                {isEditMode ? (
                  <span
                    contentEditable
                    onBlur={(e) => {
                      const val = e.currentTarget.innerText.trim();
                      if (val && val.startsWith('http')) handleFieldUpdate('link', val);
                    }}
                    suppressContentEditableWarning
                    className="text-accent outline-none"
                  >
                    Paste https:// demo URL...
                  </span>
                ) : (
                  <span className="text-text-main/70">Run locally via GitHub repository</span>
                )}
              </span>
            )}

            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="px-5 py-2.5 border border-theme-border bg-bg-dark/60 text-text-main hover:border-syntax-cyan text-sm font-medium transition-colors inline-flex items-center gap-2"
              >
                <Github size={16} className="text-syntax-cyan" />
                <span>GitHub Repository</span>
                <ExternalLink size={14} className="text-text-muted" />
              </a>
            )}
          </div>

          {/* Unboxed Tech Summary Row */}
          <div className="pt-5 border-t border-theme-border font-mono text-xs flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
            <span className="text-text-muted uppercase tracking-wider mr-1">Stack:</span>
            {Array.isArray(project.tech) &&
              project.tech.map((t: string, i: number) => (
                <span key={i} className="inline-flex items-center gap-2.5">
                  <span className={syntaxColors[i % syntaxColors.length]}>{t}</span>
                  {i < project.tech.length - 1 && (
                    <span className="text-text-muted/40" aria-hidden="true">
                      ·
                    </span>
                  )}
                </span>
              ))}
          </div>
        </header>

        {/* Screenshots & Visual Showcase */}
        <section aria-labelledby="screenshots-heading" className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-accent block mb-1">
                Visual Walkthrough
              </span>
              <h2 id="screenshots-heading" className="text-2xl font-bold">
                Screenshots &amp; Architecture View
              </h2>
            </div>
            {shots.length > 1 && (
              <span className="font-mono text-xs text-text-muted tabular-nums">
                {activeShotIndex + 1} / {shots.length}
              </span>
            )}
          </div>

          <div className="border border-theme-border bg-secondary/60 overflow-hidden">
            <div className="relative aspect-video bg-bg-dark overflow-hidden group">
              {activeImgFailed ? (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-to-br from-secondary via-bg-dark to-secondary text-center">
                  <Layers size={36} className="text-accent mb-3 opacity-80" />
                  <p className="font-mono text-sm uppercase tracking-widest text-text-muted">
                    {activeShot?.label || project.title}
                  </p>
                </div>
              ) : (
                <>
                  <img
                    src={activeShot.resolvedUrl}
                    alt={activeShot.label || project.title}
                    onError={() =>
                      setFailedUrls((prev) => ({
                        ...prev,
                        [activeShot.resolvedUrl]: true,
                      }))
                    }
                    onClick={() => setLightboxOpen(true)}
                    className="w-full h-full object-cover cursor-zoom-in transition-transform duration-300 group-hover:scale-[1.01]"
                  />
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    aria-label="Expand screenshot"
                    className="absolute bottom-4 right-4 px-3 py-1.5 bg-bg-dark/85 border border-theme-border text-text-main font-mono text-xs inline-flex items-center gap-1.5 hover:border-accent transition-colors cursor-pointer"
                  >
                    <Maximize2 size={13} className="text-accent" />
                    <span>Expand</span>
                  </button>
                </>
              )}
            </div>

            <div className="px-6 py-4 border-t border-theme-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                {activeShot?.label && (
                  <p className="font-mono text-xs text-syntax-cyan uppercase tracking-wider mb-1">
                    {activeShot.label}
                  </p>
                )}
                <p className="text-sm text-text-muted">{activeShot?.caption}</p>
              </div>
            </div>

            {shots.length > 1 && (
              <div className="px-6 pb-5 pt-2 flex flex-wrap gap-3">
                {shots.map((shot: any, idx: number) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveShotIndex(idx)}
                    className={`border px-3 py-2 text-left font-mono text-xs transition-colors cursor-pointer ${
                      idx === activeShotIndex
                        ? 'border-accent bg-accent/15 text-text-main'
                        : 'border-theme-border bg-bg-dark/60 text-text-muted hover:text-text-main'
                    }`}
                  >
                    0{idx + 1} · {shot.label || `View ${idx + 1}`}
                  </button>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Problem Statement & Solution Overview */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="border border-theme-border bg-secondary/60 p-6 sm:p-7 space-y-3">
            <span className="font-mono text-xs uppercase tracking-widest text-syntax-amber block">
              01 · Problem Statement
            </span>
            <h2 className="text-xl font-bold text-text-main">What It Solves</h2>
            <p
              contentEditable={isEditMode}
              onBlur={(e) => handleFieldUpdate('problemStatement', e.currentTarget.innerText)}
              suppressContentEditableWarning
              className="text-sm sm:text-base text-text-muted leading-relaxed outline-none"
            >
              {project.problemStatement || project.description}
            </p>
          </div>

          <div className="border border-theme-border bg-secondary/60 p-6 sm:p-7 space-y-3">
            <span className="font-mono text-xs uppercase tracking-widest text-syntax-cyan block">
              02 · System Approach
            </span>
            <h2 className="text-xl font-bold text-text-main">Architecture &amp; Solution</h2>
            <p
              contentEditable={isEditMode}
              onBlur={(e) => handleFieldUpdate('solutionOverview', e.currentTarget.innerText)}
              suppressContentEditableWarning
              className="text-sm sm:text-base text-text-muted leading-relaxed outline-none"
            >
              {project.solutionOverview || project.description}
            </p>
          </div>
        </section>

        {/* System Architecture Diagram */}
        {project.architectureDiagram && (
          <section className="border border-theme-border bg-secondary/60 p-6 sm:p-8 space-y-5">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-syntax-cyan block mb-1">
                03 · System Architecture Diagram
              </span>
              <h2 className="text-2xl font-bold text-text-main">End-to-End Architecture &amp; Data Flow</h2>
            </div>
            <ArchitectureDiagram chart={project.architectureDiagram} title={project.title} />
          </section>
        )}

        {/* Engineering Highlights */}
        {Array.isArray(project.highlights) && project.highlights.length > 0 && (
          <section className="border border-theme-border bg-secondary/60 p-6 sm:p-8 space-y-5">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-accent block mb-1">
                04 · Implementation Highlights
              </span>
              <h2 className="text-2xl font-bold text-text-main">Key Engineering Deliverables</h2>
            </div>

            <ul className="space-y-3">
              {project.highlights.map((bullet: string, idx: number) => (
                <li
                  key={idx}
                  className="flex gap-3 text-sm sm:text-base text-text-muted leading-relaxed border-b border-theme-border/40 pb-3 last:border-b-0 last:pb-0"
                >
                  <span className="font-mono text-accent font-bold shrink-0">&gt;</span>
                  <span
                    contentEditable={isEditMode}
                    onBlur={(e) => {
                      const next = [...project.highlights];
                      next[idx] = e.currentTarget.innerText;
                      handleFieldUpdate('highlights', next);
                    }}
                    suppressContentEditableWarning
                    className="outline-none"
                  >
                    {bullet}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Tech Stack Breakdown */}
        <section className="border border-theme-border bg-secondary/60 p-6 sm:p-8 space-y-6">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-syntax-purple block mb-1">
              05 · Technology Breakdown
            </span>
            <h2 className="text-2xl font-bold text-text-main">Tech Stack &amp; Tooling</h2>
          </div>

          {Array.isArray(project.techDetails) && project.techDetails.length > 0 && (
            <div className="divide-y divide-theme-border border border-theme-border bg-bg-dark/40">
              {project.techDetails.map((row: any, idx: number) => (
                <div
                  key={idx}
                  className="grid grid-cols-1 md:grid-cols-12 gap-3 p-4 sm:p-5 text-sm"
                >
                  <div className="md:col-span-3 font-mono text-xs uppercase tracking-wider text-accent">
                    {row.layer}
                  </div>
                  <div className="md:col-span-4 font-mono text-xs sm:text-sm text-syntax-cyan">
                    {row.tools}
                  </div>
                  <div className="md:col-span-5 text-text-muted leading-relaxed">
                    {row.rationale}
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="pt-2 font-mono text-xs flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
            {Array.isArray(project.tech) &&
              project.tech.map((t: string, i: number) => (
                <span key={i} className="inline-flex items-center gap-2.5">
                  <span className={syntaxColors[i % syntaxColors.length]}>{t}</span>
                  {i < project.tech.length - 1 && (
                    <span className="text-text-muted/40" aria-hidden="true">
                      ·
                    </span>
                  )}
                </span>
              ))}
          </div>
        </section>

        {/* Bottom Prev / Next Case Study Switcher */}
        {(prevProject || nextProject) && (
          <nav
            aria-label="Browse other projects"
            className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-theme-border"
          >
            {prevProject ? (
              <Link
                to={`/projects/${getProjectSlug(prevProject)}`}
                className="border border-theme-border bg-secondary/60 p-5 hover:border-accent/50 transition-colors flex flex-col justify-between gap-2"
              >
                <span className="font-mono text-xs text-text-muted inline-flex items-center gap-1.5">
                  <ArrowLeft size={13} />
                  <span>Previous Project</span>
                </span>
                <span className="text-lg font-bold text-text-main">{prevProject.title}</span>
              </Link>
            ) : (
              <div />
            )}

            {nextProject && (
              <Link
                to={`/projects/${getProjectSlug(nextProject)}`}
                className="border border-theme-border bg-secondary/60 p-5 hover:border-accent/50 transition-colors flex flex-col items-start sm:items-end justify-between gap-2"
              >
                <span className="font-mono text-xs text-text-muted inline-flex items-center gap-1.5">
                  <span>Next Project</span>
                  <ArrowRight size={13} />
                </span>
                <span className="text-lg font-bold text-text-main">{nextProject.title}</span>
              </Link>
            )}
          </nav>
        )}
      </div>

      {/* Lightbox Modal for Screenshot Inspection */}
      {lightboxOpen && !activeImgFailed && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="max-w-5xl w-full border border-theme-border bg-bg-dark overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3 border-b border-theme-border flex items-center justify-between">
              <span className="font-mono text-xs text-text-main">
                {activeShot?.label || project.title}
              </span>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close expanded screenshot"
                className="text-text-muted hover:text-accent p-1 cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>
            <img
              src={activeShot.resolvedUrl}
              alt={activeShot.label || project.title}
              className="w-full max-h-[78vh] object-contain bg-bg-dark"
            />
            {activeShot?.caption && (
              <p className="px-5 py-3 border-t border-theme-border text-xs sm:text-sm text-text-muted">
                {activeShot.caption}
              </p>
            )}
          </div>
        </div>
      )}
    </article>
  );
}
