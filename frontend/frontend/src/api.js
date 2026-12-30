export const API_BASE_URL = '/api';

const CACHE_TTL_MS = 30_000;
const responseCache = new Map();
const inFlightRequests = new Map();

export function getCachedData(path) {
  return responseCache.get(path)?.data;
}

function clearResponseCache() {
  responseCache.clear();
}

export async function api(path, options = {}) {
  const method = (options.method || 'GET').toUpperCase();
  const cacheKey = path;
  const cached = responseCache.get(cacheKey);

  if (method === 'GET' && cached && Date.now() - cached.timestamp < CACHE_TTL_MS) {
    return cached.data;
  }

  if (method === 'GET' && inFlightRequests.has(cacheKey)) {
    return inFlightRequests.get(cacheKey);
  }

  const isFormData = options.body instanceof FormData;
  const request = (async () => {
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

    if (method === 'GET') {
      responseCache.set(cacheKey, { data, timestamp: Date.now() });
    } else {
      clearResponseCache();
    }

    return data;
  })();

  if (method === 'GET') {
    inFlightRequests.set(cacheKey, request);
    request.then(
      () => inFlightRequests.delete(cacheKey),
      () => inFlightRequests.delete(cacheKey),
    );
  }

  return request;
}

