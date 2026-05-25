import { useNavigate } from 'react-router-dom';
import { ShoppingBag, ArrowRight } from 'lucide-react';
import { Badge, Button } from '../../components/common';
import { CartItem, OrderSummary, CheckoutStepper } from '../../components/domain';
import useAuth from '../../hooks/useAuth';
import useCart from '../../hooks/useCart';
import useToast from '../../hooks/useToast';
import { formatCurrency } from '../../utils/formatCurrency';

export default function CartPage() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { items, subtotal, removeItem, updateItem, clearCart } = useCart();
  const { success } = useToast();

  const shippingFee = items.length ? 25000 : 0;
  const depositTotal = items.reduce((sum, item) => sum + (item.product?.depositAmount || 0), 0);
  const discount = 0;
  const total = subtotal + shippingFee;

  const handleProceed = () => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: '/checkout' } });
      return;
    }
    navigate('/checkout');
  };

  const handleRemove = (productId) => {
    removeItem(productId);
    success('Đã xóa sản phẩm khỏi giỏ thuê.');
  };

  if (!items.length) {
    return (
      <div className="grid gap-6">
        <CheckoutStepper currentStep={1} />
        <div className="glass rounded-[32px] p-10 text-center shadow-card">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white/60 text-ink">
            <ShoppingBag className="h-8 w-8" />
          </div>
          <h1 className="mt-5 text-3xl font-black tracking-[-0.06em]">Giỏ thuê của bạn đang trống</h1>
          <p className="mt-3 text-sm text-ink/60">Hãy khám phá outfit phù hợp và thêm vào giỏ để bắt đầu hành trình thuê đồ.</p>
          <Button variant="primary" className="mt-6" onClick={() => navigate('/products')} rightIcon={<ArrowRight className="h-4 w-4" />}>
            Đi tới sản phẩm
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:gap-8">
      <CheckoutStepper currentStep={1} />
      <div className="grid gap-6 lg:grid-cols-[1fr_360px] xl:grid-cols-[1fr_400px]">
        <section className="grid gap-4">
          <div className="glass rounded-[32px] p-6 shadow-card">
            <Badge variant="mint">GIỎ THUÊ</Badge>
            <h1 className="mt-4 text-4xl font-black tracking-[-0.06em]">Outfit bạn đã chọn</h1>
            <p className="mt-3 text-sm leading-7 text-ink/65">Kiểm tra size, ngày thuê và tổng chi phí trước khi sang bước thanh toán.</p>
          </div>

          <div className="grid gap-4">
            {items.map((item, index) => (
              <div key={item.productId} data-reveal className="reveal reveal-up" style={{ '--delay': `${index * 80}ms` }}>
                <CartItem
                  item={item}
                  onEdit={(selectedItem) => updateItem(selectedItem.productId, { ...selectedItem.rentalOptions, size: selectedItem.rentalOptions.size })}
                  onRemove={handleRemove}
                />
              </div>
            ))}
          </div>
        </section>

        <div className="lg:sticky lg:top-28 h-fit">
          <OrderSummary
            items={items}
            subtotal={subtotal}
            shippingFee={shippingFee}
            depositTotal={depositTotal}
            discount={discount}
            total={total}
            onProceed={handleProceed}
            proceedLabel="Tiến hành thanh toán"
            note={`${items.length} sản phẩm`}
          />
        </div>
      </div>
    </div>
  );
}
