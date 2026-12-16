import { motion } from 'motion/react';
import { FileDown, Github, Linkedin, Menu, X } from 'lucide-react';
import { useState, useEffect, type MouseEvent } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { PERSONAL_INFO as FALLBACK_INFO, RESUME_URL } from '../constants';
import { useEdit } from '../context/EditContext';

export default function Navbar() {
  const { isEditMode } = useEdit();
  const [isOpen, setIsOpen] = useState(false);
  const [info, setInfo] = useState(FALLBACK_INFO);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('/api/personal-info')
      .then(res => {
        if (res.data && typeof res.data === 'object' && 'name' in res.data) setInfo(res.data);
      })
      .catch(() => {});
  }, []);

  const navLinks = [
    { name: info.navProjects || 'Projects', targetId: 'projects', field: 'navProjects' },
    { name: info.navSkills || 'Skills', targetId: 'skills', field: 'navSkills' },
    { name: info.navExperience || 'Credentials', targetId: 'experience', field: 'navExperience' },
    { name: 'Contact', targetId: 'contact', field: 'navContact' },
  ];

  const handleUpdate = (field: string, value: string) => {
    if (field === 'navContact') return;
    const updated = { ...info, [field]: value };
    setInfo(updated);
    const token = localStorage.getItem('admin_token');
    axios.put('/api/personal-info', updated, {
      headers: { Authorization: `Bearer ${token}` }
    });
  };

  const handleSectionClick = (e: MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    if (isEditMode) return;
    setIsOpen(false);
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: targetId } });
    } else {
      document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBrandClick = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (isEditMode) return;
    setIsOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const brandSlug = (info.name?.split(' ')[0] || 'rajeswari').toLowerCase();
  const resumeHref = info.resumeUrl || RESUME_URL;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-bg-dark/90 backdrop-blur-md border-b border-theme-border transition-colors duration-300">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-8 h-16 sm:h-20">
          {/* Left: Brand wordmark */}
          <motion.a
            href="#/"
            onClick={handleBrandClick}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex-shrink-0 font-mono font-bold text-base sm:text-lg tracking-tight text-text-main whitespace-nowrap"
          >
            <span
              contentEditable={isEditMode}
              onBlur={(e) => handleUpdate('name', e.currentTarget.innerText)}
              suppressContentEditableWarning
              onClick={(e) => isEditMode && e.preventDefault()}
              className="outline-none"
            >
              {brandSlug}
            </span>
            <span className="text-accent">.dev</span>
          </motion.a>

          {/* Center: Single-line Navigation */}
          <div className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.field}
                href={`#/${link.targetId}`}
                onClick={(e) => handleSectionClick(e, link.targetId)}
                className="text-sm font-medium text-text-muted hover:text-accent transition-colors whitespace-nowrap shrink-0"
              >
                <span
                  contentEditable={isEditMode && link.field !== 'navContact'}
                  onBlur={(e) => handleUpdate(link.field, e.currentTarget.innerText)}
                  suppressContentEditableWarning
                  onClick={(e) => isEditMode && e.preventDefault()}
                  className="outline-none"
                >
                  {link.name}
                </span>
              </a>
            ))}
          </div>

          {/* Right: Socials + Primary Resume CTA */}
          <div className="hidden md:flex items-center gap-4 shrink-0">
            <a
              href={info.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="text-text-muted hover:text-syntax-cyan transition-colors p-1.5"
            >
              <Github size={18} />
            </a>
            <a
              href={info.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="text-text-muted hover:text-syntax-purple transition-colors p-1.5"
            >
              <Linkedin size={18} />
            </a>
            <a
              href={resumeHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2 bg-accent text-[#0C0B0A] font-mono font-semibold text-xs uppercase tracking-wider hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
            >
              <FileDown size={14} />
              <span>Resume PDF</span>
            </a>
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden">
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle navigation menu"
              className="text-text-muted hover:text-text-main focus:outline-none p-1"
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden glass border-b border-theme-border"
        >
          <div className="px-4 pt-3 pb-4 space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.field}
                href={`#/${link.targetId}`}
                onClick={(e) => handleSectionClick(e, link.targetId)}
                className="block px-3 py-2 text-sm font-medium text-text-muted hover:text-accent"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-2 border-t border-theme-border flex items-center justify-between px-3">
              <div className="flex items-center gap-4">
                <a href={info.github} target="_blank" rel="noreferrer" className="text-text-muted hover:text-syntax-cyan">
                  <Github size={18} />
                </a>
                <a href={info.linkedin} target="_blank" rel="noreferrer" className="text-text-muted hover:text-syntax-purple">
                  <Linkedin size={18} />
                </a>
              </div>
              <a
                href={resumeHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-accent text-[#0C0B0A] font-mono font-semibold text-xs uppercase tracking-wider"
              >
                <FileDown size={13} />
                <span>Resume PDF</span>
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </nav>
  );
}
