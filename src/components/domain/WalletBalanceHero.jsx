import { Eye, EyeOff, Wallet } from 'lucide-react';
import { Button, Badge } from '../common';
import { formatCurrency } from '../../utils/formatCurrency';

export default function WalletBalanceHero({
  visible = true,
  onToggleVisible,
  balance = 0,
  totalDeposited = 0,
  totalSpent = 0,
  onDeposit,
  onHistory,
}) {
  const displayBalance = visible ? formatCurrency(balance) : '••••••';

  return (
    <div className="glass relative overflow-hidden rounded-[40px] p-6 shadow-card sm:p-8">
      <div className="pointer-events-none absolute right-0 top-0 h-36 w-36 rounded-full bg-white/55 blur-3xl" />
      <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-ink text-white shadow-card">
              <Wallet className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.24em] text-ink/45">Số dư khả dụng</p>
              <p className="mt-1 text-4xl font-black tracking-[-0.06em] sm:text-5xl">{displayBalance}</p>
            </div>
          </div>
          <div className="mt-5 flex flex-wrap gap-3 text-sm text-ink/65">
            <Badge variant="mint">Đã nạp {formatCurrency(totalDeposited)}</Badge>
            <Badge variant="glass">Đã chi {formatCurrency(totalSpent)}</Badge>
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button variant="primary" onClick={onDeposit}>Nạp tiền</Button>
          <Button variant="glass" onClick={onHistory}>Xem lịch sử</Button>
          <Button variant="ghost" size="icon" onClick={onToggleVisible} aria-label="Toggle balance visibility">
            {visible ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
          </Button>
        </div>
      </div>
    </div>
  );
}
