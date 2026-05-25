import { Button, Badge } from '../common';
import { formatCurrency } from '../../utils/formatCurrency';

export default function OrderSummary({
  items = [],
  subtotal = 0,
  shippingFee = 0,
  depositTotal = 0,
  discount = 0,
  total = 0,
  onProceed,
  proceedLabel = 'Tiến hành thanh toán',
  disabled = false,
  note,
}) {
  return (
    <aside className="glass sticky top-28 rounded-[2rem] p-5 shadow-card">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-lg font-black tracking-[-0.04em]">Tóm tắt đơn thuê</h3>
        {note ? <Badge variant="glass">{note}</Badge> : null}
      </div>
      <div className="mt-5 space-y-3 text-sm text-ink/70">
        <div className="flex items-center justify-between"><span>Tạm tính</span><span>{formatCurrency(subtotal)}</span></div>
        <div className="flex items-center justify-between"><span>Phí vận chuyển</span><span>{formatCurrency(shippingFee)}</span></div>
        <div className="flex items-center justify-between"><span>Tiền cọc hoàn trả</span><span>{formatCurrency(depositTotal)}</span></div>
        <div className="flex items-center justify-between"><span>Giảm giá membership</span><span>-{formatCurrency(discount)}</span></div>
        <div className="flex items-center justify-between border-t border-white/35 pt-3 text-base font-bold text-ink">
          <span>Tổng thanh toán</span><span>{formatCurrency(total)}</span>
        </div>
      </div>
      <div className="mt-5">
        <Button variant="primary" className="w-full" onClick={onProceed} disabled={disabled}>{proceedLabel}</Button>
      </div>
      <div className="mt-4 rounded-[1.5rem] bg-white/45 p-4 text-sm text-ink/60">
        <p className="font-semibold text-ink">Sản phẩm trong đơn</p>
        <div className="mt-3 space-y-2">
          {items.map((item) => (
            <div key={item.productId} className="flex items-center justify-between gap-3">
              <span className="truncate">{item.product?.name}</span>
              <span>x{item.quantity || 1}</span>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}
