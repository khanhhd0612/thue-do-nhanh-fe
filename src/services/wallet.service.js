import { API_ENDPOINTS } from '../constants/api.constants';
import { apiClient } from './api';

export async function getWallet() {
  const response = await apiClient.get(API_ENDPOINTS.WALLET.DETAIL);
  return response.data.data;
}

export async function getTransactions(params) {
  const response = await apiClient.get(API_ENDPOINTS.WALLET.TRANSACTIONS, { params });
  return response.data.data;
}

export async function createDeposit(payload) {
  const response = await apiClient.post(API_ENDPOINTS.WALLET.DEPOSIT, payload);
  return response.data.data;
}

export async function getDepositStatus(depositId) {
  const response = await apiClient.get(API_ENDPOINTS.WALLET.DEPOSIT_STATUS(depositId)); // TODO: confirm endpoint with backend
  return response.data.data;
}
