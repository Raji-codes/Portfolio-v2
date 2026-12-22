import { useState, useEffect, type ReactNode } from 'react';
import { HashRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import { Analytics } from '@vercel/analytics/react';
import { EditProvider, useEdit } from './context/EditContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import ProjectDetail from './components/ProjectDetail';
import Experience from './components/Experience';
import Footer from './components/Footer';
import Login from './components/Login';
import Admin from './components/Admin';
import EditToggle from './components/EditToggle';
import GeometricBackground from './components/GeometricBackground';
import ThemeEditor from './components/ThemeEditor';
import { PersonalInfo } from './types';
import { AMBER_CARBON_THEME } from './templates';
import { applyTheme } from './utils/applyTheme';

function PortfolioShell({ children }: { children: ReactNode }) {
  const { isEditMode, setActiveTheme } = useEdit();
  const [info, setInfo] = useState<PersonalInfo | null>(null);

  useEffect(() => {
    localStorage.removeItem('preview_theme');
    axios.get('/api/personal-info').then(res => {
      if (res.data && typeof res.data === 'object' && 'name' in res.data) {
        setInfo(res.data);
        const savedTheme = res.data.theme;
        const isLegacyTemplate =
          !savedTheme ||
          savedTheme.templateId !== 'terminal' ||
          (savedTheme.accentColor === '#34D399' && savedTheme.backgroundColor === '#090B0E') ||
          (savedTheme.fontFamily === 'mono' && savedTheme.heroFontSize === 3.8);
        const effectiveTheme = isLegacyTemplate ? AMBER_CARBON_THEME : savedTheme;
        setActiveTheme(effectiveTheme);
        applyTheme(effectiveTheme);
      } else {
        setActiveTheme(AMBER_CARBON_THEME);
        applyTheme(AMBER_CARBON_THEME);
      }
    }).catch(() => {
      setActiveTheme(AMBER_CARBON_THEME);
      applyTheme(AMBER_CARBON_THEME);
    });
  }, [setActiveTheme]);

  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
      <EditToggle />
      {isEditMode && info && <ThemeEditor info={info} onUpdate={(updated) => {
        setInfo(updated);
        if (updated.theme) {
          setActiveTheme(updated.theme);
          applyTheme(updated.theme);
        }
      }} />}
    </>
  );
}

function MainLayout() {
  const location = useLocation();

  useEffect(() => {
    const targetId = (location.state as { scrollTo?: string } | null)?.scrollTo;
    if (!targetId) return;

    let attempts = 0;
    const timer = window.setInterval(() => {
      const el = document.getElementById(targetId);
      attempts += 1;
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        window.clearInterval(timer);
      } else if (attempts >= 25) {
        window.clearInterval(timer);
      }
    }, 60);

    return () => window.clearInterval(timer);
  }, [location.state]);

  return (
    <PortfolioShell>
      <Hero />
      <Projects />
      <Skills />
      <Experience />
    </PortfolioShell>
  );
}

function ProjectDetailPage() {
  return (
    <PortfolioShell>
      <ProjectDetail />
    </PortfolioShell>
  );
}

export default function App() {
  const [token, setToken] = useState<string | null>(localStorage.getItem('admin_token'));

  const handleLogin = (newToken: string) => {
    setToken(newToken);
    localStorage.setItem('admin_token', newToken);
    window.dispatchEvent(new Event('storage'));
  };

  const handleLogout = () => {
    setToken(null);
    localStorage.removeItem('admin_token');
    window.dispatchEvent(new Event('storage'));
  };

  return (
    <EditProvider>
      <Router>
        <div className="min-h-screen bg-bg-dark relative overflow-x-hidden">
          {/* Background Layers */}
          <GeometricBackground />
          <div className="bg-noise" />
          <div className="scanlines" />
          <div className="vignette" />
          
          <div className="relative z-10">
            <Routes>
              {/* Public Portfolio */}
              <Route path="/" element={<MainLayout />} />
              <Route path="/projects/:slug" element={<ProjectDetailPage />} />

              {/* Admin Auth */}
              <Route path="/login" element={
                token ? <Navigate to="/admin" /> : <Login onLogin={handleLogin} />
              } />

              {/* Admin Dashboard */}
              <Route path="/admin" element={
                token ? <Admin token={token} onLogout={handleLogout} /> : <Navigate to="/login" />
              } />

              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        </div>
        <Analytics />
      </Router>
    </EditProvider>
  );
}
