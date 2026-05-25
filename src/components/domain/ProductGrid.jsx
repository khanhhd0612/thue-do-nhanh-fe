import { SearchX } from 'lucide-react';
import ProductCard from './ProductCard';

const columnsMap = {
  1: 'grid-cols-1',
  2: 'sm:grid-cols-2',
  3: 'lg:grid-cols-3',
  4: 'xl:grid-cols-4',
};

export default function ProductGrid({
  products = [],
  loading = false,
  emptyMessage = 'Không tìm thấy sản phẩm phù hợp.',
  columns = 3,
  onFavorite,
  onQuickView,
  onRent,
  isFavorite,
}) {
  if (!loading && products.length === 0) {
    return (
      <div className="glass rounded-[2rem] p-10 text-center shadow-card">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white/60 text-ink">
          <SearchX className="h-8 w-8" />
        </div>
        <div className="mt-4">
          <p className="text-lg font-bold">{emptyMessage}</p>
          <p className="mt-2 text-sm text-ink/60">Thử đổi bộ lọc hoặc từ khóa tìm kiếm khác.</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`grid gap-5 ${columnsMap[columns] || columnsMap[3]}`}>
      {loading
        ? Array.from({ length: columns * 2 }).map((_, index) => <ProductCard key={index} loading />)
        : products.map((product, index) => (
            <div key={product.id} data-reveal className="reveal reveal-up" style={{ '--delay': `${index * 70}ms` }}>
              <ProductCard
                product={product}
                onFavorite={onFavorite}
                onQuickView={onQuickView}
                onRent={onRent}
                isFavorite={typeof isFavorite === 'function' ? isFavorite(product.id) : false}
                to={`/products/${product.id}`}
              />
            </div>
          ))}
    </div>
  );
}
