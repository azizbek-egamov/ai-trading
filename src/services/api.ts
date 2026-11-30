import axios from 'axios';

export const isLocalEnvironment = (): boolean => {
  if (typeof window === 'undefined') return true;
  const hostname = window.location.hostname.toLowerCase();
  return (
    hostname === 'localhost' ||
    hostname === '127.0.0.1' ||
    hostname === '0.0.0.0' ||
    hostname.startsWith('192.168.') ||
    hostname.startsWith('10.') ||
    hostname.endsWith('.local')
  );
};

export const API_BASE_URL = isLocalEnvironment()
  ? (import.meta.env.VITE_BACKEND_URL || 'http://127.0.0.1:8005')
  : (import.meta.env.VITE_API_BASE_URL || 'https://api.ai-trading.ardentsoft.uz');

export const getWsUrl = (token?: string | null): string => {
  const isLocal = isLocalEnvironment();
  const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
  const host = isLocal ? (import.meta.env.VITE_BACKEND_HOST || '127.0.0.1:8005') : 'api.ai-trading.ardentsoft.uz';
  const tokenParam = token ? `?token=${token}` : '';
  return `${protocol}//${host}/ws/trading/${tokenParam}`;
};

export const api = axios.create({
  baseURL: `${API_BASE_URL}/api/v1`,
});

// Interceptor: JWT tokenni so'rovga qo'shish
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('xf_access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Interceptor: Token muddati tugaganda tozalash
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('xf_access_token');
      localStorage.removeItem('xf_refresh_token');
    }
    return Promise.reject(error);
  }
);
