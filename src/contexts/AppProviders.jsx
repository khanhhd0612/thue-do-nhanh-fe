import { AuthProvider } from './AuthContext';
import { CartProvider } from './CartContext';
import { ToastProvider } from './ToastContext';
import { WalletProvider } from './WalletContext';

export default function AppProviders({ children }) {
  return (
    <ToastProvider>
      <AuthProvider>
        <CartProvider>
          <WalletProvider>{children}</WalletProvider>
        </CartProvider>
      </AuthProvider>
    </ToastProvider>
  );
}
