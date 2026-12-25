import { createContext, useContext, useEffect, useState } from 'react';
import { COMPANY_INFO } from '../data/abhiData';
import { apiUrl, API_BASE_URL, resolveMediaUrl } from '../config/api';

const DEFAULT_SETTINGS = {
  contact: {
    phones: COMPANY_INFO.phones,
    email: COMPANY_INFO.email,
    careersEmail: COMPANY_INFO.careersEmail,
    grievanceEmail: COMPANY_INFO.grievanceEmail,
    registeredOffice: COMPANY_INFO.registeredOffice,
    adminOffice: COMPANY_INFO.adminOffice,
    cin: COMPANY_INFO.cin,
  },
  images: {
    logoUrl: '/abhi-logo.png',
    heroBannerUrl: '',
    heroBannerUrls: [],
    aboutHeroImageUrl: '',
    aboutImageUrl: '',
    missionHeroImageUrl: '',
    valuesHeroImageUrl: '',
    whyChooseUsHeroImageUrl: '',
    approachHeroImageUrl: '',
    leadershipHeroImageUrl: '',
    networkHeroImageUrl: '',
    servicesHeroImageUrl: '',
    industriesHeroImageUrl: '',
    lifeAtAbhiImageUrl: '',
    technologyHeroImageUrl: '',
    technologyImageUrl: '',
    divisionHeroImages: {},
    divisionImages: {},
    industryImages: {},
    clientImages: {},
    leadershipImages: {},
    technologyImages: {},
  },
  customContent: {
    hiddenBuiltins: {
      industries: [],
      technologies: [],
      clients: [],
      leadership: [],
    },
    industries: [],
    technologies: [],
    clients: [],
    leadership: [],
    industryServices: {},
  },
  theme: {
    navy: '#0b2545',
    blue: '#1b75bc',
    orange: '#f7941d',
    mist: '#f2f5f9',
    mode: 'auto',
  },
};

function mixHex(hex, targetHex, ratio) {
  const clean = (h) => h.replace('#', '');
  const a = clean(hex);
  const b = clean(targetHex);
  if (a.length !== 6 || b.length !== 6) return hex;
  const parse = (s, i) => parseInt(s.slice(i, i + 2), 16);
  const r = Math.round(parse(a, 0) * (1 - ratio) + parse(b, 0) * ratio);
  const g = Math.round(parse(a, 2) * (1 - ratio) + parse(b, 2) * ratio);
  const bl = Math.round(parse(a, 4) * (1 - ratio) + parse(b, 4) * ratio);
  return `#${[r, g, bl].map((v) => v.toString(16).padStart(2, '0')).join('')}`;
}

export function applyThemeVars(theme) {
  if (!theme) return;
  const root = document.documentElement;
  const navy = theme.navy || '#0b2545';
  root.style.setProperty('--abhi-navy', navy);
  if (theme.blue) root.style.setProperty('--abhi-blue', theme.blue);
  if (theme.orange) root.style.setProperty('--abhi-orange', theme.orange);
  if (theme.mist) root.style.setProperty('--abhi-mist', theme.mist);

  // Automatically derive cohesive dark-mode surfaces from the chosen primary color
  root.style.setProperty('--abhi-dark-bg', mixHex(navy, '#04070d', 0.72));
  root.style.setProperty('--abhi-dark-surface', mixHex(navy, '#08101c', 0.45));
  root.style.setProperty('--abhi-dark-border', mixHex(navy, '#94a3b8', 0.25));
}

export async function parseApiResponse(res) {
  const text = await res.text();
  if (!text) return {};
  try {
    return JSON.parse(text);
  } catch {
    if (res.status >= 500) {
      const target = API_BASE_URL || 'http://localhost:5000';
      throw new Error(
        `Cannot reach the backend API server (${target}). Please start the server or check VITE_API_URL in client/.env`
      );
    }
    throw new Error(text.slice(0, 160));
  }
}

const SiteContext = createContext(null);

export function SiteProvider({ children }) {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [adminToken, setAdminToken] = useState(() => localStorage.getItem('abhi_admin_token') || '');
  const [isAdmin, setIsAdmin] = useState(false);
  const [backendHealth, setBackendHealth] = useState({ status: 'checking', database: '' });
  const [userColorOverride, setUserColorOverride] = useState(
    () => localStorage.getItem('abhi_color_mode') || ''
  );
  const [systemPrefersDark, setSystemPrefersDark] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(prefers-color-scheme: dark)').matches
      : false
  );

  useEffect(() => {
    if (!window.matchMedia) return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (e) => setSystemPrefersDark(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const effectiveMode = userColorOverride || settings.theme?.mode || 'auto';
  const isDark =
    effectiveMode === 'dark' || (effectiveMode === 'auto' && systemPrefersDark);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  async function fetchSettings() {
    try {
      const res = await fetch(apiUrl('/api/site-settings'));
      const data = await parseApiResponse(res);
      if (res.ok && data.settings) {
        const rawContact = data.settings.contact || {};
        const isLegacyContact =
          !rawContact.email ||
          /kroda|abhiinfotech/i.test(rawContact.email) ||
          (rawContact.phones || []).some((p) => /7011331270|9599821949/.test(p)) ||
          /Gurgaon|U63114HR2024PTC125782/i.test(
            `${rawContact.registeredOffice || ''} ${rawContact.adminOffice || ''} ${rawContact.cin || ''}`
          );

        const normalized = {
          ...data.settings,
          contact: isLegacyContact ? DEFAULT_SETTINGS.contact : rawContact,
          images: {
            ...(data.settings.images || {}),
            logoUrl:
              !data.settings.images?.logoUrl ||
              data.settings.images.logoUrl.includes('abhi-logo') === false &&
                data.settings.images.logoUrl.includes('kroda-logo')
                ? '/abhi-logo.png'
                : data.settings.images.logoUrl,
          },
        };
        setSettings(normalized);
      }
    } catch {
      // Keep default settings if backend is offline
    }
  }

  async function checkBackendHealth() {
    try {
      const res = await fetch(apiUrl('/api/health'));
      const data = await parseApiResponse(res);
      if (res.ok && data?.status === 'ok') {
        setBackendHealth({ status: 'live', database: data.database || '' });
        return true;
      }
      setBackendHealth({ status: 'offline', database: '' });
      return false;
    } catch {
      setBackendHealth({ status: 'offline', database: '' });
      return false;
    }
  }

  useEffect(() => {
    checkBackendHealth();
    fetchSettings();
  }, []);

  useEffect(() => {
    applyThemeVars(settings.theme);
  }, [settings.theme]);

  useEffect(() => {
    if (!adminToken) {
      setIsAdmin(false);
      return;
    }
    fetch(apiUrl('/api/admin/verify'), {
      headers: { 'x-admin-token': adminToken },
    })
      .then((res) => {
        if (res.ok) {
          setIsAdmin(true);
        } else {
          localStorage.removeItem('abhi_admin_token');
          setAdminToken('');
          setIsAdmin(false);
        }
      })
      .catch(() => {
        setIsAdmin(false);
      });
  }, [adminToken]);

  function toggleDarkMode() {
    const next = isDark ? 'light' : 'dark';
    setUserColorOverride(next);
    localStorage.setItem('abhi_color_mode', next);
  }

  function clearUserColorOverride() {
    setUserColorOverride('');
    localStorage.removeItem('abhi_color_mode');
  }

  async function loginAdmin(password) {
    const res = await fetch(apiUrl('/api/admin/login'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    });
    const data = await parseApiResponse(res);
    if (!res.ok) throw new Error(data.message || 'Login failed');
    localStorage.setItem('abhi_admin_token', data.token);
    setAdminToken(data.token);
    setIsAdmin(true);
    return data;
  }

  async function logoutAdmin() {
    if (adminToken) {
      await fetch(apiUrl('/api/admin/logout'), {
        method: 'POST',
        headers: { 'x-admin-token': adminToken },
      }).catch(() => {});
    }
    localStorage.removeItem('abhi_admin_token');
    setAdminToken('');
    setIsAdmin(false);
  }

  async function updateSiteSettings(payload) {
    const res = await fetch(apiUrl('/api/site-settings'), {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'x-admin-token': adminToken,
      },
      body: JSON.stringify(payload),
    });
    const data = await parseApiResponse(res);
    if (!res.ok) throw new Error(data.message || 'Update failed');
    if (data.settings) setSettings(data.settings);
    return data;
  }

  async function uploadImageFile(file) {
    const dataUrl = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(new Error('Failed to read file'));
      reader.readAsDataURL(file);
    });

    const res = await fetch(apiUrl('/api/admin/upload-image'), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-admin-token': adminToken,
      },
      body: JSON.stringify({ dataUrl, fileName: file.name }),
    });
    const data = await parseApiResponse(res);
    if (!res.ok) throw new Error(data.message || 'Image upload failed');
    return resolveMediaUrl(data.url);
  }

  return (
    <SiteContext.Provider
      value={{
        settings,
        isAdmin,
        isDark,
        adminToken,
        backendHealth,
        checkBackendHealth,
        toggleDarkMode,
        clearUserColorOverride,
        loginAdmin,
        logoutAdmin,
        updateSiteSettings,
        uploadImageFile,
        refreshSettings: fetchSettings,
      }}
    >
      {children}
    </SiteContext.Provider>
  );
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error('useSite must be used inside SiteProvider');
  return ctx;
}
