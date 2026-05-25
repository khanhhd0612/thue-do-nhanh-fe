import { useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Camera, Search, Filter, SearchX, Shirt } from 'lucide-react';
import { Badge, Button, Input } from '../../components/common';
import { FilterDrawer, ProductFilters, ProductGrid, ProductSort } from '../../components/domain';
import { SectionHeader } from '../../components/layout';
import useDebounce from '../../hooks/useDebounce';
import useScrollReveal from '../../hooks/useScrollReveal';
import { MOCK_PRODUCTS } from '../../constants/mock.constants';
import { getErrorMessage } from '../../utils/errorHandler';
import { useProductFilters } from '../../hooks/useProductFilters';

const trendingTags = [
  { label: 'Trending', value: 'trending' },
  { label: 'Mới nhất', value: 'newest' },
  { label: 'Váy dự tiệc', value: 'váy-dự-tiệc' },
  { label: 'Áo dài', value: 'áo-dài' },
  { label: 'Streetwear', value: 'streetwear' },
  { label: 'Suit', value: 'suit' },
  { label: 'Du lịch', value: 'du-lich' },
];

function updateSearchParams(searchParams, key, value) {
  const next = new URLSearchParams(searchParams);
  if (!value) {
    next.delete(key);
  } else {
    next.set(key, value);
  }
  return next;
}

function toggleMultiValue(searchParams, key, value) {
  const next = new URLSearchParams(searchParams);
  const values = next.getAll(key);
  const exists = values.includes(value);
  next.delete(key);
  const nextValues = exists ? values.filter((item) => item !== value) : [...values, value];
  nextValues.forEach((item) => next.append(key, item));
  return next;
}

export default function ProductsPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchValue, setSearchValue] = useState(searchParams.get('search') || '');
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);
  const [error] = useState(null);
  const isLoading = false;

  useScrollReveal();

  const debouncedSearch = useDebounce(searchValue, 300);
  const { filters, filteredProducts } = useProductFilters(searchParams);
  const featuredProducts = useMemo(() => MOCK_PRODUCTS, []);
  const visibleProducts = filteredProducts.length ? filteredProducts : featuredProducts.filter(() => true);
  const count = visibleProducts.length;

  const applySearch = (value) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set('search', value);
    else next.delete('search');
    setSearchParams(next, { replace: true });
  };

  const clearAllFilters = () => {
    setSearchParams(new URLSearchParams(), { replace: true });
    setSearchValue('');
  };

  const handleToggle = (key, value, multiple = true) => {
    const next = multiple ? toggleMultiValue(searchParams, key, value) : updateSearchParams(searchParams, key, value);
    setSearchParams(next, { replace: true });
  };

  const handleTagClick = (tag) => {
    if (tag.value === 'trending') {
      const next = new URLSearchParams(searchParams);
      next.delete('tag');
      next.set('sort', 'popular');
      setSearchParams(next, { replace: true });
      return;
    }
    if (tag.value === 'newest') {
      const next = new URLSearchParams(searchParams);
      next.set('sort', 'newest');
      setSearchParams(next, { replace: true });
      return;
    }
    const next = new URLSearchParams(searchParams);
    next.set('tag', tag.value);
    setSearchParams(next, { replace: true });
  };

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    applySearch(searchValue.trim());
  };

  const searchInputValue = searchParams.get('search') || searchValue;

  return (
    <div className="grid gap-6 lg:gap-8">
      <section data-reveal className="reveal reveal-up glass relative overflow-hidden rounded-[48px] border border-white/60 p-6 shadow-card sm:p-8 lg:p-10">
        <div className="pointer-events-none absolute left-0 top-0 h-32 w-32 rounded-full bg-white/65 blur-3xl" />
        <div className="pointer-events-none absolute right-[-30px] top-[14%] h-48 w-48 rounded-full bg-mint/35 blur-3xl" />
        <SectionHeader
          eyebrow="KHÁM PHÁ TỦ ĐỒ"
          title="Tìm outfit phù hợp với bạn"
          description="Duyệt toàn bộ outfit, tìm theo từ khóa, lọc theo dịp, size, mức giá và trạng thái sẵn sàng thuê ngay."
        />

        <div className="mt-6 grid gap-3 lg:grid-cols-[1fr_auto_auto] lg:items-end">
          <Input
            value={searchInputValue}
            onChange={(event) => setSearchValue(event.target.value)}
            onBlur={() => applySearch(debouncedSearch.trim())}
            placeholder="Bạn đang tìm outfit nào?"
            leftIcon={<Search className="h-4 w-4" />}
            className="mb-0"
            inputClassName="text-base"
          />
          <Button variant="primary" onClick={() => applySearch(searchValue.trim())} leftIcon={<Search className="h-4 w-4" />}>
            Tìm kiếm
          </Button>
          <Button variant="glass" onClick={() => navigate('/image-search')} leftIcon={<Camera className="h-4 w-4" />}>
            Tìm bằng ảnh
          </Button>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {trendingTags.map((tag) => {
            const active = searchParams.get('tag') === tag.value || (tag.value === 'newest' && searchParams.get('sort') === 'newest') || (tag.value === 'trending' && !searchParams.get('tag') && searchParams.get('sort') !== 'newest');
            return (
              <button
                key={tag.value}
                type="button"
                onClick={() => handleTagClick(tag)}
                className={`interactive-btn rounded-full px-4 py-2 text-sm font-semibold transition ${active ? 'bg-ink text-white shadow-card' : 'bg-white/55 text-ink hover:bg-white/80'}`}
              >
                {tag.label}
              </button>
            );
          })}
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-[320px_1fr] xl:gap-8">
        <div data-reveal className="reveal reveal-left hidden lg:block">
          <div className="sticky top-28">
            <ProductFilters
              filters={filters}
              onToggle={handleToggle}
              onClear={clearAllFilters}
            />
          </div>
        </div>

        <div className="grid gap-5">
          <div data-reveal className="reveal reveal-up glass flex flex-col gap-4 rounded-[32px] p-5 shadow-card sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.24em] text-ink/45">Kết quả</p>
              <p className="mt-1 text-xl font-black tracking-[-0.04em]">Tìm thấy {count} outfit</p>
            </div>
            <div className="flex items-center gap-3">
              <ProductSort
                value={searchParams.get('sort') || 'popular'}
                onChange={(value) => {
                  const next = updateSearchParams(searchParams, 'sort', value);
                  setSearchParams(next, { replace: true });
                }}
              />
              <Button variant="glass" className="lg:hidden" onClick={() => setIsFilterDrawerOpen(true)} leftIcon={<Filter className="h-4 w-4" />}>
                Bộ lọc
              </Button>
            </div>
          </div>

          {error ? (
            <div className="glass rounded-[32px] p-6 shadow-card">
              <p className="text-lg font-bold">Đã xảy ra lỗi</p>
              <p className="mt-2 text-sm text-ink/60">{getErrorMessage(error)}</p>
              <Button variant="primary" className="mt-5" onClick={() => window.location.reload()}>
                Thử lại
              </Button>
            </div>
          ) : null}

          {isLoading ? (
            <ProductGrid products={[]} loading columns={3} />
          ) : visibleProducts.length === 0 ? (
            <div className="glass rounded-[32px] p-10 text-center shadow-card">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white/60 text-ink">
                <SearchX className="h-8 w-8" />
              </div>
              <p className="mt-4 text-xl font-bold">Không tìm thấy outfit phù hợp</p>
              <p className="mt-2 text-sm text-ink/60">Hãy thử xóa bớt bộ lọc hoặc đổi từ khóa tìm kiếm.</p>
              <Button variant="glass" className="mt-5" onClick={clearAllFilters} leftIcon={<Shirt className="h-4 w-4" />}>
                Xóa bộ lọc
              </Button>
            </div>
          ) : (
            <div className="grid gap-4">
              <ProductGrid products={visibleProducts} columns={3} />
            </div>
          )}
        </div>
      </div>

      <FilterDrawer
        isOpen={isFilterDrawerOpen}
        onClose={() => setIsFilterDrawerOpen(false)}
        filters={filters}
        onToggle={handleToggle}
        onClear={clearAllFilters}
      />
    </div>
  );
}
