import { Github, Linkedin, Mail, Twitter } from 'lucide-react';
import { useState, useEffect } from 'react';
import axios from 'axios';
import { PERSONAL_INFO as FALLBACK_INFO } from '../constants';
import { useEdit } from '../context/EditContext';

export default function Footer() {
  const { isEditMode } = useEdit();
  const [info, setInfo] = useState(FALLBACK_INFO);

  useEffect(() => {
    axios.get('/api/personal-info')
      .then(res => {
        if (res.data) setInfo(res.data);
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

  const logoName = info.name.split(' ')[0].toUpperCase() || 'DEV';

  return (
    <footer id="contact" className="py-16 border-t border-theme-border bg-secondary/35">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div>
            <div className="font-mono font-bold text-xl tracking-tighter mb-3 text-accent flex items-center">
              <span className="text-syntax-purple opacity-70">{info.codePrefix || '< '}</span>
              <span
                contentEditable={isEditMode}
                onBlur={(e) => handleUpdate('name', e.currentTarget.innerText)}
                suppressContentEditableWarning
                className="outline-none"
              >
                {logoName}
              </span>
              <span className="text-syntax-purple opacity-70">{info.codeSuffix || ' />'}</span>
            </div>
            <p className="text-text-muted text-sm max-w-sm">
              <span
                contentEditable={isEditMode}
                onBlur={(e) => handleUpdate('footerDescription', e.currentTarget.innerText)}
                suppressContentEditableWarning
                className="outline-none"
              >
                {info.footerDescription || 'Designed and built with passion. Always open to new opportunities and collaborations.'}
              </span>
            </p>
          </div>

          <div className="flex flex-col items-start md:items-end gap-4">
            <div className="flex gap-5">
              <a href={info.github} target="_blank" rel="noreferrer" className="text-text-muted hover:text-syntax-cyan transition-colors">
                <Github size={20} />
              </a>
              <a href={info.linkedin} target="_blank" rel="noreferrer" className="text-text-muted hover:text-syntax-purple transition-colors">
                <Linkedin size={20} />
              </a>
              {info.twitter && (
                <a href={info.twitter} target="_blank" rel="noreferrer" className="text-text-muted hover:text-syntax-amber transition-colors">
                  <Twitter size={20} />
                </a>
              )}
              <a href={`mailto:${info.email}`} className="text-text-muted hover:text-accent transition-colors">
                <Mail size={20} />
              </a>
            </div>
            <p className="text-text-muted opacity-75 text-xs font-mono">
              © {new Date().getFullYear()} {logoName}.DEV <span className="text-syntax-amber">//</span>{' '}
              <span className="text-accent">BUILD: PASSING</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
