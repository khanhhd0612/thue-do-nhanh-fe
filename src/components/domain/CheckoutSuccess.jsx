import { CheckCircle2 } from 'lucide-react';
import { Button } from '../common';

export default function CheckoutSuccess({ orderCode = 'SR-20260525-001', onViewOrders, onContinue }) {
  return (
    <div className="glass rounded-[32px] p-8 text-center shadow-card">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-mint text-ink shadow-card">
        <CheckCircle2 className="h-8 w-8" />
      </div>
      <h2 className="mt-5 text-3xl font-black tracking-[-0.06em]">Đơn thuê đã được xác nhận</h2>
      <p className="mt-3 text-sm text-ink/60">Mã đơn: <span className="font-semibold text-ink">{orderCode}</span></p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
        <Button variant="primary" onClick={onViewOrders}>Xem đơn thuê</Button>
        <Button variant="glass" onClick={onContinue}>Tiếp tục khám phá</Button>
      </div>
    </div>
  );
}
