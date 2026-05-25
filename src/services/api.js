import axios from 'axios';
import { API_BASE_URL, API_ENDPOINTS } from '../constants/api.constants';

const SESSION_EXPIRED_EVENT = 'softrent:session-expired';

let accessToken = null;
let refreshPromise = null;
let sessionExpiredHandler = null;

export function setAccessToken(token) {
  accessToken = token || null;
}

export function clearAccessToken() {
  accessToken = null;
}

export function registerSessionExpiredHandler(handler) {
  sessionExpiredHandler = handler;
}

export function emitSessionExpired() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(SESSION_EXPIRED_EVENT));
  }
  sessionExpiredHandler?.();
}

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
});

apiClient.interceptors.request.use((config) => {
  if (accessToken) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${accessToken}`;
  }
  return config;
});

const isAuthEndpoint = (url = '') =>
  [API_ENDPOINTS.AUTH.LOGIN, API_ENDPOINTS.AUTH.REFRESH, API_ENDPOINTS.AUTH.LOGOUT]
    .filter(Boolean)
    .some((endpoint) => url.includes(endpoint));

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error?.config;
    const status = error?.response?.status;

    if (!originalRequest || status !== 401 || originalRequest._retry || isAuthEndpoint(originalRequest.url || '')) {
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    try {
      if (!refreshPromise) {
        refreshPromise = axios
          .post(`${API_BASE_URL}${API_ENDPOINTS.AUTH.REFRESH}`, {}, { withCredentials: true })
          .then((response) => response?.data?.data?.accessToken || null)
          .finally(() => {
            refreshPromise = null;
          });
      }

      const newToken = await refreshPromise;
      if (!newToken) throw new Error('Refresh token failed');

      setAccessToken(newToken);
      originalRequest.headers = originalRequest.headers || {};
      originalRequest.headers.Authorization = `Bearer ${newToken}`;
      return apiClient(originalRequest);
    } catch (refreshError) {
      clearAccessToken();
      emitSessionExpired();
      return Promise.reject(refreshError);
    }
  },
);
