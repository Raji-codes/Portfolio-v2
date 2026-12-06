import { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import axios from 'axios';
import { EditProvider, useEdit } from './context/EditContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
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

function MainLayout() {
  const { isEditMode, setActiveTheme } = useEdit();
  const [info, setInfo] = useState<PersonalInfo | null>(null);

  useEffect(() => {
    localStorage.removeItem('preview_theme');
    axios.get('/api/personal-info').then(res => {
      if (res.data) {
        setInfo(res.data);
        const savedTheme = res.data.theme;
        const isLegacyTemplate =
          !savedTheme ||
          savedTheme.templateId !== 'terminal' ||
          (savedTheme.accentColor === '#34D399' && savedTheme.backgroundColor === '#090B0E');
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
      <main>
        <Hero />
        <Projects />
        <Skills />
        <Experience />
      </main>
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

          {/* Admin Auth */}
          <Route path="/login" element={
            token ? <Navigate to="/admin" /> : <Login onLogin={handleLogin} />
          } />

          {/* Admin Dashboard */}
          <Route path="/admin" element={
            token ? <Admin token={token} onLogout={handleLogout} /> : <Navigate to="/login" />
          } />
        </Routes>
        </div>
        </div>
      </Router>
    </EditProvider>
  );
}

