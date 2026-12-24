import { createContext, useContext, useEffect, useState } from 'react';
import { COMPANY_INFO } from '../data/krodaData';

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
    logoUrl: '/kroda-logo.png',
    heroBannerUrl: '',
    aboutImageUrl: '',
    lifeAtKrodaImageUrl: '',
    divisionImages: {},
  },
  theme: {
    navy: '#0b2545',
    blue: '#1b75bc',
    orange: '#f7941d',
    mist: '#f2f5f9',
  },
};

export function applyThemeVars(theme) {
  if (!theme) return;
  const root = document.documentElement;
  if (theme.navy) root.style.setProperty('--kroda-navy', theme.navy);
  if (theme.blue) root.style.setProperty('--kroda-blue', theme.blue);
  if (theme.orange) root.style.setProperty('--kroda-orange', theme.orange);
  if (theme.mist) root.style.setProperty('--kroda-mist', theme.mist);
}

const SiteContext = createContext(null);

export function SiteProvider({ children }) {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [adminToken, setAdminToken] = useState(() => localStorage.getItem('kroda_admin_token') || '');
  const [isAdmin, setIsAdmin] = useState(false);

  async function fetchSettings() {
    try {
      const res = await fetch('/api/site-settings');
      const data = await res.json();
      if (res.ok && data.settings) {
        setSettings(data.settings);
      }
    } catch {
      // Keep default settings if backend is offline
    }
  }

  useEffect(() => {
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
    fetch('/api/admin/verify', {
      headers: { 'x-admin-token': adminToken },
    })
      .then((res) => {
        if (res.ok) {
          setIsAdmin(true);
        } else {
          localStorage.removeItem('kroda_admin_token');
          setAdminToken('');
          setIsAdmin(false);
        }
      })
      .catch(() => {
        setIsAdmin(false);
      });
  }, [adminToken]);

  async function loginAdmin(password) {
    const res = await fetch('/api/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Login failed');
    localStorage.setItem('kroda_admin_token', data.token);
    setAdminToken(data.token);
    setIsAdmin(true);
    return data;
  }

  async function logoutAdmin() {
    if (adminToken) {
      await fetch('/api/admin/logout', {
        method: 'POST',
        headers: { 'x-admin-token': adminToken },
      }).catch(() => {});
    }
    localStorage.removeItem('kroda_admin_token');
    setAdminToken('');
    setIsAdmin(false);
  }

  async function updateSiteSettings(payload) {
    const res = await fetch('/api/site-settings', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'x-admin-token': adminToken,
      },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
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

    const res = await fetch('/api/admin/upload-image', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-admin-token': adminToken,
      },
      body: JSON.stringify({ dataUrl, fileName: file.name }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Image upload failed');
    return data.url;
  }

  return (
    <SiteContext.Provider
      value={{
        settings,
        isAdmin,
        adminToken,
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
