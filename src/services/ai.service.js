import { API_ENDPOINTS } from '../constants/api.constants';
import { apiClient } from './api';

export async function virtualTryOn(formData) {
  const response = await apiClient.post(API_ENDPOINTS.AI.VIRTUAL_TRY_ON, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data.data;
}

export async function imageSearch(formData) {
  const response = await apiClient.post(API_ENDPOINTS.AI.IMAGE_SEARCH, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data.data;
}

export async function chat(payload) {
  const response = await apiClient.post(API_ENDPOINTS.AI.CHAT, payload);
  return response.data.data;
}
