import { Badge, Button } from '../common';
import { formatCurrency } from '../../utils/formatCurrency';

export default function WalletPaymentPanel({ balance = 0, amountDue = 0, onDeposit }) {
  const sufficient = balance >= amountDue;

  return (
    <div className="glass rounded-[2rem] p-5 shadow-card">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-lg font-black tracking-[-0.04em]">Ví SoftRent</h3>
        <Badge variant={sufficient ? 'success' : 'warning'}>{sufficient ? 'Đủ số dư để thanh toán' : 'Số dư không đủ'}</Badge>
      </div>
      <div className="mt-4 grid gap-3 rounded-[1.5rem] bg-white/45 p-4 text-sm text-ink/70">
        <div className="flex items-center justify-between"><span>Số dư hiện tại</span><span className="font-semibold">{formatCurrency(balance)}</span></div>
        <div className="flex items-center justify-between"><span>Tổng cần thanh toán</span><span className="font-semibold">{formatCurrency(amountDue)}</span></div>
      </div>
      {!sufficient ? (
        <Button variant="glass" className="mt-4 w-full" onClick={onDeposit}>Nạp tiền bằng QR</Button>
      ) : null}
    </div>
  );
}
