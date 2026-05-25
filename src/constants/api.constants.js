export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

export const API_ENDPOINTS = {
  AUTH: {
    ME: '/auth/me',
    LOGIN: '/auth/login', // TODO: confirm exact backend endpoint if changed
    REFRESH: '/auth/refresh', // TODO: confirm exact backend endpoint if changed
    LOGOUT: '/auth/logout', // TODO: confirm exact backend endpoint if changed
  },
  PRODUCT: {
    LIST: '/products', // TODO: verify backend route
    DETAIL: (id) => `/products/${id}`,
    SEARCH: '/products/search', // TODO: verify backend route
    FEATURED: '/products/featured', // TODO: verify backend route
  },
  WALLET: {
    DETAIL: '/wallet', // TODO: verify backend route
    TRANSACTIONS: '/wallet/transactions', // TODO: verify backend route
    DEPOSIT: '/wallet/deposit', // TODO: verify backend route
    DEPOSIT_STATUS: (depositId) => `/wallet/deposits/${depositId}`, // TODO: verify backend route
  },
  RENTAL: {
    CREATE: '/rentals', // TODO: verify backend route
    MINE: '/rentals/me', // TODO: verify backend route
    DETAIL: (id) => `/rentals/${id}`,
  },
  MEMBERSHIP: {
    PLANS: '/memberships/plans', // TODO: verify backend route
    MINE: '/memberships/me', // TODO: verify backend route
    SUBSCRIBE: '/memberships/subscribe', // TODO: verify backend route
  },
  AI: {
    VIRTUAL_TRY_ON: '/ai/virtual-try-on', // TODO: verify backend route
    IMAGE_SEARCH: '/ai/image-search', // TODO: verify backend route
    CHAT: '/ai/chat', // TODO: verify backend route
  },
};
