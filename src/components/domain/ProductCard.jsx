import { Heart, Eye, ShoppingBag, Shirt } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge, Button, Skeleton } from '../common';

const formatPrice = (value) => `${Number(value).toLocaleString('vi-VN')}đ`;

export default function ProductCard({
  product,
  onFavorite,
  onQuickView,
  onRent,
  isFavorite = false,
  variant = 'default',
  loading = false,
  to,
}) {
  if (loading) {
    return (
      <div className="glass product-card overflow-hidden rounded-[2rem] p-4 shadow-card">
        <Skeleton variant="product-card" />
        <div className="mt-4 space-y-3">
          <Skeleton variant="text" className="w-2/3" />
          <Skeleton variant="text" className="w-1/2" />
          <Skeleton variant="text" className="w-3/4" />
        </div>
      </div>
    );
  }

  if (!product) return null;

  const isHorizontal = variant === 'horizontal';
  const imageHeight = variant === 'compact' ? 'h-56' : isHorizontal ? 'h-full min-h-52' : 'h-72';

  const content = (
    <>
      <div className={`relative overflow-hidden ${isHorizontal ? 'md:w-5/12' : ''}`}>
        <div className={`relative overflow-hidden ${imageHeight}`}>
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-ink/10 to-transparent" />
          <div className="absolute left-4 top-4 flex items-center gap-2">
            {product.badge ? <Badge variant={product.badge === 'PRO' ? 'dark' : 'mint'}>{product.badge}</Badge> : null}
            {!product.isAvailable ? <Badge variant="danger">Hết hàng</Badge> : null}
          </div>
          <button
            type="button"
            onClick={onFavorite}
            className={`interactive-btn absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/55 backdrop-blur-md focus-visible:ring-2 focus-visible:ring-mint focus-visible:ring-offset-2 focus-visible:ring-offset-soft ${
              isFavorite ? 'bg-ink text-white shadow-card' : 'bg-white/55 text-ink hover:bg-white/80'
            }`}
            aria-label="Toggle favorite"
          >
            <Heart className={`h-5 w-5 ${isFavorite ? 'fill-current' : ''}`} />
          </button>
          <div className="absolute bottom-4 left-4 right-4 flex gap-2">
            <Button variant="glass" size="sm" className="flex-1" onClick={onQuickView} leftIcon={<Eye className="h-4 w-4" />}>
              Xem nhanh
            </Button>
            <Button
              variant={product.isAvailable ? 'primary' : 'ghost'}
              size="sm"
              className="flex-1"
              onClick={onRent}
              disabled={!product.isAvailable}
              leftIcon={<ShoppingBag className="h-4 w-4" />}
            >
              {product.isAvailable ? 'Thuê ngay' : 'Tạm hết'}
            </Button>
          </div>
        </div>
      </div>

      <div className={`p-5 ${isHorizontal ? 'md:flex-1 md:p-6' : ''}`}>
        <p className="text-xs font-bold uppercase tracking-[0.24em] text-ink/45">{product.category}</p>
        <h3 className="mt-2 text-lg font-black tracking-[-0.04em] text-ink">{product.name}</h3>
        <div className="mt-3 flex flex-wrap items-center gap-2 text-sm text-ink/60">
          <span className="rounded-full bg-white/55 px-3 py-1">{product.sizes?.join(' · ')}</span>
          <span className="rounded-full bg-white/55 px-3 py-1">{product.rentalDays} ngày</span>
          <span className="rounded-full bg-white/55 px-3 py-1">{formatPrice(product.rentalPrice)} / {product.rentalDays} ngày</span>
        </div>
        <p className="mt-4 text-sm leading-7 text-ink/65">
          Thiết kế nền tảng glass mềm mại, phù hợp thuê đi tiệc, chụp ảnh hoặc sự kiện ngắn ngày.
        </p>
        {variant !== 'compact' ? (
          <div className="mt-5 flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-ink/45">Giá thuê</p>
              <p className="text-xl font-black tracking-[-0.05em]">{formatPrice(product.rentalPrice)} <span className="text-sm font-semibold text-ink/55">/ {product.rentalDays} ngày</span></p>
            </div>
            <Shirt className="h-6 w-6 text-ink/30" />
          </div>
        ) : null}
      </div>
    </>
  );

  const classes = `glass product-card group overflow-hidden rounded-[2.25rem] border border-white/45 shadow-card ${isHorizontal ? 'md:flex' : ''}`;

  return to ? (
    <Link to={to} className={classes}>
      {content}
    </Link>
  ) : (
    <article className={classes}>{content}</article>
  );
}
