import { useState, useEffect } from 'react';
import { ArrowRight, Check, Copy, FileDown, Loader2 } from 'lucide-react';
import axios from 'axios';
import { useEdit } from '../context/EditContext';
import { PERSONAL_INFO as FALLBACK_INFO, RESUME_URL } from '../constants';

export default function Hero() {
  const { isEditMode } = useEdit();
  const [info, setInfo] = useState(FALLBACK_INFO);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    axios.get('/api/personal-info')
      .then(res => {
        if (res.data && typeof res.data === 'object' && 'name' in res.data) setInfo(res.data);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, []);

  const handleUpdate = (field: string, value: string) => {
    const updated = { ...info, [field]: value };
    setInfo(updated);

    setSaving(true);
    const token = localStorage.getItem('admin_token');
    axios.put('/api/personal-info', updated, {
      headers: { Authorization: `Bearer ${token}` }
    })
    .finally(() => setSaving(false));
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(info.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  if (loading) return null;

  const resumeHref = info.resumeUrl || RESUME_URL;
  const locationText = info.location || 'Chennai, TN';
  const availabilityText = info.availability || 'Open to Cloud, DevOps & Full-Stack Internships';

  return (
    <section className="relative min-h-[82vh] flex items-center pt-28 pb-14">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="border border-theme-border bg-secondary/75 p-6 sm:p-10 space-y-8">
          {/* Top metadata line: location & availability without pills or pulsing indicators */}
          <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs text-text-muted">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <span
                contentEditable={isEditMode}
                onBlur={(e) => handleUpdate('location', e.currentTarget.innerText)}
                suppressContentEditableWarning
                className="text-text-main outline-none"
              >
                {locationText}
              </span>
              <span aria-hidden="true">·</span>
              <span
                contentEditable={isEditMode}
                onBlur={(e) => handleUpdate('availability', e.currentTarget.innerText)}
                suppressContentEditableWarning
                className="text-accent outline-none"
              >
                {availabilityText}
              </span>
            </div>
            {saving && <Loader2 size={14} className="animate-spin text-syntax-cyan" />}
          </div>

          {/* Primary Name & Role Display */}
          <div className="space-y-3">
            <h1 className="text-[clamp(2.25rem,4.5vw,3.35rem)] font-bold text-text-main leading-[1.08] tracking-tight">
              <span
                contentEditable={isEditMode}
                onBlur={(e) => handleUpdate('name', e.currentTarget.innerText)}
                suppressContentEditableWarning
                className="outline-none"
              >
                {info.name}
              </span>
            </h1>
            <p
              contentEditable={isEditMode}
              onBlur={(e) => handleUpdate('role', e.currentTarget.innerText)}
              suppressContentEditableWarning
              className="font-mono text-sm sm:text-base text-syntax-cyan outline-none"
            >
              {info.role}
            </p>
          </div>

          {/* Recruiter-ready Professional Summary */}
          <div
            contentEditable={isEditMode}
            onBlur={(e) => handleUpdate('bio', e.currentTarget.innerText)}
            suppressContentEditableWarning
            className="text-base sm:text-[17px] text-text-muted max-w-2xl leading-relaxed outline-none"
          >
            {info.bio}
          </div>

          {/* Primary & Secondary Actions */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-5 py-2.5 bg-accent text-[#0C0B0A] font-semibold text-sm hover:opacity-90 transition-opacity inline-flex items-center gap-2 cursor-pointer"
            >
              <span>{info.heroViewProjectsText || 'View Projects'}</span>
              <ArrowRight size={15} />
            </button>
            <a
              href={resumeHref}
              download="Rajeswari_C_Resume.pdf"
              className="px-5 py-2.5 border border-theme-border bg-bg-dark/60 text-text-main hover:border-accent text-sm font-medium transition-colors inline-flex items-center gap-2"
            >
              <FileDown size={15} className="text-accent" />
              <span>Download Resume</span>
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="px-4 py-2.5 border border-theme-border/80 bg-transparent text-text-muted hover:text-text-main hover:border-syntax-cyan font-mono text-xs transition-colors inline-flex items-center gap-2 cursor-pointer"
            >
              {copied ? <Check size={14} className="text-accent" /> : <Copy size={14} className="text-syntax-cyan" />}
              <span>{copied ? 'Email copied' : info.email}</span>
            </button>
          </div>

          {/* Engineering Focus Summary Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-theme-border pt-6">
            <div>
              <div className="font-mono text-xs uppercase tracking-wider text-accent mb-1.5">
                Cloud &amp; IaC
              </div>
              <p className="text-sm text-text-muted leading-snug">
                AWS (S3, Lambda, SQS, Textract, IAM) · Terraform
              </p>
            </div>
            <div>
              <div className="font-mono text-xs uppercase tracking-wider text-syntax-cyan mb-1.5">
                Containers &amp; CI/CD
              </div>
              <p className="text-sm text-text-muted leading-snug">
                Docker · GitHub Actions · Linux CLI
              </p>
            </div>
            <div>
              <div className="font-mono text-xs uppercase tracking-wider text-syntax-purple mb-1.5">
                Full-Stack &amp; AI
              </div>
              <p className="text-sm text-text-muted leading-snug">
                React · TypeScript · Node.js · Python · Gemini API
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
