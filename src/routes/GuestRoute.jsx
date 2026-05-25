import { Navigate, Outlet } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

export default function GuestRoute({ children }) {
  const { isInitializing, isAuthenticated } = useAuth();

  if (isInitializing) return null;
  if (isAuthenticated) return <Navigate to="/" replace />;

  return children || <Outlet />;
}
