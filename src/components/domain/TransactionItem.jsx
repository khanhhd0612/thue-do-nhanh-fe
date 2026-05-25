import { ArrowDownLeft, ArrowUpRight, RefreshCw, CircleDot } from 'lucide-react';
import { Badge } from '../common';
import { formatCurrency } from '../../utils/formatCurrency';
import { formatDate } from '../../utils/formatDate';

const typeIcons = {
  deposit: ArrowDownLeft,
  payment: ArrowUpRight,
  refund: RefreshCw,
};

const statusStyles = {
  success: 'bg-emerald-100 text-emerald-700',
  pending: 'bg-amber-100 text-amber-700',
  failed: 'bg-red-100 text-red-700',
};

export default function TransactionItem({ transaction }) {
  if (!transaction) return null;
  const Icon = typeIcons[transaction.type] || CircleDot;

  return (
    <div className="glass flex items-center justify-between gap-4 rounded-[1.5rem] px-4 py-4 shadow-glass">
      <div className="flex items-start gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/60 text-ink">
          <Icon className="h-5 w-5" />
        </div>
        <div>
          <p className="text-sm font-semibold text-ink">{transaction.description}</p>
          <p className="mt-1 text-xs text-ink/50">{formatDate(transaction.createdAt)}</p>
          {transaction.referenceCode ? <p className="mt-1 text-[11px] uppercase tracking-[0.2em] text-ink/45">{transaction.referenceCode}</p> : null}
        </div>
      </div>
      <div className="text-right">
        <p className="text-sm font-bold">{formatCurrency(transaction.amount)}</p>
        <Badge className={`mt-2 ${statusStyles[transaction.status] || statusStyles.pending}`}>
          {transaction.status}
        </Badge>
      </div>
    </div>
  );
}
