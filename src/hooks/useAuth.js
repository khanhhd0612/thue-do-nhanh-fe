import { useAuthContext } from '../contexts/AuthContext';

export default function useAuth() {
  const context = useAuthContext();
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
