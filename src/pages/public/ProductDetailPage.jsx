import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Heart, Sparkles, ShoppingBag, Star } from 'lucide-react';
import { Badge, Button, Modal, Skeleton } from '../../components/common';
import { PlanCard, ProductGrid, ProductGallery, PolicyAccordion, RentalDatePicker, RentalSummary, SizeSelector } from '../../components/domain';
import { MOCK_PLANS, MOCK_PRODUCTS } from '../../constants/mock.constants';
import useCart from '../../hooks/useCart';
import useScrollReveal from '../../hooks/useScrollReveal';
import useToast from '../../hooks/useToast';
import { formatCurrency } from '../../utils/formatCurrency';

function daysBetween(start, end) {
  if (!start || !end) return 0;
  const startDate = new Date(start);
  const endDate = new Date(end);
  return Math.max(0, Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)));
}

export default function ProductDetailPage() {
  const { productId } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const { success, error: toastError } = useToast();
  useScrollReveal();

  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState('M');
  const [pickupDate, setPickupDate] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  useEffect(() => {
    let mounted = true;
    setIsLoading(true);
    const found = MOCK_PRODUCTS.find((item) => item.id === productId) || null;
    window.setTimeout(() => {
      if (!mounted) return;
      setProduct(found);
      setIsLoading(false);
    }, 150);
    return () => {
      mounted = false;
    };
  }, [productId]);

  const availableSizes = product?.availableSizes || [];
  const minDate = new Date().toISOString().split('T')[0];
  const durationDays = useMemo(() => daysBetween(pickupDate, returnDate) || product?.rentalDays || 0, [pickupDate, returnDate, product?.rentalDays]);
  const subtotal = useMemo(() => (product ? product.rentalPrice * Math.max(1, durationDays) : 0), [product, durationDays]);
  const invalidDates = pickupDate && returnDate && new Date(returnDate) <= new Date(pickupDate);

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return (product.relatedProducts || []).map((id) => MOCK_PRODUCTS.find((item) => item.id === id)).filter(Boolean);
  }, [product]);

  const stylingSuggestions = useMemo(() => (product?.stylingSuggestions || []).slice(0, 4), [product]);

  const handleAddToCart = () => {
    if (!product) return;
    if (!selectedSize) return toastError('Vui lòng chọn size trước khi thêm vào giỏ.');
    if (!pickupDate || !returnDate || invalidDates) return toastError('Vui lòng chọn ngày thuê hợp lệ.');
    addItem(product, { size: selectedSize, pickupDate, returnDate, durationDays });
    success('Đã thêm vào giỏ hàng.');
  };

  const handleRentNow = () => {
    handleAddToCart();
    navigate('/checkout');
  };

  if (isLoading) {
    return (
      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="glass rounded-[32px] p-5 shadow-card">
          <Skeleton variant="product-card" className="h-[500px]" />
        </div>
        <div className="glass rounded-[32px] p-6 shadow-card">
          <Skeleton variant="text" className="w-1/3" />
          <Skeleton variant="text" className="mt-3 w-3/4" />
          <Skeleton variant="text" className="mt-6 w-full" />
          <Skeleton variant="rectangle" className="mt-5 h-12 w-full rounded-full" />
          <Skeleton variant="rectangle" className="mt-3 h-12 w-full rounded-full" />
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="glass rounded-[32px] p-10 text-center shadow-card">
        <h1 className="text-3xl font-black tracking-[-0.06em]">Không tìm thấy sản phẩm</h1>
        <p className="mt-3 text-sm text-ink/60">Sản phẩm có thể đã bị xóa hoặc đường dẫn không còn hợp lệ.</p>
        <Button variant="primary" className="mt-6" onClick={() => navigate('/products')} leftIcon={<ArrowLeft className="h-4 w-4" />}>
          Quay lại sản phẩm
        </Button>
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:gap-8">
      <nav className="flex flex-wrap items-center gap-2 text-sm text-ink/55">
        <Link to="/" className="transition hover:text-ink">Trang chủ</Link>
        <span>/</span>
        <Link to="/products" className="transition hover:text-ink">Sản phẩm</Link>
        <span>/</span>
        <span className="font-semibold text-ink">{product.name}</span>
      </nav>

      <div className="grid gap-6 lg:grid-cols-[1.08fr_0.92fr] lg:items-start">
        <section data-reveal className="reveal reveal-up grid gap-5">
          <ProductGallery images={product.images} title={product.name} />
          <div className="glass rounded-[32px] p-6 shadow-card">
            <h2 className="text-xl font-bold">Phối cùng outfit này</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {stylingSuggestions.map((item, index) => (
                <div key={item} className="glass-soft rounded-[1.75rem] border border-white/50 p-4">
                  <p className="text-xs font-bold uppercase tracking-[0.22em] text-ink/45">Gợi ý {index + 1}</p>
                  <p className="mt-2 text-sm font-semibold">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <aside data-reveal className="reveal reveal-left lg:sticky lg:top-28">
          <div className="glass rounded-[32px] p-6 shadow-card">
            <div className="flex items-center justify-between gap-3">
              <Badge variant={product.badge === 'HOT' ? 'mint' : product.badge === 'NEW' ? 'glass' : 'dark'}>{product.badge}</Badge>
              <button type="button" className="interactive-btn inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/55 text-ink hover:bg-white/80" aria-label="Favorite">
                <Heart className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-4 text-xs font-bold uppercase tracking-[0.24em] text-ink/45">{product.category}</p>
            <h1 className="mt-2 text-3xl font-black tracking-[-0.06em] sm:text-4xl">{product.name}</h1>

            <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-ink/65">
              <div className="flex items-center gap-2 rounded-full bg-white/45 px-3 py-2">
                <Star className="h-4 w-4 text-amber-500" />
                <span className="font-semibold">{product.rating}</span>
                <span>({product.reviewCount} đánh giá)</span>
              </div>
            </div>

            <div className="mt-5 rounded-[1.75rem] bg-white/45 p-4">
              <p className="text-sm text-ink/60">Giá thuê</p>
              <p className="mt-1 text-3xl font-black tracking-[-0.06em]">{formatCurrency(product.rentalPrice)} <span className="text-sm font-semibold text-ink/55">/ {product.rentalDays} ngày</span></p>
              <p className="mt-2 text-sm text-ink/60">Cọc hoàn trả: {formatCurrency(product.depositAmount)}</p>
            </div>

            <p className="mt-5 text-sm leading-7 text-ink/65">{product.description}</p>

            <div className="mt-5 grid gap-3 text-sm text-ink/70 sm:grid-cols-2">
              <div className="rounded-[1.4rem] bg-white/45 p-4"><span className="block text-ink/45">Chất liệu</span>{product.material}</div>
              <div className="rounded-[1.4rem] bg-white/45 p-4"><span className="block text-ink/45">Màu sắc</span>{product.color}</div>
              <div className="rounded-[1.4rem] bg-white/45 p-4"><span className="block text-ink/45">Tình trạng</span>{product.condition}</div>
              <div className="rounded-[1.4rem] bg-white/45 p-4"><span className="block text-ink/45">Sẵn sàng</span>{product.isAvailable ? 'Có' : 'Hết hàng'}</div>
            </div>

            <div className="mt-6 space-y-3">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-semibold">Chọn size</p>
                <button type="button" onClick={() => setSizeGuideOpen(true)} className="text-sm font-semibold text-ink/55 hover:text-ink">
                  Hướng dẫn chọn size
                </button>
              </div>
              <SizeSelector sizes={product.sizes} availableSizes={availableSizes} value={selectedSize} onChange={setSelectedSize} />
            </div>

            <div className="mt-6 space-y-3">
              <p className="text-sm font-semibold">Thời gian thuê</p>
              <RentalDatePicker
                pickupDate={pickupDate}
                returnDate={returnDate}
                onPickupChange={setPickupDate}
                onReturnChange={setReturnDate}
                minDate={minDate}
              />
              {invalidDates ? <p className="text-xs font-semibold text-red-600">Ngày trả phải sau ngày nhận.</p> : null}
              <RentalSummary durationDays={durationDays} subtotal={subtotal} depositAmount={product.depositAmount} />
              <p className="text-xs text-ink/50">Kiểm tra availability backend sẽ được nối ở bước sau.</p>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <Button variant="primary" onClick={handleAddToCart} leftIcon={<ShoppingBag className="h-4 w-4" />}>
                Thêm vào giỏ
              </Button>
              <Button variant="mint" onClick={handleRentNow} rightIcon={<ArrowRight className="h-4 w-4" />}>
                Thuê ngay
              </Button>
              <Button variant="glass" className="sm:col-span-2" onClick={() => navigate(`/ai-styling?productId=${product.id}`)} leftIcon={<Sparkles className="h-4 w-4" />}>
                Thử outfit bằng AI
              </Button>
            </div>
          </div>
        </aside>
      </div>

      <section data-reveal className="reveal reveal-up glass rounded-[32px] p-6 shadow-card">
        <h2 className="text-xl font-bold">Chính sách thuê</h2>
        <div className="mt-4">
          <PolicyAccordion />
        </div>
      </section>

      <section data-reveal className="reveal reveal-up space-y-5">
        <SectionHeading title="Bạn cũng có thể thích" />
        <ProductGrid products={relatedProducts} columns={4} />
      </section>

      <section data-reveal className="reveal reveal-up glass rounded-[32px] p-6 shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.24em] text-ink/45">Similar styles</p>
            <h2 className="mt-2 text-2xl font-black tracking-[-0.05em]">Outfit tương tự</h2>
          </div>
          <Button variant="glass" onClick={() => navigate('/products')}>
            Xem thêm sản phẩm
          </Button>
        </div>
        <div className="mt-5 grid gap-5 lg:grid-cols-3">
          {MOCK_PLANS.slice(0, 3).map((plan) => (
            <PlanCard key={plan.id} plan={plan} currentPlan="free" />
          ))}
        </div>
      </section>

      <Modal isOpen={sizeGuideOpen} onClose={() => setSizeGuideOpen(false)} title="Hướng dẫn chọn size" size="md">
        <div className="space-y-3 text-sm leading-7 text-ink/65">
          <p>Đây là modal placeholder cho bảng size guide. Có thể cập nhật theo thông số backend sau.</p>
          <p>Hiện tại bạn có thể dựa vào size hiện có và đánh dấu size khả dụng trong UI.</p>
        </div>
      </Modal>
    </div>
  );
}

function SectionHeading({ title }) {
  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-[0.28em] text-ink/45">Gợi ý</p>
      <h2 className="mt-2 text-2xl font-black tracking-[-0.05em]">{title}</h2>
    </div>
  );
}
