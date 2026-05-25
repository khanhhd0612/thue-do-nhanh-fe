import { API_ENDPOINTS } from '../constants/api.constants';
import { apiClient } from './api';

export async function login(credentials) {
  const response = await apiClient.post(API_ENDPOINTS.AUTH.LOGIN, credentials);
  return response.data.data;
}

export async function refreshToken() {
  const response = await apiClient.post(API_ENDPOINTS.AUTH.REFRESH, {});
  return response.data.data;
}

export async function getMe() {
  const response = await apiClient.get(API_ENDPOINTS.AUTH.ME);
  return response.data.data;
}

export async function logout() {
  const response = await apiClient.post(API_ENDPOINTS.AUTH.LOGOUT, {});
  return response.data.data;
}
