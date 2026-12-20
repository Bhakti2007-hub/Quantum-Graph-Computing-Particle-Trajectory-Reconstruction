import type { HealthResponse, SystemInfoResponse } from '../types/api';

const ENV_BASE = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.trim();

/**
 * In local development, Vite proxies /api and /health to http://127.0.0.1:8000,
 * so using relative paths works seamlessly unless VITE_API_BASE_URL is explicitly set.
 */
export const API_BASE_URL = ENV_BASE ? ENV_BASE.replace(/\/+$/, '') : '';
export const API_DOCS_URL = API_BASE_URL ? `${API_BASE_URL}/docs` : 'http://127.0.0.1:8000/docs';

async function fetchJson<T>(path: string, signal?: AbortSignal): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: 'GET',
    headers: { Accept: 'application/json' },
    signal,
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status} ${response.statusText} (${path})`);
  }

  return (await response.json()) as T;
}

export async function getApiHealth(signal?: AbortSignal): Promise<HealthResponse> {
  return fetchJson<HealthResponse>('/api/v1/health', signal);
}

export async function getSystemInfo(signal?: AbortSignal): Promise<SystemInfoResponse> {
  return fetchJson<SystemInfoResponse>('/api/v1/system/info', signal);
}
