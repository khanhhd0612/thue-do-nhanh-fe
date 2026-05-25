import { API_ENDPOINTS } from '../constants/api.constants';
import { apiClient } from './api';

export async function getPlans() {
  const response = await apiClient.get(API_ENDPOINTS.MEMBERSHIP.PLANS);
  return response.data.data;
}

export async function getMyMembership() {
  const response = await apiClient.get(API_ENDPOINTS.MEMBERSHIP.MINE);
  return response.data.data;
}

export async function subscribePlan(planId) {
  const response = await apiClient.post(API_ENDPOINTS.MEMBERSHIP.SUBSCRIBE, { planId });
  return response.data.data;
}
