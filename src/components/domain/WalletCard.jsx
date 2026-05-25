import { QrCode, PlusCircle } from 'lucide-react';
import { Button } from '../common';

const formatMoney = (value) => `${Number(value).toLocaleString('vi-VN')}đ`;

export default function WalletCard({ balance = 0, onDeposit, recentTransaction, pendingDeposit = false }) {
  return (
    <div className="glass rounded-[2.25rem] p-6 shadow-card">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-ink/45">Ví SoftRent</p>
          <p className="mt-2 text-3xl font-black tracking-[-0.06em]">{formatMoney(balance)}</p>
          <p className="mt-2 text-sm text-ink/60">Số dư hiện có để thanh toán thuê đồ.</p>
        </div>
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/55 text-ink shadow-glass">
          <QrCode className="h-7 w-7" />
        </div>
      </div>
      {recentTransaction ? (
        <div className="mt-5 rounded-[1.5rem] bg-white/45 px-4 py-3 text-sm text-ink/65">
          Giao dịch gần nhất: {recentTransaction.description}
        </div>
      ) : null}
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <Button variant="primary" leftIcon={<PlusCircle className="h-4 w-4" />} loading={pendingDeposit} onClick={onDeposit}>
          Nạp tiền
        </Button>
        {pendingDeposit ? <span className="text-xs font-semibold uppercase tracking-[0.24em] text-ink/45">Đang chờ xử lý</span> : null}
      </div>
    </div>
  );
}
