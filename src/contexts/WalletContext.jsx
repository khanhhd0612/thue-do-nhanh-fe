import { createContext, useContext, useMemo, useState } from 'react';
import { getErrorMessage } from '../utils/errorHandler';
import { createDeposit, getTransactions as getTransactionsService, getWallet as getWalletService } from '../services/wallet.service';

const WalletContext = createContext(null);

export function WalletProvider({ children }) {
  const [wallet, setWallet] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchWallet = async () => {
    setIsLoading(true);
    try {
      const data = await getWalletService();
      setWallet(data?.wallet || data || null);
      return data;
    } finally {
      setIsLoading(false);
    }
  };

  const fetchTransactions = async (params) => {
    setIsLoading(true);
    try {
      const data = await getTransactionsService(params);
      const nextTransactions = data?.transactions || data || [];
      setTransactions(Array.isArray(nextTransactions) ? nextTransactions : []);
      return data;
    } finally {
      setIsLoading(false);
    }
  };

  const createDepositAction = async (payload) => {
    setIsLoading(true);
    try {
      return await createDeposit(payload);
    } catch (error) {
      throw new Error(getErrorMessage(error));
    } finally {
      setIsLoading(false);
    }
  };

  const clearWallet = () => {
    setWallet(null);
    setTransactions([]);
  };

  const value = useMemo(
    () => ({ wallet, transactions, isLoading, fetchWallet, fetchTransactions, createDeposit: createDepositAction, clearWallet }),
    [wallet, transactions, isLoading],
  );

  return <WalletContext.Provider value={value}>{children}</WalletContext.Provider>;
}

export function useWalletContext() {
  return useContext(WalletContext);
}
