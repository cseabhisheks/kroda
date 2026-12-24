import { useEffect, useState } from 'react';
import { Palette, X, Save, RotateCcw, Sun, Moon, Monitor } from 'lucide-react';
import { useSite, applyThemeVars } from '../context/SiteContext';

const PRESET_THEMES = [
  {
    id: 'kroda-classic',
    name: 'Kroda Classic',
    navy: '#0b2545',
    blue: '#1b75bc',
    orange: '#f7941d',
    mist: '#f2f5f9',
  },
  {
    id: 'dark-night',
    name: 'Dark Theme',
    navy: '#090f1a',
    blue: '#38bdf8',
    orange: '#f7941d',
    mist: '#111827',
    mode: 'dark',
  },
  {
    id: 'royal-emerald',
    name: 'Royal Emerald',
    navy: '#062c24',
    blue: '#0d9488',
    orange: '#f97316',
    mist: '#f0fdfa',
  },
  {
    id: 'midnight-indigo',
    name: 'Midnight Indigo',
    navy: '#1e1b4b',
    blue: '#4f46e5',
    orange: '#fbbf24',
    mist: '#eef2ff',
  },
];

export default function ThemePopup() {
  const { isAdmin, settings, updateSiteSettings, clearUserColorOverride } = useSite();
  const [open, setOpen] = useState(false);
  const [colors, setColors] = useState({
    navy: '#0b2545',
    blue: '#1b75bc',
    orange: '#f7941d',
    mist: '#f2f5f9',
    mode: 'auto',
  });
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    if (settings.theme) {
      setColors({
        navy: settings.theme.navy || '#0b2545',
        blue: settings.theme.blue || '#1b75bc',
        orange: settings.theme.orange || '#f7941d',
        mist: settings.theme.mist || '#f2f5f9',
        mode: settings.theme.mode || 'auto',
      });
    }
  }, [settings.theme]);

  // Only show Theme option if logged in as Admin
  if (!isAdmin) return null;

  function previewMode(nextMode) {
    clearUserColorOverride();
    const sysDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches;
    const shouldDark = nextMode === 'dark' || (nextMode === 'auto' && sysDark);
    document.documentElement.classList.toggle('dark', shouldDark);
  }

  function handleColorChange(key, value) {
    const next = { ...colors, [key]: value };
    setColors(next);
    applyThemeVars(next);
    setMsg('');
  }

  function handleModeChange(mode) {
    const next = { ...colors, mode };
    setColors(next);
    previewMode(mode);
    setMsg('');
  }

  function handlePreset(preset) {
    const next = {
      navy: preset.navy,
      blue: preset.blue,
      orange: preset.orange,
      mist: preset.mist,
      mode: preset.mode || colors.mode,
    };
    setColors(next);
    applyThemeVars(next);
    if (preset.mode) previewMode(preset.mode);
    setMsg('');
  }

  async function handleSaveTheme() {
    setSaving(true);
    setMsg('');
    try {
      await updateSiteSettings({ theme: colors });
      previewMode(colors.mode);
      setMsg('Theme & dark mode saved for all visitors.');
    } catch (err) {
      setMsg(err.message || 'Failed to save theme');
    } finally {
      setSaving(false);
    }
  }

  function handleReset() {
    const def = { ...PRESET_THEMES[0], mode: 'auto' };
    setColors(def);
    applyThemeVars(def);
    previewMode('auto');
  }

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open && (
        <div className="mb-3 w-80 bg-white border border-[#cbd5e1] shadow-2xl rounded-[6px] p-4 animate-fade-in">
          <div className="flex items-center justify-between border-b border-[#cbd5e1] pb-2.5 mb-3">
            <div className="flex items-center gap-2">
              <Palette className="w-4 h-4 text-[var(--kroda-blue)]" />
              <span className="font-heading text-[15px] font-medium text-[var(--kroda-navy)]">
                Admin Theme Customizer
              </span>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close theme popup"
              className="text-[#64748b] hover:text-[#0b2545] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Light / Dark / Auto Mode */}
          <p className="text-[12px] font-medium uppercase tracking-wider text-[#64748b] mb-2">
            Appearance Mode
          </p>
          <div className="grid grid-cols-3 gap-1.5 mb-4">
            {[
              { id: 'auto', label: 'Auto', icon: Monitor },
              { id: 'light', label: 'Light', icon: Sun },
              { id: 'dark', label: 'Dark', icon: Moon },
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => handleModeChange(id)}
                className={`flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-[4px] border text-[12px] font-medium cursor-pointer ${
                  colors.mode === id
                    ? 'border-[var(--kroda-blue)] bg-[var(--kroda-blue)] text-white'
                    : 'border-[#cbd5e1] text-[#222]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {label}
              </button>
            ))}
          </div>

          {/* Quick Presets */}
          <p className="text-[12px] font-medium uppercase tracking-wider text-[#64748b] mb-2">
            Presets (Includes Dark Version)
          </p>
          <div className="grid grid-cols-2 gap-2 mb-4">
            {PRESET_THEMES.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => handlePreset(preset)}
                className="flex items-center gap-2 p-2 rounded-[4px] border border-[#cbd5e1] hover:border-[var(--kroda-blue)] text-left cursor-pointer"
              >
                <div className="flex items-center shrink-0">
                  <span className="w-3 h-3 rounded-l-[2px]" style={{ backgroundColor: preset.navy }} />
                  <span className="w-3 h-3" style={{ backgroundColor: preset.blue }} />
                  <span className="w-3 h-3 rounded-r-[2px]" style={{ backgroundColor: preset.orange }} />
                </div>
                <span className="text-[12px] font-medium text-[#222] truncate">{preset.name}</span>
              </button>
            ))}
          </div>

          {/* Custom 3-Color Picker */}
          <p className="text-[12px] font-medium uppercase tracking-wider text-[#64748b] mb-2">
            Custom 3 Colors (Auto Dark-Adapted)
          </p>
          <div className="flex flex-col gap-2.5 mb-4">
            {[
              { key: 'navy', label: '1. Primary (Header / Footer / Dark Base)' },
              { key: 'blue', label: '2. Secondary (Buttons / Links)' },
              { key: 'orange', label: '3. Accent (CTA / Highlights)' },
            ].map((item) => (
              <div key={item.key} className="flex flex-col gap-1">
                <label className="text-[12px] text-[#222] font-medium">{item.label}</label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={colors[item.key]}
                    onChange={(e) => handleColorChange(item.key, e.target.value)}
                    className="w-9 h-8 border border-[#cbd5e1] rounded-[3px] cursor-pointer p-0.5 bg-white"
                  />
                  <input
                    type="text"
                    value={colors[item.key]}
                    onChange={(e) => handleColorChange(item.key, e.target.value)}
                    placeholder="#000000"
                    className="flex-1 border border-[#cbd5e1] px-2.5 py-1.5 text-[13px] font-mono rounded-[3px]"
                  />
                </div>
              </div>
            ))}
          </div>

          {msg && (
            <p className="text-[12px] text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1.5 mb-3 rounded-[3px]">
              {msg}
            </p>
          )}

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleSaveTheme}
              disabled={saving}
              className="flex-1 inline-flex items-center justify-center gap-1.5 bg-[var(--kroda-blue)] hover:opacity-90 text-white text-[13px] font-medium py-2 px-3 rounded-[4px] cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              {saving ? 'Saving...' : 'Save Theme'}
            </button>
            <button
              type="button"
              onClick={handleReset}
              title="Reset to Kroda Classic (Auto)"
              className="inline-flex items-center justify-center border border-[#cbd5e1] hover:border-[#94a3b8] text-[#222] p-2 rounded-[4px] cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-label="Customize website theme"
        className="ml-auto flex items-center gap-2 bg-[var(--kroda-navy)] hover:opacity-95 text-white border border-white/20 shadow-lg px-4 py-2.5 rounded-full text-[14px] font-medium cursor-pointer transition-transform hover:scale-105"
      >
        <Palette className="w-4 h-4 text-[var(--kroda-orange)]" />
        <span>Admin Theme</span>
      </button>
    </div>
  );
}
