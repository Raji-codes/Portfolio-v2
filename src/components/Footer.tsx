import { FileDown, Github, Linkedin, Mail, Twitter } from 'lucide-react';
import { useState, useEffect } from 'react';
import axios from 'axios';
import { PERSONAL_INFO as FALLBACK_INFO, RESUME_URL } from '../constants';
import { useEdit } from '../context/EditContext';

export default function Footer() {
  const { isEditMode } = useEdit();
  const [info, setInfo] = useState(FALLBACK_INFO);

  useEffect(() => {
    axios.get('/api/personal-info')
      .then(res => {
        if (res.data && typeof res.data === 'object' && 'name' in res.data) setInfo(res.data);
      })
      .catch(() => {});
  }, []);

  const handleUpdate = (field: string, value: string) => {
    const updated = { ...info, [field]: value };
    setInfo(updated);
    const token = localStorage.getItem('admin_token');
    axios.put('/api/personal-info', updated, {
      headers: { Authorization: `Bearer ${token}` }
    });
  };

  const resumeHref = info.resumeUrl || RESUME_URL;
  const locationText = info.location || 'Chennai, TN';
  const phoneText = info.phone || '+91 8248595728';

  return (
    <footer id="contact" className="py-16 border-t border-theme-border bg-secondary/35 scroll-mt-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div className="space-y-2.5">
            <div className="font-bold text-xl tracking-tight text-text-main">
              <span
                contentEditable={isEditMode}
                onBlur={(e) => handleUpdate('name', e.currentTarget.innerText)}
                suppressContentEditableWarning
                className="outline-none"
              >
                {info.name}
              </span>
            </div>
            <p className="font-mono text-xs text-text-muted flex flex-wrap items-center gap-x-2 gap-y-1">
              <span>{locationText}</span>
              <span aria-hidden="true">·</span>
              <a href={`mailto:${info.email}`} className="hover:text-accent transition-colors">
                {info.email}
              </a>
              <span aria-hidden="true">·</span>
              <span>{phoneText}</span>
            </p>
            <p className="text-text-muted text-sm max-w-md pt-1">
              <span
                contentEditable={isEditMode}
                onBlur={(e) => handleUpdate('footerDescription', e.currentTarget.innerText)}
                suppressContentEditableWarning
                className="outline-none"
              >
                {info.footerDescription || 'MCA student in Chennai focused on cloud infrastructure, containers, CI/CD automation, and full-stack engineering.'}
              </span>
            </p>
          </div>

          <div className="flex flex-col items-start md:items-end gap-4">
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={info.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="text-text-muted hover:text-syntax-cyan transition-colors inline-flex items-center gap-1.5 font-mono text-xs"
              >
                <Github size={16} />
                <span>GitHub</span>
              </a>
              <a
                href={info.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="text-text-muted hover:text-syntax-purple transition-colors inline-flex items-center gap-1.5 font-mono text-xs"
              >
                <Linkedin size={16} />
                <span>LinkedIn</span>
              </a>
              {info.twitter && (
                <a
                  href={info.twitter}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Twitter"
                  className="text-text-muted hover:text-syntax-amber transition-colors"
                >
                  <Twitter size={16} />
                </a>
              )}
              <a
                href={`mailto:${info.email}`}
                aria-label="Email"
                className="text-text-muted hover:text-accent transition-colors inline-flex items-center gap-1.5 font-mono text-xs"
              >
                <Mail size={16} />
                <span>Email</span>
              </a>
              <a
                href={resumeHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-theme-border text-text-main hover:border-accent hover:text-accent font-mono text-xs transition-colors"
              >
                <FileDown size={14} />
                <span>Resume PDF</span>
              </a>
            </div>
            <p className="text-text-muted/80 text-xs font-mono">
              © {new Date().getFullYear()} {info.name}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
