import { Navigate, Outlet } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

export default function AdminRoute({ children }) {
  const { isInitializing, isAuthenticated, hasRole } = useAuth();

  if (isInitializing) return null;
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (!hasRole('admin')) return <Navigate to="/unauthorized" replace />;

  return children || <Outlet />;
}
