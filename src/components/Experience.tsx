import { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'motion/react';
import { PERSONAL_INFO as FALLBACK_INFO } from '../constants';
import { GitCommitHorizontal, GraduationCap, Plus, Trash2 } from 'lucide-react';
import { useEdit } from '../context/EditContext';

export default function Experience() {
  const { isEditMode } = useEdit();
  const [info, setInfo] = useState(FALLBACK_INFO);
  const [experiences, setExperiences] = useState<any[]>([]);
  const [education, setEducation] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      axios.get('/api/personal-info'),
      axios.get('/api/experiences'),
      axios.get('/api/education')
    ]).then(([infoRes, expRes, eduRes]) => {
      if (infoRes.data) setInfo(infoRes.data);
      if (Array.isArray(expRes.data)) setExperiences(expRes.data);
      if (Array.isArray(eduRes.data)) setEducation(eduRes.data);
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
    setEducation(education.map(e => (e._id === edu._id) ? updatedEdu : e));
    if (!edu._id) return;
    const token = localStorage.getItem('admin_token');
    axios.put(`/api/education/${edu._id}`, updatedEdu, {
      headers: { Authorization: `Bearer ${token}` }
    });
  };

  if (loading) return null;
  const hasExperience = experiences.length > 0;

  return (
    <section id="experience" className="py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`grid grid-cols-1 ${hasExperience ? 'lg:grid-cols-2' : 'max-w-3xl mx-auto'} gap-14`}>
          {/* Work Experience */}
          {hasExperience && (
            <div>
              <span className="text-xs font-mono uppercase tracking-widest block mb-2">
                <span className="text-accent">$</span>{' '}
                <span className="text-syntax-cyan">git log</span>{' '}
                <span className="text-syntax-amber">--career</span>
              </span>
              <div className="flex items-center gap-3 mb-8">
                <div className="p-2 bg-secondary/60 border border-theme-border text-syntax-cyan">
                  <GitCommitHorizontal size={20} />
                </div>
                <h2
                  contentEditable={isEditMode}
                  onBlur={(e) => handleInfoUpdate('experienceTitle', e.currentTarget.innerText)}
                  suppressContentEditableWarning
                  className="text-2xl font-bold outline-none flex items-center"
                >
                  <span>{info.experienceTitle || 'Experience'}</span>
                  <span className="text-syntax-purple opacity-60 ml-1 font-mono">{info.codeSuffix || ' />'}</span>
                </h2>
                {isEditMode && (
                  <button
                    onClick={async () => {
                      const token = localStorage.getItem('admin_token');
                      const res = await axios.post('/api/experiences', {
                        role: 'New Role',
                        company: 'Company Name',
                        period: '2024 - Present',
                        description: ['Key responsibility or achievement']
                      }, { headers: { Authorization: `Bearer ${token}` } });
                      setExperiences([...experiences, res.data]);
                    }}
                    className="p-2 bg-accent/20 text-accent border border-accent/30 hover:bg-accent/30"
                  >
                    <Plus size={16} />
                  </button>
                )}
              </div>

              <div className="space-y-8">
                {experiences.map((exp, index) => (
                  <motion.div
                    key={exp._id || exp.company}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.08 }}
                    className="relative pl-8 border-l border-theme-border"
                  >
                    <div
                      className={`absolute left-[-5px] top-1 w-2.5 h-2.5 ${
                        index % 2 === 0 ? 'bg-accent' : 'bg-syntax-cyan'
                      }`}
                    />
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
                          className="text-xs font-mono text-syntax-amber outline-none"
                        >
                          {exp.period}
                        </span>
                        {isEditMode && (
                          <button
                            onClick={async () => {
                              if (!confirm('Delete this experience?')) return;
                              const token = localStorage.getItem('admin_token');
                              await axios.delete(`/api/experiences/${exp._id}`, { headers: { Authorization: `Bearer ${token}` } });
                              setExperiences(experiences.filter(e => e._id !== exp._id));
                            }}
                            className="p-1 text-red-500/60 hover:text-red-500"
                          >
                            <Trash2 size={12} />
                          </button>
                        )}
                      </div>
                    </div>
                    <p className="text-sm font-mono text-text-muted mb-3">
                      <span className="text-syntax-cyan mr-1.5">@</span>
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

          {/* Education */}
          <div className={!hasExperience ? 'w-full' : ''}>
            <span className="text-xs font-mono uppercase tracking-widest block mb-2">
              <span className="text-accent">$</span>{' '}
              <span className="text-syntax-purple">tree</span>{' '}
              <span className="text-syntax-amber">./education</span>
            </span>
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2 bg-secondary/60 border border-theme-border text-syntax-purple">
                <GraduationCap size={20} />
              </div>
              <h2
                contentEditable={isEditMode}
                onBlur={(e) => handleInfoUpdate('educationTitle', e.currentTarget.innerText)}
                suppressContentEditableWarning
                className="text-2xl font-bold outline-none flex items-center"
              >
                <span>{info.educationTitle || 'Education'}</span>
                <span className="text-syntax-purple opacity-60 ml-1 font-mono">{info.codeSuffix || ' />'}</span>
              </h2>
              {isEditMode && (
                <button
                  onClick={async () => {
                    const token = localStorage.getItem('admin_token');
                    const res = await axios.post('/api/education', {
                      school: 'University Name',
                      degree: 'Degree Name',
                      period: '2020 - 2024',
                      details: 'Major or GPA'
                    }, { headers: { Authorization: `Bearer ${token}` } });
                    setEducation([...education, res.data]);
                  }}
                  className="p-2 bg-accent/20 text-accent border border-accent/30 hover:bg-accent/30"
                >
                  <Plus size={16} />
                </button>
              )}
            </div>

            <div className="space-y-5">
              {education.map((edu, index) => (
                <motion.div
                  key={edu._id || edu.school}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  className="p-6 border border-theme-border bg-secondary/60 hover:border-syntax-purple/35 transition-colors"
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
                        className="text-xs font-mono text-syntax-amber outline-none"
                      >
                        {edu.period}
                      </span>
                      {isEditMode && (
                        <button
                          onClick={async () => {
                            if (!confirm('Delete this education?')) return;
                            const token = localStorage.getItem('admin_token');
                            await axios.delete(`/api/education/${edu._id}`, { headers: { Authorization: `Bearer ${token}` } });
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
                    className="text-sm font-mono text-syntax-cyan mb-2 outline-none"
                  >
                    {edu.degree}
                  </p>
                  {edu.details && (
                    <p
                      contentEditable={isEditMode}
                      onBlur={(e) => handleEducationUpdate(edu, 'details', e.currentTarget.innerText)}
                      suppressContentEditableWarning
                      className="text-xs text-text-muted italic outline-none"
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
