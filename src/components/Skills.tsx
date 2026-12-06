import { useState, useEffect } from 'react';
import axios from 'axios';
import { Loader2, Plus, Trash2 } from 'lucide-react';
import { SKILLS as STATIC_SKILLS, PERSONAL_INFO as FALLBACK_INFO } from '../constants';
import { useEdit } from '../context/EditContext';

export default function Skills() {
  const { isEditMode } = useEdit();
  const [skills, setSkills] = useState<any[]>([]);
  const [info, setInfo] = useState(FALLBACK_INFO);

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
      if (infoRes.data) setInfo(infoRes.data);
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
  const syntaxPalette = ['text-accent', 'text-syntax-cyan', 'text-syntax-amber', 'text-syntax-purple'];
  const getCategoryColor = (cat: string) => {
    const idx = categories.indexOf(cat);
    return syntaxPalette[(idx >= 0 ? idx : 0) % syntaxPalette.length];
  };

  return (
    <section id="skills" className="py-20 section-band">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest block mb-2">
              <span className="text-accent">$</span>{' '}
              <span className="text-syntax-cyan">cat package.json</span>{' '}
              <span className="text-text-muted">|</span>{' '}
              <span className="text-syntax-purple">jq</span>{' '}
              <span className="text-syntax-amber">.dependencies</span>
            </span>
            <h2
              contentEditable={isEditMode}
              onBlur={(e) => handleInfoUpdate('skillsTitle', e.currentTarget.innerText)}
              suppressContentEditableWarning
              className="text-3xl font-bold mb-2 outline-none flex items-center"
            >
              <span>{info.skillsTitle || 'Technical Skills'}</span>
              <span className="text-syntax-purple opacity-60 ml-1 font-mono">{info.codeSuffix || ' />'}</span>
            </h2>
            <p
              contentEditable={isEditMode}
              onBlur={(e) => handleInfoUpdate('skillsSubtitle', e.currentTarget.innerText)}
              suppressContentEditableWarning
              className="text-text-muted outline-none"
            >
              {info.skillsSubtitle || 'My toolbox for building modern web applications.'}
            </p>
            {isEditMode && (
              <button
                onClick={async () => {
                  const token = localStorage.getItem('admin_token');
                  const res = await axios.post('/api/skills', { name: 'New Skill', category: 'Frontend', level: 3 }, {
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
          <div className="flex flex-wrap gap-2">
            {categories.map((cat, idx) => (
              <span
                key={cat}
                className={`px-3 py-1 text-[11px] font-mono uppercase tracking-wider border border-theme-border bg-secondary/60 ${
                  syntaxPalette[idx % syntaxPalette.length]
                }`}
              >
                {cat}
              </span>
            ))}
          </div>
        </div>

        {/* Minimal Multi-Color ASCII Dependency Matrix */}
        <div className="border border-theme-border bg-secondary/60 p-6 font-mono text-xs sm:text-sm space-y-3">
          <div className="border-b border-theme-border pb-2 mb-3 flex items-center justify-between">
            <span>
              <span className="text-syntax-cyan">[INSTALLED PACKAGES</span>
              <span className="text-text-muted"> — </span>
              <span className="text-syntax-amber">{skills.length} MODULES</span>
              <span className="text-syntax-cyan">]</span>
            </span>
            <span className="text-[11px] text-syntax-purple hidden sm:inline">tree: clean</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-3">
            {skills.map((skill, index) => {
              const level = Math.max(1, Math.min(5, skill.level || 3));
              const barColor = index % 2 === 0 ? 'text-accent' : 'text-syntax-cyan';
              return (
                <div key={skill._id || skill.name || index} className="flex items-center justify-between gap-2 py-1 border-b border-theme-border/40 relative">
                  {savingId === skill._id && (
                    <Loader2 className="animate-spin text-accent shrink-0" size={12} />
                  )}
                  <div className="min-w-0 flex items-center gap-1.5">
                    <span
                      contentEditable={isEditMode}
                      onBlur={(e) => handleUpdate(skill, 'name', e.currentTarget.innerText)}
                      suppressContentEditableWarning
                      className="text-text-main font-semibold outline-none truncate"
                    >
                      {skill.name}
                    </span>
                    <span className={`${getCategoryColor(skill.category)} opacity-80 text-[10px] shrink-0`}>
                      ({skill.category})
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="whitespace-nowrap inline-flex items-center">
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
                        onClick={async () => {
                          if (!confirm('Delete this skill?')) return;
                          const token = localStorage.getItem('admin_token');
                          await axios.delete(`/api/skills/${skill._id}`, { headers: { Authorization: `Bearer ${token}` } });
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
      </div>
    </section>
  );
}
