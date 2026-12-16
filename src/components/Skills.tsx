import { useState, useEffect } from 'react';
import axios from 'axios';
import { Loader2, Plus, Trash2 } from 'lucide-react';
import { SKILLS as STATIC_SKILLS, PERSONAL_INFO as FALLBACK_INFO } from '../constants';
import { useEdit } from '../context/EditContext';

export default function Skills() {
  const { isEditMode } = useEdit();
  const [skills, setSkills] = useState<any[]>([]);
  const [info, setInfo] = useState(FALLBACK_INFO);
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState<string | null>(null);

  useEffect(() => {
    Promise.all([
      axios.get('/api/skills'),
      axios.get('/api/personal-info')
    ]).then(([skillsRes, infoRes]) => {
      if (Array.isArray(skillsRes.data) && skillsRes.data.length > 0) {
        setSkills(skillsRes.data);
      } else {
        setSkills(STATIC_SKILLS);
      }
      if (infoRes.data && typeof infoRes.data === 'object' && 'name' in infoRes.data) {
        setInfo(infoRes.data);
      }
      setLoading(false);
    }).catch(() => {
      setSkills(STATIC_SKILLS);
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

  const handleUpdate = (skill: any, field: string, value: any) => {
    const updatedSkill = { ...skill, [field]: value };
    const newSkills = skills.map(s => {
      if (skill._id && s._id === skill._id) return updatedSkill;
      if (!skill._id && skill.name && s.name === skill.name) return updatedSkill;
      return s;
    });
    setSkills(newSkills);

    if (!skill._id) return;
    setSavingId(skill._id);
    const token = localStorage.getItem('admin_token');
    axios.put(`/api/skills/${skill._id}`, updatedSkill, {
      headers: { Authorization: `Bearer ${token}` }
    })
    .finally(() => setSavingId(null));
  };

  if (loading || skills.length === 0) return null;

  const categories = Array.from(new Set(skills.map(s => s.category)));
  const filteredSkills =
    activeCategory === 'All'
      ? skills
      : skills.filter(s => s.category === activeCategory);

  const syntaxPalette = ['text-accent', 'text-syntax-cyan', 'text-syntax-amber', 'text-syntax-purple'];
  const getCategoryColor = (cat: string) => {
    const idx = categories.indexOf(cat);
    return syntaxPalette[(idx >= 0 ? idx : 0) % syntaxPalette.length];
  };

  const softSkills =
    Array.isArray(info.softSkills) && info.softSkills.length > 0
      ? info.softSkills
      : FALLBACK_INFO.softSkills || [];

  return (
    <section id="skills" className="py-20 section-band scroll-mt-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-accent block mb-2">
              02 · Capabilities &amp; Stack
            </span>
            <h2
              contentEditable={isEditMode}
              onBlur={(e) => handleInfoUpdate('skillsTitle', e.currentTarget.innerText)}
              suppressContentEditableWarning
              className="text-3xl font-bold mb-2 outline-none"
            >
              {info.skillsTitle || 'Technical Skills'}
            </h2>
            <p
              contentEditable={isEditMode}
              onBlur={(e) => handleInfoUpdate('skillsSubtitle', e.currentTarget.innerText)}
              suppressContentEditableWarning
              className="text-text-muted text-sm sm:text-base outline-none max-w-xl"
            >
              {info.skillsSubtitle || 'Hands-on tooling across AWS, containers, infrastructure as code, and full-stack development.'}
            </p>
            {isEditMode && (
              <button
                type="button"
                onClick={async () => {
                  const token = localStorage.getItem('admin_token');
                  const res = await axios.post('/api/skills', { name: 'New Skill', category: 'Cloud', level: 3 }, {
                    headers: { Authorization: `Bearer ${token}` }
                  });
                  setSkills([...skills, res.data]);
                }}
                className="mt-4 px-4 py-2 bg-accent/20 text-accent border border-accent/30 hover:bg-accent/30 transition-colors flex items-center gap-2 w-fit text-sm font-mono"
              >
                <Plus size={16} />
                Add Skill
              </button>
            )}
          </div>

          {/* Interactive category filter controls */}
          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter skills by category">
            {['All', ...categories].map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3 py-1.5 text-xs font-mono uppercase tracking-wider border transition-colors cursor-pointer ${
                    isActive
                      ? 'border-accent bg-accent text-[#0C0B0A] font-semibold'
                      : 'border-theme-border bg-secondary/60 text-text-muted hover:text-text-main hover:border-accent/40'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Technical Skill Matrix */}
        <div className="border border-theme-border bg-secondary/60 p-6 font-mono text-xs sm:text-sm space-y-4">
          <div className="border-b border-theme-border pb-3 flex items-center justify-between text-xs tabular-nums">
            <span className="text-text-main font-semibold uppercase tracking-wider">
              {activeCategory === 'All' ? 'All Domains' : activeCategory}
            </span>
            <span className="text-text-muted">
              {filteredSkills.length} Skills · {categories.length} Domains
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-3">
            {filteredSkills.map((skill, index) => {
              const level = Math.max(1, Math.min(5, skill.level || 3));
              const barColor = index % 2 === 0 ? 'text-accent' : 'text-syntax-cyan';
              return (
                <div
                  key={skill._id || skill.name || index}
                  className="flex items-center justify-between gap-2 py-1.5 border-b border-theme-border/40 relative tabular-nums"
                >
                  {savingId === skill._id && (
                    <Loader2 className="animate-spin text-accent shrink-0" size={12} />
                  )}
                  <div className="min-w-0 flex items-center gap-2">
                    <span
                      contentEditable={isEditMode}
                      onBlur={(e) => handleUpdate(skill, 'name', e.currentTarget.innerText)}
                      suppressContentEditableWarning
                      className="text-text-main font-medium outline-none truncate"
                    >
                      {skill.name}
                    </span>
                    <span className={`${getCategoryColor(skill.category)} opacity-85 text-[11px] shrink-0`}>
                      {skill.category}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="whitespace-nowrap inline-flex items-center" aria-label={`Proficiency ${level} out of 5`}>
                      <span className="text-text-muted/60">[</span>
                      {[1, 2, 3, 4, 5].map((block) => (
                        <button
                          key={block}
                          type="button"
                          disabled={!isEditMode}
                          onClick={() => handleUpdate(skill, 'level', block)}
                          className={`leading-none ${
                            block <= level ? barColor : 'text-text-muted/30'
                          } ${isEditMode ? 'cursor-pointer hover:opacity-80' : 'cursor-default'}`}
                        >
                          {block <= level ? '█' : '░'}
                        </button>
                      ))}
                      <span className="text-text-muted/60">]</span>
                    </span>
                    {isEditMode && skill._id && (
                      <button
                        type="button"
                        onClick={async () => {
                          if (!confirm('Delete this skill?')) return;
                          const token = localStorage.getItem('admin_token');
                          await axios.delete(`/api/skills/${skill._id}`, {
                            headers: { Authorization: `Bearer ${token}` }
                          });
                          setSkills(skills.filter(s => s._id !== skill._id));
                        }}
                        className="p-0.5 text-red-500/60 hover:text-red-500 transition-colors"
                      >
                        <Trash2 size={11} />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Soft Skills — unboxed typographic row */}
        {softSkills.length > 0 && (
          <div className="mt-6 border border-theme-border bg-secondary/40 px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span className="font-mono text-xs uppercase tracking-wider text-syntax-purple shrink-0">
              Soft Skills
            </span>
            <p className="text-sm text-text-muted">
              {softSkills.join(' · ')}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
