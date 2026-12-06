import { motion } from 'motion/react';
import { Github, Linkedin, Mail, Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import axios from 'axios';
import { PERSONAL_INFO as FALLBACK_INFO } from '../constants';
import { useEdit } from '../context/EditContext';

export default function Navbar() {
  const { isEditMode } = useEdit();
  const [isOpen, setIsOpen] = useState(false);
  const [info, setInfo] = useState(FALLBACK_INFO);

  useEffect(() => {
    axios.get('/api/personal-info')
      .then(res => {
        if (res.data) setInfo(res.data);
      })
      .catch(() => {});
  }, []);

  const navLinks = [
    { name: info.navProjects || 'Projects', href: '#projects', field: 'navProjects', idx: '01' },
    { name: info.navSkills || 'Skills', href: '#skills', field: 'navSkills', idx: '02' },
    { name: info.navExperience || 'Experience', href: '#experience', field: 'navExperience', idx: '03' },
  ];

  const handleUpdate = (field: string, value: string) => {
    const updated = { ...info, [field]: value };
    setInfo(updated);
    const token = localStorage.getItem('admin_token');
    axios.put('/api/personal-info', updated, {
      headers: { Authorization: `Bearer ${token}` }
    });
  };

  const logoName = info.name.split(' ')[0].toLowerCase() || 'dev';

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-bg-dark/85 backdrop-blur-md border-b border-theme-border transition-colors duration-300">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex-shrink-0 font-mono font-bold text-base sm:text-lg tracking-tight text-text-main flex items-center gap-2"
          >
            <span className="text-text-muted">[</span>
            <span
              contentEditable={isEditMode}
              onBlur={(e) => handleUpdate('name', e.currentTarget.innerText)}
              suppressContentEditableWarning
              className="text-syntax-cyan outline-none"
            >
              {logoName}
            </span>
            <span className="text-text-muted">@</span>
            <span className="text-accent">dev</span>
            <span className="text-text-muted">]</span>
            <span className="w-1.5 h-4 bg-accent/80 animate-pulse ml-1" />
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-2">
              {navLinks.map((link) => (
                <a
                  key={link.field}
                  href={link.href}
                  className="px-3 py-1.5 text-xs sm:text-sm font-mono transition-all flex items-center gap-1.5 text-text-muted hover:text-accent hover:bg-accent/10"
                >
                  <span
                    className={
                      link.idx === '01'
                        ? 'text-syntax-cyan'
                        : link.idx === '02'
                        ? 'text-syntax-purple'
                        : 'text-syntax-amber'
                    }
                  >
                    {link.idx}:
                  </span>
                  <span
                    contentEditable={isEditMode}
                    onBlur={(e) => handleUpdate(link.field, e.currentTarget.innerText)}
                    suppressContentEditableWarning
                    onClick={(e) => isEditMode && e.preventDefault()}
                    className="outline-none lowercase"
                  >
                    {link.name}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Right Status + Socials */}
          <div className="hidden md:flex items-center space-x-4">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-secondary border border-theme-border text-[10px] font-mono text-accent">
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
              ONLINE
            </span>
            <a href={info.github} target="_blank" rel="noreferrer" className="text-text-muted hover:text-syntax-cyan transition-colors">
              <Github size={18} />
            </a>
            <a href={info.linkedin} target="_blank" rel="noreferrer" className="text-text-muted hover:text-syntax-purple transition-colors">
              <Linkedin size={18} />
            </a>
            <a href={`mailto:${info.email}`} className="text-text-muted hover:text-accent transition-colors">
              <Mail size={18} />
            </a>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-text-muted hover:text-text-main focus:outline-none"
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden glass border-b border-theme-border"
        >
          <div className="px-4 pt-2 pb-4 space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 font-mono text-text-muted hover:text-accent text-sm"
              >
                {link.idx}: {link.name.toLowerCase()}
              </a>
            ))}
          </div>
        </motion.div>
      )}
    </nav>
  );
}
