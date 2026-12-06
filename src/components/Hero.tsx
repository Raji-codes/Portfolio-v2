import { useState, useEffect } from 'react';
import { ArrowRight, Loader2, Copy, Check } from 'lucide-react';
import axios from 'axios';
import { useEdit } from '../context/EditContext';
import { PERSONAL_INFO as FALLBACK_INFO } from '../constants';

export default function Hero() {
  const { isEditMode } = useEdit();
  const [info, setInfo] = useState(FALLBACK_INFO);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    axios.get('/api/personal-info')
      .then(res => {
        if (res.data) setInfo(res.data);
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

  return (
    <section className="relative min-h-[88vh] flex items-center pt-28 pb-14">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="border border-theme-border bg-secondary/75 backdrop-blur-sm shadow-2xl">
          {/* Minimal Terminal Header */}
          <div className="px-4 py-2.5 border-b border-theme-border flex items-center justify-between bg-bg-dark/60 font-mono text-xs">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-teal-400/80" />
              </div>
              <span className="text-text-muted">
                zsh — <span className="text-syntax-cyan">~/portfolio</span>
              </span>
            </div>
            <span className="text-syntax-amber text-[11px]">node v22 • ready</span>
          </div>

          <div className="p-6 sm:p-10 font-mono space-y-6">
            <div className="text-xs sm:text-sm flex items-center gap-2">
              <span className="text-accent">$</span>
              <span className="text-syntax-cyan">whoami</span>
              <span className="text-syntax-amber">--role</span>
            </div>

            <h1 className="hero-headline text-3xl sm:text-5xl md:text-[var(--hero-font-size)] font-bold text-text-main leading-tight">
              <span className="text-accent">&gt; </span>
              <span
                contentEditable={isEditMode}
                onBlur={(e) => handleUpdate('name', e.currentTarget.innerText)}
                suppressContentEditableWarning
                className="outline-none"
              >
                {info.name}
              </span>
              <span className="block text-lg sm:text-2xl font-normal mt-3 text-text-muted">
                <span className="text-syntax-purple">//</span> {info.role} —{' '}
                <span
                  contentEditable={isEditMode}
                  onBlur={(e) => handleUpdate('heroDesignText', e.currentTarget.innerText)}
                  suppressContentEditableWarning
                  className="text-syntax-cyan outline-none"
                >
                  {info.heroDesignText || 'design'}
                </span>{' '}
                &amp;{' '}
                <span
                  contentEditable={isEditMode}
                  onBlur={(e) => handleUpdate('heroDevelopText', e.currentTarget.innerText)}
                  suppressContentEditableWarning
                  className="text-syntax-amber outline-none"
                >
                  {info.heroDevelopText || 'develop'}
                </span>
              </span>
            </h1>

            <div className="border-l border-syntax-purple/50 pl-4 py-1 text-sm sm:text-base text-text-muted max-w-2xl leading-relaxed">
              <div
                contentEditable={isEditMode}
                onBlur={(e) => handleUpdate('bio', e.currentTarget.innerHTML)}
                dangerouslySetInnerHTML={{ __html: info.bio }}
                suppressContentEditableWarning
                className="outline-none"
              />
            </div>

            <div className="text-xs flex items-center gap-2.5 text-text-muted">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span
                contentEditable={isEditMode}
                onBlur={(e) => handleUpdate('availability', e.currentTarget.innerText)}
                suppressContentEditableWarning
                className="text-accent outline-none"
              >
                {info.availability || 'Available for internships & full-time roles'}
              </span>
              {saving && <Loader2 size={12} className="animate-spin text-syntax-cyan" />}
            </div>

            <div className="pt-3 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="px-5 py-2.5 bg-accent text-[#0C0B0A] font-bold text-xs uppercase tracking-wider hover:opacity-90 transition-opacity inline-flex items-center gap-2"
              >
                <span>$ ./view_projects</span>
                <ArrowRight size={14} />
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="px-5 py-2.5 border border-theme-border bg-bg-dark/60 text-text-main hover:border-syntax-cyan text-xs transition-colors inline-flex items-center gap-2 cursor-pointer"
              >
                {copied ? <Check size={13} className="text-accent" /> : <Copy size={13} className="text-syntax-cyan" />}
                <span>{copied ? 'copied_email()' : `$ ping ${info.email}`}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
