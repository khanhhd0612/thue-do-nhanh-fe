import { useWalletContext } from '../contexts/WalletContext';

export default function useWallet() {
  const context = useWalletContext();
  if (!context) {
    throw new Error('useWallet must be used within WalletProvider');
  }
  return context;
}
