import { Edit3, Trash2 } from 'lucide-react';
import { Button, Badge } from '../common';
import { formatCurrency } from '../../utils/formatCurrency';

export default function CartItem({ item, onEdit, onRemove }) {
  if (!item) return null;
  const { product, rentalOptions = {} } = item;

  return (
    <article className="glass product-card overflow-hidden rounded-[2rem] shadow-card">
      <div className="grid gap-4 p-4 sm:grid-cols-[160px_1fr] sm:p-5">
        <div className="overflow-hidden rounded-[1.5rem]">
          <img src={product.image || product.images?.[0]} alt={product.name} className="h-44 w-full object-cover" />
        </div>
        <div className="flex flex-col justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="glass">{product.category}</Badge>
              {product.badge ? <Badge variant="mint">{product.badge}</Badge> : null}
            </div>
            <h3 className="mt-2 text-xl font-black tracking-[-0.04em]">{product.name}</h3>
            <div className="mt-3 grid gap-2 text-sm text-ink/65 sm:grid-cols-2">
              <p><span className="font-semibold text-ink">Size:</span> {rentalOptions.size || '—'}</p>
              <p><span className="font-semibold text-ink">Ngày nhận:</span> {rentalOptions.pickupDate || '—'}</p>
              <p><span className="font-semibold text-ink">Ngày trả:</span> {rentalOptions.returnDate || '—'}</p>
              <p><span className="font-semibold text-ink">Số ngày:</span> {rentalOptions.durationDays || product.rentalDays || 0}</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm text-ink/55">Giá thuê</p>
              <p className="text-xl font-black tracking-[-0.05em]">{formatCurrency(product.rentalPrice)} / {product.rentalDays} ngày</p>
              <p className="text-sm text-ink/60">Tiền cọc: {formatCurrency(product.depositAmount || 0)}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button variant="glass" size="sm" onClick={() => onEdit?.(item)} leftIcon={<Edit3 className="h-4 w-4" />}>
                Chỉnh sửa
              </Button>
              <Button variant="ghost" size="sm" onClick={() => onRemove?.(product.id)} leftIcon={<Trash2 className="h-4 w-4" />}>
                Xóa
              </Button>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
