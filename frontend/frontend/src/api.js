const configuredApiBaseUrl = import.meta.env.VITE_API_BASE_URL?.trim();
const productionApiBaseUrl = 'https://sociame.onrender.com';

export const API_BASE_URL = configuredApiBaseUrl
    ? configuredApiBaseUrl.replace(/\/+$/, '')
    : import.meta.env.DEV
        ? '/api'
        : productionApiBaseUrl;

export function resolveMediaUrl(url) {
    if (!url || /^https?:\/\//i.test(url)) {
        return url;
    }

    const backendOrigin = new URL(API_BASE_URL, window.location.origin).origin;
    return `${backendOrigin}${url.startsWith('/') ? url : `/${url}`}`;
}

export async function api(path, options = {}) {
  const isFormData = options.body instanceof FormData;
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: isFormData
      ? options.headers
      : {
          'Content-Type': 'application/json',
          ...options.headers,
        },
    credentials: 'include',
  });
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.error || data.detail || 'Erro na comunicação com o servidor.');
  }

  return data;
}

