import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { Shield } from 'lucide-react';
import { Spinner } from '../components/common';
import useAuth from '../hooks/useAuth';

function FullscreenLoading() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="glass flex w-full max-w-md flex-col items-center rounded-[2rem] p-8 text-center shadow-float">
        <Spinner size="lg" variant="mint" className="h-8 w-8" />
        <p className="mt-4 text-lg font-bold">Đang xác thực phiên đăng nhập</p>
        <p className="mt-2 text-sm text-ink/60">Vui lòng chờ trong giây lát...</p>
      </div>
    </div>
  );
}

export default function ProtectedRoute({ children }) {
  const { isInitializing, isAuthenticated } = useAuth();
  const location = useLocation();

  if (isInitializing) return <FullscreenLoading />;

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return children || <Outlet />;
}
