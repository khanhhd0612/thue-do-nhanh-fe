# SoftRent Frontend

SoftRent là nền tảng thuê trang phục xây bằng **React + Vite + Tailwind CSS** với phong cách **liquid glass** mềm mại, hiện đại, lấy cảm hứng từ file HTML tham chiếu.

## Công nghệ

- React 18
- Vite
- Tailwind CSS v3
- React Router DOM
- Axios
- Lucide React
- Be Vietnam Pro

## Cài đặt

```bash
npm install
cp .env.example .env
npm run dev
```

## Biến môi trường

- `VITE_API_BASE_URL=http://localhost:5000/api`

## Cấu trúc thư mục

- `src/components/common` – button, input, modal, badge, skeleton, spinner...
- `src/components/feedback` – toast UI
- `src/components/layout` – navbar, footer, drawer, section header, wrapper
- `src/components/domain` – card và component tái sử dụng theo domain
- `src/contexts` – auth, cart, wallet, toast providers
- `src/hooks` – custom hooks
- `src/layouts` – main/auth/admin shells
- `src/pages` – các trang public, auth, user, admin, error
- `src/routes` – router và route guards
- `src/services` – axios client và API services
- `src/styles` – globals.css
- `src/utils` – helper format, storage, classNames, error handling

## Design system

### Màu sắc

- `mint` — `#a7f3d0`
- `ink` — `#0b0b0b`
- `soft` — `#f6fffb`
- `mist` — `#eefaf5`

### Typography

- Font chính: **Be Vietnam Pro**
- Tone chữ: đậm, sạch, rounded nhẹ, ưu tiên tracking âm ở title lớn

### Glass system

Các class nền tảng đã có trong `src/styles/globals.css`:

- `.glass`
- `.glass-soft`
- `.pill`
- `.interactive-btn`
- `.glass-hover`
- `.product-card`
- `.reveal`, `.reveal-up`, `.reveal-scale`, `.is-visible`

### Animation

- Hero float
- Chatbot float
- Background orb
- Reveal on scroll
- Modal fade/scale
- Toast progress
- Reduced motion support

## Auth flow

- `accessToken` chỉ lưu trong runtime memory của `AuthContext`
- Không lưu token vào `localStorage`
- `refreshToken` dự kiến nằm trong `httpOnly cookie`
- `apiClient` dùng `withCredentials: true`
- Khi API trả `401`, interceptor sẽ thử refresh token một lần rồi retry request

## Endpoint còn TODO cần backend xác nhận

Trong `src/constants/api.constants.js`, các endpoint sau cần xác nhận final từ backend nếu khác:

- `PRODUCT.LIST`
- `PRODUCT.SEARCH`
- `PRODUCT.FEATURED`
- `WALLET.DETAIL`
- `WALLET.TRANSACTIONS`
- `WALLET.DEPOSIT`
- `RENTAL.CREATE`
- `RENTAL.MINE`
- `RENTAL.DETAIL`
- `MEMBERSHIP.PLANS`
- `MEMBERSHIP.MINE`
- `MEMBERSHIP.SUBSCRIBE`
- `AI.VIRTUAL_TRY_ON`
- `AI.IMAGE_SEARCH`
- `AI.CHAT`
- `AUTH.LOGIN`, `AUTH.REFRESH`, `AUTH.LOGOUT` nếu backend đổi route

## Các trang đã dựng

### Public
- Home
- Products
- Product detail
- Membership
- AI Styling

### Guest
- Login
- Register

### Authenticated user
- Profile
- Wallet
- My rentals
- Checkout

### Admin
- Dashboard
- Products management
- Rentals management
- Users management
- Wallet management
- Membership management
- AI usage

### Error
- Unauthorized
- Not found

## Bước tiếp theo

- Nối dữ liệu API thật cho products, wallet, rentals, membership
- Bổ sung form register API nếu backend xác nhận payload
- Hoàn thiện guard/redirect UX cho login/logout
- Gắn scroll reveal cho sections cần thiết
- Xây dựng CRUD admin thật và checkout flow
