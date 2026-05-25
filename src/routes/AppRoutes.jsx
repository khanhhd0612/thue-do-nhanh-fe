import { Suspense, lazy } from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import { Spinner } from '../components/common';
import MainLayout from '../layouts/MainLayout';
import AuthLayout from '../layouts/AuthLayout';
import AdminLayout from '../layouts/AdminLayout';
import ProtectedRoute from './ProtectedRoute';
import AdminRoute from './AdminRoute';
import GuestRoute from './GuestRoute';

const HomePage = lazy(() => import('../pages/public/HomePage'));
const ProductsPage = lazy(() => import('../pages/public/ProductsPage'));
const ProductDetailPage = lazy(() => import('../pages/public/ProductDetailPage'));
const MembershipPage = lazy(() => import('../pages/public/MembershipPage'));
const AiStylingPage = lazy(() => import('../pages/public/AiStylingPage'));
const CartPage = lazy(() => import('../pages/user/CartPage'));
const LoginPage = lazy(() => import('../pages/auth/LoginPage'));
const RegisterPage = lazy(() => import('../pages/auth/RegisterPage'));
const ProfilePage = lazy(() => import('../pages/user/ProfilePage'));
const WalletPage = lazy(() => import('../pages/user/WalletPage'));
const MyRentalsPage = lazy(() => import('../pages/user/MyRentalsPage'));
const CheckoutPage = lazy(() => import('../pages/user/CheckoutPage'));
const DashboardPage = lazy(() => import('../pages/admin/DashboardPage'));
const ProductsManagementPage = lazy(() => import('../pages/admin/ProductsManagementPage'));
const RentalsManagementPage = lazy(() => import('../pages/admin/RentalsManagementPage'));
const UsersManagementPage = lazy(() => import('../pages/admin/UsersManagementPage'));
const WalletManagementPage = lazy(() => import('../pages/admin/WalletManagementPage'));
const MembershipManagementPage = lazy(() => import('../pages/admin/MembershipManagementPage'));
const AiUsagePage = lazy(() => import('../pages/admin/AiUsagePage'));
const NotFoundPage = lazy(() => import('../pages/error/NotFoundPage'));
const UnauthorizedPage = lazy(() => import('../pages/error/UnauthorizedPage'));

function PageLoader() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center px-4">
      <div className="glass flex items-center gap-3 rounded-[1.5rem] px-5 py-4 shadow-card">
        <Spinner variant="mint" />
        <span className="text-sm font-semibold text-ink/70">Đang tải trang...</span>
      </div>
    </div>
  );
}

function LazyPage({ children }) {
  return <Suspense fallback={<PageLoader />}>{children}</Suspense>;
}

export const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      { index: true, element: <LazyPage><HomePage /></LazyPage> },
      { path: 'products', element: <LazyPage><ProductsPage /></LazyPage> },
      { path: 'products/:productId', element: <LazyPage><ProductDetailPage /></LazyPage> },
      { path: 'membership', element: <LazyPage><MembershipPage /></LazyPage> },
      { path: 'ai-styling', element: <LazyPage><AiStylingPage /></LazyPage> },
      { path: 'image-search', element: <Navigate to="/ai-styling" replace /> },
      { path: 'cart', element: <LazyPage><CartPage /></LazyPage> },
      {
        element: <ProtectedRoute />,
        children: [
          { path: 'profile', element: <LazyPage><ProfilePage /></LazyPage> },
          { path: 'wallet', element: <LazyPage><WalletPage /></LazyPage> },
          { path: 'my-rentals', element: <LazyPage><MyRentalsPage /></LazyPage> },
          { path: 'checkout', element: <LazyPage><CheckoutPage /></LazyPage> },
        ],
      },
      { path: 'unauthorized', element: <LazyPage><UnauthorizedPage /></LazyPage> },
      { path: '*', element: <LazyPage><NotFoundPage /></LazyPage> },
    ],
  },
  {
    element: <AuthLayout />,
    children: [
      {
        element: <GuestRoute />,
        children: [
          { path: 'login', element: <LazyPage><LoginPage /></LazyPage> },
          { path: 'register', element: <LazyPage><RegisterPage /></LazyPage> },
        ],
      },
    ],
  },
  {
    element: <AdminRoute />,
    children: [
      {
        element: <AdminLayout />,
        children: [
          { path: 'admin', element: <LazyPage><DashboardPage /></LazyPage> },
          { path: 'admin/products', element: <LazyPage><ProductsManagementPage /></LazyPage> },
          { path: 'admin/rentals', element: <LazyPage><RentalsManagementPage /></LazyPage> },
          { path: 'admin/users', element: <LazyPage><UsersManagementPage /></LazyPage> },
          { path: 'admin/wallet', element: <LazyPage><WalletManagementPage /></LazyPage> },
          { path: 'admin/membership', element: <LazyPage><MembershipManagementPage /></LazyPage> },
          { path: 'admin/ai-usage', element: <LazyPage><AiUsagePage /></LazyPage> },
        ],
      },
    ],
  },
  { path: '/admin/*', element: <Navigate to="/admin" replace /> },
]);
