import { API_ENDPOINTS } from '../constants/api.constants';
import { apiClient } from './api';

export async function getProducts(params) {
  const response = await apiClient.get(API_ENDPOINTS.PRODUCT.LIST, { params });
  return response.data.data;
}

export async function getProductById(id) {
  const response = await apiClient.get(API_ENDPOINTS.PRODUCT.DETAIL(id));
  return response.data.data;
}

export async function searchProducts(params) {
  const response = await apiClient.get(API_ENDPOINTS.PRODUCT.SEARCH, { params });
  return response.data.data;
}

export async function getFeaturedProducts() {
  const response = await apiClient.get(API_ENDPOINTS.PRODUCT.FEATURED);
  return response.data.data;
}
