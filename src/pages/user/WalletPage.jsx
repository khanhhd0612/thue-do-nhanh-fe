import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Wallet, RefreshCw } from 'lucide-react';
import { Button, Skeleton } from '../../components/common';
import {
  DepositForm,
  QrDepositCard,
  TransactionFilters,
  TransactionItem,
  WalletBalanceHero,
  WalletStats,
} from '../../components/domain';
import useWallet from '../../hooks/useWallet';
import useToast from '../../hooks/useToast';
import { MOCK_TRANSACTIONS } from '../../constants/mock.constants';
import { formatCurrency } from '../../utils/formatCurrency';
import { getErrorMessage } from '../../utils/errorHandler';

export default function WalletPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { wallet, transactions, fetchWallet, fetchTransactions, createDeposit } = useWallet();
  const { success, error: toastError } = useToast();
  const [visible, setVisible] = useState(true);
  const [depositAmount, setDepositAmount] = useState('200000');
  const [depositError, setDepositError] = useState('');
  const [depositData, setDepositData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [typeFilter, setTypeFilter] = useState(searchParams.get('type') || 'all');
  const [statusFilter, setStatusFilter] = useState(searchParams.get('status') || 'all');
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        await Promise.all([fetchWallet?.(), fetchTransactions?.()]);
      } catch (err) {
        if (mounted) toastError(getErrorMessage(err, 'Không tải được dữ liệu ví.'));
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    const next = new URLSearchParams(searchParams);
    if (typeFilter !== 'all') next.set('type', typeFilter); else next.delete('type');
    if (statusFilter !== 'all') next.set('status', statusFilter); else next.delete('status');
    setSearchParams(next, { replace: true });
  }, [typeFilter, statusFilter]);

  const walletBalance = wallet?.balance ?? wallet?.availableBalance ?? 0;
  const totalDeposited = wallet?.totalDeposited ?? wallet?.depositTotal ?? 0;
  const totalSpent = wallet?.totalSpent ?? wallet?.spentTotal ?? 0;

  const normalizedTransactions = useMemo(() => {
    const source = transactions.length ? transactions : MOCK_TRANSACTIONS.map((tx) => ({ ...tx, referenceCode: `REF-${tx.id}` }));
    return source.filter((tx) => {
      if (typeFilter !== 'all' && tx.type !== typeFilter) return false;
      if (statusFilter !== 'all' && tx.status !== statusFilter) return false;
      return true;
    });
  }, [transactions, typeFilter, statusFilter]);

  const visibleTransactions = showAll ? normalizedTransactions : normalizedTransactions.slice(0, 5);
  const pendingCount = normalizedTransactions.filter((tx) => tx.status === 'pending').length;

  const handleCreateDeposit = async () => {
    const amount = Number(String(depositAmount).replace(/\D/g, ''));
    if (!amount || amount <= 0) {
      setDepositError('Vui lòng nhập số tiền hợp lệ.');
      return;
    }
    setDepositError('');
    try {
      const data = await createDeposit?.({ amount, note: 'Nạp ví SoftRent' });
      setDepositData({
        id: data?.id || `DEP-${Date.now()}`,
        amount,
        transferContent: data?.transferContent || 'SOFTRENT NAP TIEN',
        bankName: data?.bankName || 'SePay',
        accountNumber: data?.accountNumber || '0123456789',
        referenceCode: data?.referenceCode || `DEP-${Date.now()}`,
        expiresAt: data?.expiresAt || null,
        status: data?.status || 'pending',
        isMock: data ? false : true,
      });
      success('Đã tạo mã QR nạp tiền.');
    } catch (err) {
      toastError(getErrorMessage(err, 'Không tạo được QR nạp tiền.'));
    }
  };

  const handleCopy = async (deposit) => {
    const text = deposit.transferContent || 'SOFTRENT NAP TIEN';
    try {
      await navigator.clipboard.writeText(text);
      success('Đã sao chép nội dung chuyển khoản.');
    } catch {
      toastError('Không thể sao chép nội dung.');
    }
  };

  const handleMockSuccess = () => {
    setDepositData((current) => current ? { ...current, status: 'success' } : current);
    success('Mô phỏng thanh toán thành công.');
  };

  const updateWalletMock = (amount) => {
    success(`Ví đã tăng ${formatCurrency(amount)} (mock).`);
  };

  return (
    <div className="grid gap-6 lg:gap-8">
      <div className="grid gap-4">
        <p className="text-xs font-bold uppercase tracking-[0.28em] text-ink/45">VÍ SOFRENT</p>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h1 className="text-4xl font-black tracking-[-0.07em] sm:text-5xl">Thanh toán nhanh cho mọi lần thuê</h1>
          <Button variant="primary" onClick={handleCreateDeposit}>Nạp tiền</Button>
        </div>
        <p className="max-w-3xl text-sm leading-7 text-ink/65">Quản lý số dư ví nội bộ, tạo QR nạp tiền SePay và theo dõi lịch sử giao dịch nạp / thanh toán / hoàn tiền.</p>
      </div>

      {loading ? <Skeleton variant="rectangle" className="h-40 rounded-[40px]" /> : (
        <WalletBalanceHero
          visible={visible}
          onToggleVisible={() => setVisible((v) => !v)}
          balance={walletBalance}
          totalDeposited={totalDeposited}
          totalSpent={totalSpent}
          onDeposit={() => document.getElementById('deposit-form')?.scrollIntoView({ behavior: 'smooth' })}
          onHistory={() => document.getElementById('history-section')?.scrollIntoView({ behavior: 'smooth' })}
        />
      )}

      <WalletStats totalDeposited={totalDeposited} totalSpent={totalSpent} pendingCount={pendingCount} />

      <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
        <div id="deposit-form">
          <DepositForm value={depositAmount} onChange={setDepositAmount} onSubmit={handleCreateDeposit} error={depositError} loading={false} />
        </div>
        <div>
          {depositData ? (
            <QrDepositCard
              deposit={depositData}
              onCopy={handleCopy}
              onClose={() => setDepositData(null)}
              onNew={handleCreateDeposit}
              onMockSuccess={handleMockSuccess}
            />
          ) : (
            <div className="glass rounded-[32px] p-6 shadow-card">
              <h3 className="text-xl font-black tracking-[-0.04em]">Trạng thái nạp tiền</h3>
              <p className="mt-3 text-sm text-ink/60">Sau khi tạo QR, trạng thái giao dịch sẽ hiển thị tại đây. TODO: polling/WebSocket dựa vào webhook SePay backend.</p>
              <Button variant="glass" className="mt-5" onClick={handleCreateDeposit}>Tạo mã QR nạp tiền</Button>
            </div>
          )}
        </div>
      </div>

      <section id="history-section" className="grid gap-5">
        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.24em] text-ink/45">Lịch sử giao dịch</p>
            <h2 className="mt-2 text-2xl font-black tracking-[-0.05em]">Theo dõi nạp / thanh toán / hoàn tiền</h2>
          </div>
          <Button variant="glass" onClick={() => { fetchTransactions?.(); }} leftIcon={<RefreshCw className="h-4 w-4" />}>Tải lại</Button>
        </div>

        <TransactionFilters
          type={typeFilter}
          status={statusFilter}
          onTypeChange={setTypeFilter}
          onStatusChange={setStatusFilter}
        />

        {loading ? (
          <div className="grid gap-3">
            <Skeleton variant="rectangle" className="h-24 rounded-[1.5rem]" />
            <Skeleton variant="rectangle" className="h-24 rounded-[1.5rem]" />
            <Skeleton variant="rectangle" className="h-24 rounded-[1.5rem]" />
          </div>
        ) : visibleTransactions.length === 0 ? (
          <div className="glass rounded-[32px] p-10 text-center shadow-card">
            <p className="text-xl font-bold">Bạn chưa có giao dịch nào</p>
            <p className="mt-2 text-sm text-ink/60">Hãy nạp tiền hoặc phát sinh giao dịch thuê đầu tiên.</p>
          </div>
        ) : (
          <div className="grid gap-3">
            {visibleTransactions.map((tx, index) => (
              <div key={tx.id} data-reveal className="reveal reveal-up" style={{ '--delay': `${index * 60}ms` }}>
                <TransactionItem transaction={tx} />
              </div>
            ))}
            {normalizedTransactions.length > 5 && !showAll ? (
              <Button variant="glass" onClick={() => setShowAll(true)}>Xem thêm giao dịch</Button>
            ) : null}
          </div>
        )}
      </section>
    </div>
  );
}
