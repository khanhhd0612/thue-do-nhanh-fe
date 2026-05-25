import { useState } from 'react';
import { CheckCircle2, Copy } from 'lucide-react';
import { Modal, Button, Badge } from '../common';

export default function DepositQrModal({ isOpen, onClose, amountNeeded = 0, onConfirmDeposit }) {
  const [isProcessing, setIsProcessing] = useState(false);

  const handleConfirm = async () => {
    setIsProcessing(true);
    await Promise.resolve();
    await onConfirmDeposit?.();
    setIsProcessing(false);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Nạp tiền bằng QR" size="md">
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <Badge variant="mint">Đang chờ thanh toán...</Badge>
          <span className="text-sm font-semibold text-ink/65">Gợi ý nạp: {Number(amountNeeded).toLocaleString('vi-VN')}đ</span>
        </div>
        <div className="grid place-items-center rounded-[1.75rem] bg-white/45 p-6">
          <div className="grid h-56 w-56 place-items-center rounded-[1.5rem] border border-dashed border-ink/20 bg-white/70 text-center text-sm text-ink/45">
            QR placeholder
          </div>
        </div>
        <div className="rounded-[1.5rem] bg-white/45 p-4 text-sm text-ink/65">
          <p className="font-semibold text-ink">Nội dung chuyển khoản</p>
          <div className="mt-2 flex items-center justify-between gap-3 rounded-full bg-white/60 px-4 py-3">
            <span>SOFTRENT NAP TIEN</span>
            <button type="button" className="interactive-btn inline-flex items-center gap-2 rounded-full bg-ink px-3 py-2 text-xs font-semibold text-white">
              <Copy className="h-3.5 w-3.5" /> Copy
            </button>
          </div>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
          <Button variant="glass" onClick={onClose}>Đóng</Button>
          <Button variant="primary" onClick={handleConfirm} loading={isProcessing} leftIcon={<CheckCircle2 className="h-4 w-4" />}>
            Tôi đã chuyển khoản
          </Button>
        </div>
      </div>
    </Modal>
  );
}
