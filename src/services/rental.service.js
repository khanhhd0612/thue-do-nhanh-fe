import { API_ENDPOINTS } from '../constants/api.constants';
import { apiClient } from './api';

export async function createRental(payload) {
  const response = await apiClient.post(API_ENDPOINTS.RENTAL.CREATE, payload);
  return response.data.data;
}

export async function getMyRentals(params) {
  const response = await apiClient.get(API_ENDPOINTS.RENTAL.MINE, { params });
  return response.data.data;
}

export async function getRentalById(id) {
  const response = await apiClient.get(API_ENDPOINTS.RENTAL.DETAIL(id));
  return response.data.data;
}
