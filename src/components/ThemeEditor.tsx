import { useState, useEffect } from 'react';
import { Palette, X, Check, RefreshCw, AlignLeft, AlignCenter, AlignRight } from 'lucide-react';
import axios from 'axios';
import { PersonalInfo, Theme } from '../types';
import { PERSONAL_INFO as FALLBACK_INFO } from '../constants';
import { useEdit } from '../context/EditContext';
import { applyTheme } from '../utils/applyTheme';

interface ThemeEditorProps {
  info: PersonalInfo;
  onUpdate: (updatedInfo: PersonalInfo) => void;
}

export default function ThemeEditor({ info, onUpdate }: ThemeEditorProps) {
  const { activeTheme, setActiveTheme } = useEdit();
  const [isOpen, setIsOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>(activeTheme || info.theme || {
    templateId: 'terminal',
    accentColor: '#F59E0B',
    backgroundColor: '#0C0B0A',
    fontFamily: 'mono',
    heroFontSize: 3.8,
    baseFontSize: 15
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (activeTheme) {
      setTheme(activeTheme);
    } else if (info.theme) {
      setTheme(info.theme);
    }
  }, [activeTheme, info.theme]);

  const handleThemeChange = (updates: Partial<Theme>) => {
    const newTheme = { ...theme, ...updates };
    setTheme(newTheme);
    setActiveTheme(newTheme);
    applyTheme(newTheme);
  };

  const saveTheme = async () => {
    setSaving(true);
    const updatedInfo = { ...info, theme };
    const token = localStorage.getItem('admin_token');
    try {
      await axios.put('/api/personal-info', updatedInfo, {
        headers: { Authorization: `Bearer ${token}` }
      });
      onUpdate(updatedInfo);
      setIsOpen(false);
    } catch (err) {
      console.error('Error saving theme', err);
    } finally {
      setSaving(false);
    }
  };

  const resetTheme = () => {
    handleThemeChange(FALLBACK_INFO.theme!);
  };

  return (
    <div className="fixed bottom-6 left-6 z-50">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-3 bg-accent text-white rounded-full shadow-lg hover:scale-110 transition-transform flex items-center justify-center"
        title="Theme Settings"
      >
        {isOpen ? <X size={20} /> : <Palette size={20} />}
      </button>

      {isOpen && (
        <div className="absolute bottom-16 left-0 w-64 glass p-6 rounded-2xl shadow-2xl border border-white/10 animate-in fade-in slide-in-from-bottom-4">
          <h3 className="text-sm font-bold uppercase tracking-widest mb-6 flex items-center gap-2">
            <Palette size={14} className="text-accent" />
            Style Settings
          </h3>

          <div className="space-y-6">
            <div>
              <label className="text-[10px] font-mono text-zinc-500 uppercase block mb-2">Accent Color</label>
              <div className="flex items-center gap-3">
                <input
                  type="color"
                  value={theme.accentColor}
                  onChange={(e) => handleThemeChange({ accentColor: e.target.value })}
                  className="w-10 h-10 rounded-lg bg-transparent border-none cursor-pointer"
                />
                <span className="text-xs font-mono text-zinc-400">{theme.accentColor}</span>
              </div>
            </div>

            <div>
              <label className="text-[10px] font-mono text-zinc-500 uppercase block mb-2">Background</label>
              <div className="flex items-center gap-3">
                <input
                  type="color"
                  value={theme.backgroundColor}
                  onChange={(e) => handleThemeChange({ backgroundColor: e.target.value })}
                  className="w-10 h-10 rounded-lg bg-transparent border-none cursor-pointer"
                />
                <span className="text-xs font-mono text-zinc-400">{theme.backgroundColor}</span>
              </div>
            </div>

            <div>
              <label className="text-[10px] font-mono text-zinc-500 uppercase block mb-2">Typography</label>
              <div className="grid grid-cols-3 gap-2 mb-4">
                {(['sans', 'serif', 'mono'] as const).map((f) => (
                  <button
                    key={f}
                    onClick={() => handleThemeChange({ fontFamily: f })}
                    className={`px-2 py-1.5 rounded text-[10px] font-medium transition-all ${
                      theme.fontFamily === f 
                        ? 'bg-accent text-white' 
                        : 'bg-white/5 text-zinc-400 hover:bg-white/10'
                    }`}
                  >
                    {f.toUpperCase()}
                  </button>
                ))}
              </div>
              
              <label className="text-[10px] font-mono text-zinc-500 uppercase block mb-2">Hero Font Size</label>
              <div className="flex items-center gap-3 mb-4">
                <input
                  type="range"
                  min="4"
                  max="15"
                  step="0.5"
                  value={theme.heroFontSize || 10}
                  onChange={(e) => handleThemeChange({ heroFontSize: parseFloat(e.target.value) })}
                  className="flex-1 accent-accent"
                />
                <span className="text-xs font-mono text-zinc-400 w-8">{theme.heroFontSize || 10}vw</span>
              </div>

              <label className="text-[10px] font-mono text-zinc-500 uppercase block mb-2">Base Font Size</label>
              <div className="flex items-center gap-3">
                <input
                  type="range"
                  min="12"
                  max="24"
                  step="1"
                  value={theme.baseFontSize || 16}
                  onChange={(e) => handleThemeChange({ baseFontSize: parseInt(e.target.value) })}
                  className="flex-1 accent-accent"
                />
                <span className="text-xs font-mono text-zinc-400 w-8">{theme.baseFontSize || 16}px</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] font-mono text-zinc-500 uppercase block mb-2">Hero Align</label>
                <div className="flex gap-1">
                  {(['left', 'center', 'right'] as const).map(a => (
                    <button
                      key={a}
                      onClick={() => handleThemeChange({ heroAlignment: a })}
                      className={`p-2 rounded transition-all ${theme.heroAlignment === a ? 'bg-accent text-black' : 'bg-white/5 text-zinc-500'}`}
                    >
                      {a === 'left' ? <AlignLeft size={14} /> : a === 'center' ? <AlignCenter size={14} /> : <AlignRight size={14} />}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-[10px] font-mono text-zinc-500 uppercase block mb-2">Card Style</label>
                <select 
                  value={theme.cardStyle || 'brutal'} 
                  onChange={(e) => handleThemeChange({ cardStyle: e.target.value as any })}
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-1.5 text-[10px] text-zinc-400 focus:outline-none"
                >
                  <option value="minimal">Minimal</option>
                  <option value="brutal">Brutal</option>
                  <option value="glass">Glass</option>
                </select>
              </div>
            </div>

            <div className="pt-4 flex gap-2">
              <button
                onClick={saveTheme}
                disabled={saving}
                className="flex-1 bg-accent/20 text-accent hover:bg-accent/30 py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-2 transition-colors"
              >
                {saving ? <RefreshCw size={14} className="animate-spin" /> : <Check size={14} />}
                Apply
              </button>
              <button
                onClick={resetTheme}
                className="p-2 bg-white/5 text-zinc-400 hover:bg-white/10 rounded-lg transition-colors"
                title="Reset to Default"
              >
                <RefreshCw size={14} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
