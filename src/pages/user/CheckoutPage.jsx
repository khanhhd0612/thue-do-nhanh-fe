import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CreditCard, MapPin, Package2, QrCode } from 'lucide-react';
import { Input, Button } from '../../components/common';
import {
  CheckoutStepper,
  CheckoutSuccess,
  DepositQrModal,
  OrderSummary,
  WalletPaymentPanel,
} from '../../components/domain';
import useAuth from '../../hooks/useAuth';
import useCart from '../../hooks/useCart';
import useToast from '../../hooks/useToast';
import useWallet from '../../hooks/useWallet';
import { createRental } from '../../services/rental.service';
import { getErrorMessage } from '../../utils/errorHandler';

const initialAddress = { fullName: '', phone: '', address: '', note: '' };

const getDays = (start, end) => {
  if (!start || !end) return 0;
  const diff = new Date(end).getTime() - new Date(start).getTime();
  return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
};

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { items, subtotal, clearCart } = useCart();
  const { wallet, fetchWallet, createDeposit } = useWallet();
  const { success, error: toastError } = useToast();
  const [step, setStep] = useState(2);
  const [address, setAddress] = useState(initialAddress);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDepositOpen, setIsDepositOpen] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  useEffect(() => {
    setAddress((current) => ({
      ...current,
      fullName: current.fullName || `${user?.firstName || ''} ${user?.lastName || ''}`.trim(),
      phone: current.phone || user?.phone || '',
    }));
  }, [user]);

  useEffect(() => {
    fetchWallet?.();
  }, [fetchWallet]);

  const shippingFee = items.length ? 25000 : 0;
  const depositTotal = useMemo(() => items.reduce((sum, item) => sum + (item.product?.depositAmount || 0), 0), [items]);
  const discount = 0;
  const total = subtotal + shippingFee;
  const balance = wallet?.balance ?? wallet?.amount ?? 0;
  const sufficient = balance >= total;
  const canPay = items.length > 0 && address.fullName && address.phone && address.address && sufficient && !isSubmitting;

  const payload = useMemo(
    () => ({
      items: items.map((item) => ({
        productId: item.productId,
        size: item.rentalOptions?.size,
        startDate: item.rentalOptions?.pickupDate,
        endDate: item.rentalOptions?.returnDate,
      })),
      shippingAddress: {
        fullName: address.fullName,
        phone: address.phone,
        address: address.address,
        note: address.note,
      },
      paymentMethod: 'wallet',
    }),
    [items, address],
  );

  const handleDepositConfirmed = async () => {
    try {
      await createDeposit?.({ amount: Math.max(0, total - balance), note: 'Nạp ví SoftRent' });
      success('Nạp ví thành công (mock).');
      await fetchWallet?.();
      setIsDepositOpen(false);
    } catch (err) {
      toastError(getErrorMessage(err, 'Nạp tiền thất bại.'));
    }
  };

  const handleSubmit = async () => {
    if (!canPay) return;
    setIsSubmitting(true);
    try {
      const useRealApi = false; // TODO: bật khi backend createRental endpoint được xác nhận
      if (useRealApi) {
        await createRental(payload);
      } else {
        await Promise.resolve(payload);
      }
      clearCart();
      setConfirmedOrder({
        code: 'SR-20260525-001',
        pickupDate: items[0]?.rentalOptions?.pickupDate || '',
      });
      setStep(3);
      success('Đơn thuê đã được xác nhận.');
    } catch (err) {
      toastError(getErrorMessage(err, 'Tạo đơn thuê thất bại.'));
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!items.length) {
    return (
      <div className="glass rounded-[32px] p-10 text-center shadow-card">
        <h1 className="text-3xl font-black tracking-[-0.06em]">Giỏ thuê đang trống</h1>
        <p className="mt-3 text-sm text-ink/60">Vui lòng thêm sản phẩm vào giỏ trước khi thanh toán.</p>
        <Button variant="primary" className="mt-6" onClick={() => navigate('/products')}>
          Đi tới sản phẩm
        </Button>
      </div>
    );
  }

  if (step === 3 && confirmedOrder) {
    return (
      <div className="grid gap-6">
        <CheckoutStepper currentStep={3} />
        <CheckoutSuccess
          orderCode={confirmedOrder.code}
          onViewOrders={() => navigate('/my-rentals')}
          onContinue={() => navigate('/products')}
        />
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:gap-8">
      <CheckoutStepper currentStep={2} />

      <div className="grid gap-6 lg:grid-cols-[1fr_380px] xl:grid-cols-[1fr_420px]">
        <section className="grid gap-6">
          <div className="glass rounded-[32px] p-6 shadow-card">
            <div className="flex items-center gap-3">
              <MapPin className="h-5 w-5 text-ink/60" />
              <h2 className="text-xl font-black tracking-[-0.04em]">Thông tin nhận hàng</h2>
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <Input
                label="Họ tên"
                value={address.fullName}
                onChange={(e) => setAddress((s) => ({ ...s, fullName: e.target.value }))}
                placeholder="Nguyễn Văn A"
              />
              <Input
                label="Số điện thoại"
                value={address.phone}
                onChange={(e) => setAddress((s) => ({ ...s, phone: e.target.value }))}
                placeholder="09xxxxxxxx"
              />
              <Input
                className="sm:col-span-2"
                label="Địa chỉ"
                value={address.address}
                onChange={(e) => setAddress((s) => ({ ...s, address: e.target.value }))}
                placeholder="Số nhà, đường, phường, quận..."
              />
              <Input
                className="sm:col-span-2"
                label="Ghi chú"
                value={address.note}
                onChange={(e) => setAddress((s) => ({ ...s, note: e.target.value }))}
                placeholder="Ghi chú thêm cho đơn thuê"
              />
            </div>
          </div>

          <div className="glass rounded-[32px] p-6 shadow-card">
            <div className="flex items-center gap-3">
              <CreditCard className="h-5 w-5 text-ink/60" />
              <h2 className="text-xl font-black tracking-[-0.04em]">Phương thức thanh toán</h2>
            </div>
            <div className="mt-5">
              <WalletPaymentPanel balance={balance} amountDue={total} onDeposit={() => setIsDepositOpen(true)} />
            </div>
            <div className="mt-4 flex items-center gap-2 text-sm text-ink/60">
              <Package2 className="h-4 w-4" />
              <span>Thanh toán bằng ví nội bộ SoftRent.</span>
            </div>
          </div>
        </section>

        <aside className="grid gap-5">
          <OrderSummary
            items={items}
            subtotal={subtotal}
            shippingFee={shippingFee}
            depositTotal={depositTotal}
            discount={discount}
            total={total}
            onProceed={handleSubmit}
            proceedLabel={isSubmitting ? 'Đang xác nhận...' : 'Xác nhận thanh toán bằng ví'}
            disabled={!canPay}
            note={sufficient ? 'Đủ số dư' : 'Số dư không đủ'}
          />
          {!sufficient ? (
            <div className="glass rounded-[2rem] p-5 shadow-card">
              <div className="flex items-center gap-3">
                <QrCode className="h-5 w-5 text-ink/60" />
                <div>
                  <p className="font-bold">Số dư không đủ</p>
                  <p className="text-sm text-ink/60">Vui lòng nạp thêm ví bằng QR để hoàn tất đơn thuê.</p>
                </div>
              </div>
              <Button variant="glass" className="mt-4 w-full" onClick={() => setIsDepositOpen(true)}>
                Nạp tiền bằng QR
              </Button>
            </div>
          ) : null}
        </aside>
      </div>

      <DepositQrModal
        isOpen={isDepositOpen}
        onClose={() => setIsDepositOpen(false)}
        amountNeeded={Math.max(0, total - balance)}
        onConfirmDeposit={handleDepositConfirmed}
      />
    </div>
  );
}
