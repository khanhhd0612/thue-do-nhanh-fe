import { formatCurrency } from '../../utils/formatCurrency';

export default function WalletStats({ totalDeposited = 0, totalSpent = 0, pendingCount = 0 }) {
  const stats = [
    { label: 'Tổng nạp', value: formatCurrency(totalDeposited) },
    { label: 'Tổng chi', value: formatCurrency(totalSpent) },
    { label: 'Đang chờ', value: String(pendingCount) },
  ];

  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {stats.map((stat) => (
        <div key={stat.label} className="glass rounded-[1.75rem] p-4 shadow-glass">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-ink/45">{stat.label}</p>
          <p className="mt-2 text-xl font-black tracking-[-0.05em]">{stat.value}</p>
        </div>
      ))}
    </div>
  );
}
