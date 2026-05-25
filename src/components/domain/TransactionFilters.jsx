import { Badge } from '../common';

const typeFilters = [
  { label: 'Tất cả', value: 'all' },
  { label: 'Nạp tiền', value: 'deposit' },
  { label: 'Thanh toán', value: 'payment' },
  { label: 'Hoàn tiền', value: 'refund' },
];

const statusFilters = [
  { label: 'Tất cả', value: 'all' },
  { label: 'Thành công', value: 'success' },
  { label: 'Đang xử lý', value: 'pending' },
  { label: 'Thất bại', value: 'failed' },
];

export default function TransactionFilters({ type, status, onTypeChange, onStatusChange }) {
  return (
    <div className="grid gap-4 rounded-[2rem] bg-white/45 p-4">
      <div className="flex flex-wrap gap-2">
        {typeFilters.map((filter) => (
          <button key={filter.value} type="button" onClick={() => onTypeChange(filter.value)} className={`rounded-full px-4 py-2 text-sm font-semibold ${type === filter.value ? 'bg-ink text-white' : 'bg-white/55 text-ink'}`}>
            {filter.label}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        {statusFilters.map((filter) => (
          <button key={filter.value} type="button" onClick={() => onStatusChange(filter.value)} className={`rounded-full px-4 py-2 text-sm font-semibold ${status === filter.value ? 'bg-mint text-ink' : 'bg-white/55 text-ink'}`}>
            {filter.label}
          </button>
        ))}
      </div>
    </div>
  );
}
