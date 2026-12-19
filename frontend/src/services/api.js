import axios from 'axios';
import { API_BASE_URL } from '../utils/constants';
import { clearAuthStorage, getStoredToken, isTokenExpired } from '../utils/tokenUtils';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 20000,
});

api.interceptors.request.use(
  (config) => {
    const token = getStoredToken();
    if (token) {
      if (isTokenExpired(token)) {
        clearAuthStorage();
        window.dispatchEvent(new CustomEvent('openpath:unauthorized', { detail: { reason: 'expired' } }));
        return Promise.reject(new axios.Cancel('Session expired. Please login again.'));
      }
      config.headers.Authorization = `Bearer ${token}`;
    }

    // Allow Axios to set multipart boundary automatically when sending FormData
    if (config.data instanceof FormData) {
      delete config.headers['Content-Type'];
    }

    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const requestUrl = error.config?.url || '';
    const isAuthRequest =
      requestUrl.includes('/api/auth/login') || requestUrl.includes('/api/auth/register');

    if (status === 401 && !isAuthRequest) {
      clearAuthStorage();
      window.dispatchEvent(new CustomEvent('openpath:unauthorized', { detail: { reason: 'unauthorized' } }));
    }

    return Promise.reject(error);
  }
);

export default api;
