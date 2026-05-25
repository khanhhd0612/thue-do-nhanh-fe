import { Copy, RefreshCw, X, CheckCircle2, LoaderCircle } from 'lucide-react';
import { Badge, Button } from '../common';
import { formatCurrency } from '../../utils/formatCurrency';
import { formatDate } from '../../utils/formatDate';

export default function QrDepositCard({ deposit, onCopy, onClose, onNew, onMockSuccess }) {
  if (!deposit) return null;
  const status = deposit.status || 'pending';

  return (
    <div className="glass rounded-[32px] p-6 shadow-card">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-xl font-black tracking-[-0.04em]">QR nạp tiền</h3>
        <Badge variant={status === 'success' ? 'success' : status === 'failed' ? 'danger' : 'warning'}>
          {status === 'success' ? 'Nạp tiền thành công' : status === 'failed' ? 'Giao dịch hết hạn' : 'Đang chờ thanh toán'}
        </Badge>
      </div>
      <div className="mt-5 grid gap-5 lg:grid-cols-[180px_1fr]">
        <div className="grid place-items-center rounded-[1.75rem] bg-white/50 p-4">
          <div className="grid h-40 w-40 place-items-center rounded-[1.5rem] border border-dashed border-ink/20 bg-white/75 text-sm text-ink/45">
            QR placeholder
          </div>
        </div>
        <div className="space-y-3 text-sm text-ink/70">
          <p><span className="font-semibold text-ink">Số tiền nạp:</span> {formatCurrency(deposit.amount || 0)}</p>
          <p><span className="font-semibold text-ink">Nội dung:</span> {deposit.transferContent || 'SOFTRENT NAP TIEN'}</p>
          <p><span className="font-semibold text-ink">Ngân hàng:</span> {deposit.bankName || 'SePay / Bank placeholder'}</p>
          <p><span className="font-semibold text-ink">Tài khoản:</span> {deposit.accountNumber || '•••• •••• ••••'}</p>
          <p><span className="font-semibold text-ink">Mã giao dịch:</span> {deposit.referenceCode || deposit.id || 'DEP-0001'}</p>
          {deposit.expiresAt ? <p><span className="font-semibold text-ink">Hết hạn:</span> {formatDate(deposit.expiresAt)}</p> : null}
          {status === 'pending' ? (
            <div className="flex items-center gap-2 text-ink/60">
              <LoaderCircle className="h-4 w-4 animate-spin" />
              <span>Đang chờ thanh toán...</span>
            </div>
          ) : null}
        </div>
      </div>
      <div className="mt-5 flex flex-wrap gap-3">
        <Button variant="glass" onClick={() => onCopy?.(deposit)}>Sao chép nội dung chuyển khoản</Button>
        <Button variant="ghost" onClick={onClose} leftIcon={<X className="h-4 w-4" />}>Đóng</Button>
        <Button variant="glass" onClick={onNew} leftIcon={<RefreshCw className="h-4 w-4" />}>Tạo QR mới</Button>
        {deposit.isMock ? <Button variant="mint" onClick={onMockSuccess} leftIcon={<CheckCircle2 className="h-4 w-4" />}>Mô phỏng thanh toán thành công</Button> : null}
      </div>
    </div>
  );
}
