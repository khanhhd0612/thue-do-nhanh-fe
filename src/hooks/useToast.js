import { useToastContext } from '../contexts/ToastContext';

export default function useToast() {
  const context = useToastContext();
  if (!context) {
    throw new Error('useToast must be used within ToastProvider');
  }
  return context;
}
