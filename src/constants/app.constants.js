export const APP_NAME = 'SoftRent';
export const APP_DESCRIPTION = 'Nền tảng thuê trang phục với trải nghiệm glassmorphism mềm mại và hiện đại.';

export const MEMBERSHIP_PLANS = [
  { id: 'free', name: 'Free', price: '0đ', description: 'Trải nghiệm cơ bản' },
  { id: 'plus', name: 'Plus', price: '99k / tháng', description: 'Cho người dùng thường xuyên' },
  { id: 'pro', name: 'Pro', price: '249k / tháng', description: 'Dành cho người thuê nhiều' },
];

export const PRODUCT_CATEGORIES = [
  'Tất cả',
  'Váy dự tiệc',
  'Streetwear',
  'Áo dài',
  'Suit & Blazer',
  'Du lịch',
  'Chụp ảnh',
];

export const OCCASIONS = ['Dự tiệc', 'Hẹn hò', 'Du lịch'];

export const THEME_COLORS = {
  mint: '#a7f3d0',
  ink: '#0b0b0b',
  soft: '#f6fffb',
  mist: '#eefaf5',
};

export const STORAGE_KEYS = {
  CART: 'softrent_cart',
  PREFERENCES: 'softrent_preferences',
};
