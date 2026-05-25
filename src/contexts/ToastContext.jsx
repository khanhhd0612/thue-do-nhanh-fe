import { createContext, useContext, useMemo, useRef, useState } from 'react';
import { Toast, ToastContainer } from '../components/feedback';

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const timersRef = useRef(new Map());

  const removeToast = (id) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));
    const timer = timersRef.current.get(id);
    if (timer) {
      clearTimeout(timer);
      timersRef.current.delete(id);
    }
  };

  const showToast = (message, type = 'info', options = {}) => {
    const id = options.id || `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const toast = {
      id,
      title: options.title || undefined,
      description: message,
      variant: type,
      duration: options.duration || 4000,
    };

    setToasts((current) => [...current, toast]);

    const timer = window.setTimeout(() => removeToast(id), toast.duration);
    timersRef.current.set(id, timer);

    return id;
  };

  const api = useMemo(
    () => ({
      toasts,
      showToast,
      success: (message, options) => showToast(message, 'success', options),
      error: (message, options) => showToast(message, 'error', options),
      warning: (message, options) => showToast(message, 'warning', options),
      info: (message, options) => showToast(message, 'info', options),
      removeToast,
    }),
    [toasts],
  );

  return (
    <ToastContext.Provider value={api}>
      {children}
      <ToastContainer>
        {toasts.map((toast) => (
          <Toast key={toast.id} {...toast} onClose={() => removeToast(toast.id)} />
        ))}
      </ToastContainer>
    </ToastContext.Provider>
  );
}

export function useToastContext() {
  return useContext(ToastContext);
}
