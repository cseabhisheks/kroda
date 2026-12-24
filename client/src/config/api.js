const rawBaseUrl = (import.meta.env.VITE_API_URL || '').trim().replace(/\/+$/, '');

export const API_BASE_URL = rawBaseUrl;

export function apiUrl(path) {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return API_BASE_URL ? `${API_BASE_URL}${normalizedPath}` : normalizedPath;
}

export function resolveMediaUrl(url) {
  if (!url) return '';
  if ((url.startsWith('/uploads/') || url.startsWith('/api/media/')) && API_BASE_URL) {
    return `${API_BASE_URL}${url}`;
  }
  return url;
}
