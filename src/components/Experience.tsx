import { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'motion/react';
import { Award, GitCommitHorizontal, GraduationCap, Plus, Trash2 } from 'lucide-react';
import {
  ACCOMPLISHMENTS as FALLBACK_ACCOMPLISHMENTS,
  EDUCATION as FALLBACK_EDUCATION,
  PERSONAL_INFO as FALLBACK_INFO,
} from '../constants';
import { useEdit } from '../context/EditContext';

export default function Experience() {
  const { isEditMode } = useEdit();
  const [info, setInfo] = useState(FALLBACK_INFO);
  const [experiences, setExperiences] = useState<any[]>([]);
  const [education, setEducation] = useState<any[]>(FALLBACK_EDUCATION);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      axios.get('/api/personal-info'),
      axios.get('/api/experiences'),
      axios.get('/api/education')
    ]).then(([infoRes, expRes, eduRes]) => {
      if (infoRes.data && typeof infoRes.data === 'object' && 'name' in infoRes.data) {
        setInfo(infoRes.data);
      }
      if (Array.isArray(expRes.data)) setExperiences(expRes.data);
      if (Array.isArray(eduRes.data) && eduRes.data.length > 0) {
        setEducation(eduRes.data);
      }
      setLoading(false);
    }).catch(() => {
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

  const handleExperienceUpdate = (exp: any, field: string, value: any) => {
    const updatedExp = { ...exp, [field]: value };
    setExperiences(experiences.map(e => (e._id === exp._id) ? updatedExp : e));
    if (!exp._id) return;
    const token = localStorage.getItem('admin_token');
    axios.put(`/api/experiences/${exp._id}`, updatedExp, {
      headers: { Authorization: `Bearer ${token}` }
    });
  };

  const handleEducationUpdate = (edu: any, field: string, value: any) => {
    const updatedEdu = { ...edu, [field]: value };
    setEducation(education.map(e => ((edu._id && e._id === edu._id) || (!edu._id && e.school === edu.school)) ? updatedEdu : e));
    if (!edu._id) return;
    const token = localStorage.getItem('admin_token');
    axios.put(`/api/education/${edu._id}`, updatedEdu, {
      headers: { Authorization: `Bearer ${token}` }
    });
  };

  if (loading) return null;
  const hasExperience = experiences.length > 0;

  return (
    <section id="experience" className="py-20 scroll-mt-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Optional Experience Section (shown when experience items exist or in edit mode) */}
        {(hasExperience || isEditMode) && (
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-syntax-cyan block mb-2">
              Career History
            </span>
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2 bg-secondary/60 border border-theme-border text-syntax-cyan">
                <GitCommitHorizontal size={20} />
              </div>
              <h2
                contentEditable={isEditMode}
                onBlur={(e) => handleInfoUpdate('experienceTitle', e.currentTarget.innerText)}
                suppressContentEditableWarning
                className="text-2xl font-bold outline-none"
              >
                {info.experienceTitle || 'Experience'}
              </h2>
              {isEditMode && (
                <button
                  type="button"
                  onClick={async () => {
                    const token = localStorage.getItem('admin_token');
                    const res = await axios.post('/api/experiences', {
                      role: 'Cloud & DevOps Intern',
                      company: 'Organization',
                      period: '2026',
                      description: ['Key responsibility or architecture delivered']
                    }, { headers: { Authorization: `Bearer ${token}` } });
                    setExperiences([...experiences, res.data]);
                  }}
                  className="p-2 bg-accent/20 text-accent border border-accent/30 hover:bg-accent/30"
                >
                  <Plus size={16} />
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {experiences.map((exp, index) => (
                <motion.div
                  key={exp._id || exp.company || index}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: index * 0.08 }}
                  className="p-6 border border-theme-border bg-secondary/60"
                >
                  <div className="mb-1 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <h3
                      contentEditable={isEditMode}
                      onBlur={(e) => handleExperienceUpdate(exp, 'role', e.currentTarget.innerText)}
                      suppressContentEditableWarning
                      className="font-bold text-text-main outline-none"
                    >
                      {exp.role}
                    </h3>
                    <div className="flex items-center gap-3">
                      <span
                        contentEditable={isEditMode}
                        onBlur={(e) => handleExperienceUpdate(exp, 'period', e.currentTarget.innerText)}
                        suppressContentEditableWarning
                        className="text-xs font-mono tabular-nums text-accent outline-none"
                      >
                        {exp.period}
                      </span>
                      {isEditMode && exp._id && (
                        <button
                          type="button"
                          onClick={async () => {
                            if (!confirm('Delete this experience?')) return;
                            const token = localStorage.getItem('admin_token');
                            await axios.delete(`/api/experiences/${exp._id}`, {
                              headers: { Authorization: `Bearer ${token}` }
                            });
                            setExperiences(experiences.filter(e => e._id !== exp._id));
                          }}
                          className="p-1 text-red-500/60 hover:text-red-500"
                        >
                          <Trash2 size={12} />
                        </button>
                      )}
                    </div>
                  </div>
                  <p className="text-sm font-mono text-syntax-cyan mb-3">
                    <span
                      contentEditable={isEditMode}
                      onBlur={(e) => handleExperienceUpdate(exp, 'company', e.currentTarget.innerText)}
                      suppressContentEditableWarning
                      className="outline-none"
                    >
                      {exp.company}
                    </span>
                  </p>
                  <ul className="space-y-2">
                    {exp.description.map((item: string, i: number) => (
                      <li key={i} className="text-sm text-text-muted flex gap-2">
                        <span className="text-accent font-mono">&gt;</span>
                        <span
                          contentEditable={isEditMode}
                          onBlur={(e) => {
                            const newDesc = [...exp.description];
                            newDesc[i] = e.currentTarget.innerText;
                            handleExperienceUpdate(exp, 'description', newDesc);
                          }}
                          suppressContentEditableWarning
                          className="outline-none"
                        >
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Balanced 2-Column Grid: Accomplishments & Education */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Accomplishments */}
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-accent block mb-2">
              03 · Leadership &amp; Recognition
            </span>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-secondary/60 border border-theme-border text-accent">
                <Award size={20} />
              </div>
              <h2 className="text-2xl font-bold">Accomplishments</h2>
            </div>

            <div className="space-y-4">
              {FALLBACK_ACCOMPLISHMENTS.map((item, index) => (
                <motion.div
                  key={`${item.year}-${index}`}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: index * 0.06 }}
                  className="p-5 border border-theme-border bg-secondary/60 hover:border-accent/40 transition-colors"
                >
                  <div className="flex items-center justify-between gap-2 mb-2 font-mono text-xs tabular-nums">
                    <span className="text-syntax-cyan uppercase tracking-wider">
                      {item.category}
                    </span>
                    <span className="text-accent font-semibold">
                      {item.year}
                    </span>
                  </div>
                  <h3 className="text-sm sm:text-base font-semibold text-text-main leading-snug mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-xs font-mono text-text-muted">
                    {item.organization}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-syntax-purple block mb-2">
              04 · Academic Background
            </span>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-secondary/60 border border-theme-border text-syntax-purple">
                <GraduationCap size={20} />
              </div>
              <h2
                contentEditable={isEditMode}
                onBlur={(e) => handleInfoUpdate('educationTitle', e.currentTarget.innerText)}
                suppressContentEditableWarning
                className="text-2xl font-bold outline-none"
              >
                {info.educationTitle || 'Education'}
              </h2>
              {isEditMode && (
                <button
                  type="button"
                  onClick={async () => {
                    const token = localStorage.getItem('admin_token');
                    const res = await axios.post('/api/education', {
                      school: 'University Name',
                      degree: 'Degree Name',
                      period: '2024 – 2026',
                      details: 'Coursework & Focus'
                    }, { headers: { Authorization: `Bearer ${token}` } });
                    setEducation([...education, res.data]);
                  }}
                  className="p-2 bg-accent/20 text-accent border border-accent/30 hover:bg-accent/30"
                >
                  <Plus size={16} />
                </button>
              )}
            </div>

            <div className="space-y-4">
              {education.map((edu, index) => (
                <motion.div
                  key={edu._id || edu.school || index}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: index * 0.06 }}
                  className="p-6 border border-theme-border bg-secondary/60 hover:border-syntax-purple/40 transition-colors"
                >
                  <div className="mb-2 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <h3
                      contentEditable={isEditMode}
                      onBlur={(e) => handleEducationUpdate(edu, 'school', e.currentTarget.innerText)}
                      suppressContentEditableWarning
                      className="font-bold text-text-main outline-none"
                    >
                      {edu.school}
                    </h3>
                    <div className="flex items-center gap-3">
                      <span
                        contentEditable={isEditMode}
                        onBlur={(e) => handleEducationUpdate(edu, 'period', e.currentTarget.innerText)}
                        suppressContentEditableWarning
                        className="text-xs font-mono tabular-nums text-accent font-semibold outline-none"
                      >
                        {edu.period}
                      </span>
                      {isEditMode && edu._id && (
                        <button
                          type="button"
                          onClick={async () => {
                            if (!confirm('Delete this education?')) return;
                            const token = localStorage.getItem('admin_token');
                            await axios.delete(`/api/education/${edu._id}`, {
                              headers: { Authorization: `Bearer ${token}` }
                            });
                            setEducation(education.filter(e => e._id !== edu._id));
                          }}
                          className="p-1 text-red-500/60 hover:text-red-500"
                        >
                          <Trash2 size={12} />
                        </button>
                      )}
                    </div>
                  </div>
                  <p
                    contentEditable={isEditMode}
                    onBlur={(e) => handleEducationUpdate(edu, 'degree', e.currentTarget.innerText)}
                    suppressContentEditableWarning
                    className="text-sm font-medium text-syntax-cyan mb-2 outline-none"
                  >
                    {edu.degree}
                  </p>
                  {edu.details && (
                    <p
                      contentEditable={isEditMode}
                      onBlur={(e) => handleEducationUpdate(edu, 'details', e.currentTarget.innerText)}
                      suppressContentEditableWarning
                      className="text-xs sm:text-sm text-text-muted leading-relaxed outline-none"
                    >
                      {edu.details}
                    </p>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
