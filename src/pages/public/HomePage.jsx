import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Camera, Sparkles, Wand2 } from 'lucide-react';
import { Badge, Button } from '../../components/common';
import { HeroSearch, OccasionCard, PlanCard, ProductGrid } from '../../components/domain';
import { SectionHeader } from '../../components/layout';
import useScrollReveal from '../../hooks/useScrollReveal';
import { MOCK_OCCASIONS, MOCK_PLANS, MOCK_PRODUCTS } from '../../constants/mock.constants';
import { getFeaturedProducts } from '../../services/product.service';
import { getErrorMessage } from '../../utils/errorHandler';

const quickTags = [
  { label: 'Váy dự tiệc', category: 'váy-dự-tiệc' },
  { label: 'Streetwear', category: 'streetwear' },
  { label: 'Suit & Blazer', category: 'suit-blazer' },
  { label: 'Du lịch', category: 'du-lich' },
  { label: 'Tìm bằng ảnh', imageSearch: true },
];

const fallbackProducts = MOCK_PRODUCTS.slice(0, 4);

export default function HomePage() {
  const navigate = useNavigate();
  const [searchValue, setSearchValue] = useState('');
  const [featuredProducts, setFeaturedProducts] = useState(fallbackProducts);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useScrollReveal();

  useEffect(() => {
    let mounted = true;
    const loadFeatured = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const data = await getFeaturedProducts();
        const items = Array.isArray(data?.items) ? data.items : Array.isArray(data) ? data : null;
        if (mounted && items?.length) {
          setFeaturedProducts(items.slice(0, 4));
        } else if (mounted) {
          setFeaturedProducts([]);
        }
      } catch (err) {
        if (mounted) {
          setError(getErrorMessage(err, 'Không tải được sản phẩm nổi bật.'));
          setFeaturedProducts(fallbackProducts);
        }
      } finally {
        if (mounted) setIsLoading(false);
      }
    };

    loadFeatured();
    return () => {
      mounted = false;
    };
  }, []);

  const featuredEmpty = !isLoading && featuredProducts.length === 0;
  const featuredTitle = useMemo(() => 'Outfit đang hot', []);

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    const keyword = searchValue.trim();
    const query = keyword ? `?search=${encodeURIComponent(keyword)}` : '';
    navigate(`/products${query}`);
  };

  const handleQuickTagClick = (tag) => {
    if (tag.imageSearch) {
      navigate('/image-search');
      return;
    }
    navigate(`/products?category=${encodeURIComponent(tag.category)}`);
  };

  return (
    <div className="grid gap-8 lg:gap-10">
      <section data-reveal className="reveal reveal-up hero-banner glass relative overflow-hidden rounded-[48px] border border-white/60 p-6 shadow-card sm:p-8 lg:p-10">
        <div className="pointer-events-none absolute left-0 top-0 h-40 w-40 rounded-full bg-white/65 blur-3xl" />
        <div className="pointer-events-none absolute right-[-40px] top-[12%] h-56 w-56 rounded-full bg-white/55 blur-3xl" />
        <div className="relative max-w-4xl">
          <p className="text-sm font-bold uppercase tracking-[0.28em] text-ink/50">Hôm nay bạn muốn mặc gì?</p>
          <h1 className="mt-4 max-w-4xl text-4xl font-black leading-[0.95] tracking-[-0.09em] sm:text-6xl lg:text-7xl">
            <span className="inline-block -rotate-2 rounded-[1.25rem] bg-ink px-4 py-3 text-white shadow-card sm:px-6">
              Thuê ngay,
            </span>{' '}
            <span className="mt-2 inline-block rotate-1 rounded-[1.25rem] bg-ink px-4 py-3 text-white shadow-card sm:px-6">
              diện ngay
            </span>
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-ink/65 sm:text-base">
            Trải nghiệm thuê outfit hiện đại với phong cách liquid glass, AI Try-On, outfit theo dịp và membership mềm mại, nhanh gọn.
          </p>
          <div className="mt-6">
            <HeroSearch
              value={searchValue}
              onChange={(event) => setSearchValue(event.target.value)}
              onSubmit={handleSearchSubmit}
              onImageSearch={() => navigate('/image-search')}
            />
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {quickTags.map((tag) => (
              <button
                key={tag.label}
                type="button"
                onClick={() => handleQuickTagClick(tag)}
                className="interactive-btn inline-flex items-center rounded-full border border-white/55 bg-white/55 px-4 py-2 text-sm font-semibold text-ink shadow-sm backdrop-blur-md hover:bg-white/78 focus-visible:ring-2 focus-visible:ring-mint focus-visible:ring-offset-2 focus-visible:ring-offset-soft"
              >
                {tag.imageSearch ? <Camera className="mr-2 h-4 w-4" /> : null}
                {tag.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section data-reveal className="reveal reveal-up space-y-5">
        <SectionHeader
          eyebrow="SẢN PHẨM NỔI BẬT"
          title={featuredTitle}
          description="Bộ outfit đang được quan tâm nhất, tối ưu cho tiệc, chụp ảnh và đi chơi."
          action={
            <Button variant="glass" onClick={() => navigate('/products')} rightIcon={<ArrowRight className="h-4 w-4" />}>
              Xem tất cả
            </Button>
          }
        />

        {error ? <p className="text-sm text-rose-600">{error}</p> : null}

        {featuredEmpty ? (
          <div className="glass rounded-[32px] p-10 text-center shadow-card">
            <p className="text-lg font-bold">Chưa có outfit nổi bật</p>
            <p className="mt-2 text-sm text-ink/60">Hãy quay lại sau hoặc xem toàn bộ danh sách sản phẩm.</p>
          </div>
        ) : (
          <ProductGrid products={featuredProducts} loading={isLoading} columns={4} />
        )}
      </section>

      <section className="grid gap-5 lg:grid-cols-2">
        <div data-reveal className="reveal reveal-up glass overflow-hidden rounded-[36px] p-6 shadow-card">
          <div className="flex items-center gap-2">
            <Badge variant="dark">AI TRY-ON</Badge>
          </div>
          <h2 className="mt-4 max-w-xl text-3xl font-black tracking-[-0.06em] sm:text-4xl">Thử đồ trước khi thuê</h2>
          <p className="mt-3 max-w-xl text-sm leading-7 text-ink/65">
            Tải ảnh hoặc nhập phong cách bạn thích để khám phá outfit phù hợp trước khi đặt.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {[
              { title: 'Virtual Try-On', description: 'Nhìn trước outfit trên ảnh của bạn', icon: Sparkles },
              { title: 'Image Search', description: 'Tìm outfit từ ảnh tham khảo', icon: Camera },
            ].map((feature) => {
              const Icon = feature.icon;
              return (
                <div key={feature.title} className="glass-soft rounded-[1.75rem] border border-white/50 p-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/60 text-ink shadow-glass">
                    <Icon className="h-5 w-5" />
                  </div>
                  <p className="mt-3 text-sm font-bold">{feature.title}</p>
                  <p className="mt-2 text-sm leading-6 text-ink/60">{feature.description}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Button variant="mint" onClick={() => navigate('/ai-styling')} leftIcon={<Wand2 className="h-4 w-4" />}>
              Trải nghiệm AI
            </Button>
            <Button variant="glass" onClick={() => navigate('/products')} rightIcon={<ArrowRight className="h-4 w-4" />}>
              Khám phá outfit
            </Button>
          </div>
        </div>

        <div data-reveal className="reveal reveal-up glass overflow-hidden rounded-[36px] p-6 shadow-card">
          <div className="flex items-center gap-2">
            <Badge variant="glass">THEO DỊP</Badge>
          </div>
          <h2 className="mt-4 max-w-xl text-3xl font-black tracking-[-0.06em] sm:text-4xl">Chọn outfit cho mọi khoảnh khắc</h2>
          <p className="mt-3 max-w-xl text-sm leading-7 text-ink/65">
            Chọn trang phục theo đúng bối cảnh để có một diện mạo tự tin, tinh tế và đúng mood.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
            {MOCK_OCCASIONS.map((occasion) => (
              <button
                key={occasion.id}
                type="button"
                onClick={() => navigate(`/products?occasion=${encodeURIComponent(occasion.title.toLowerCase())}`)}
                className="text-left"
              >
                <OccasionCard occasion={occasion} size="sm" />
              </button>
            ))}
          </div>

          <div className="mt-6 flex items-center justify-between gap-4 rounded-[1.75rem] bg-white/45 px-4 py-4">
            <p className="text-sm font-semibold text-ink/70">
              <span className="text-lg font-black text-ink">128</span> outfit đang chờ bạn
            </p>
            <Button variant="primary" onClick={() => navigate('/products')} rightIcon={<ArrowRight className="h-4 w-4" />}>
              Xem ngay
            </Button>
          </div>
        </div>
      </section>

      <section data-reveal className="reveal reveal-up space-y-5">
        <SectionHeader
          eyebrow="MEMBERSHIP"
          title="Thuê nhiều, tiết kiệm hơn"
          description="Chọn gói phù hợp để tối ưu chi phí và nhận nhiều quyền lợi hơn khi thuê đồ."
          action={
            <Button variant="glass" onClick={() => navigate('/membership')} rightIcon={<ArrowRight className="h-4 w-4" />}>
              Xem membership
            </Button>
          }
        />
        <div className="grid gap-5 lg:grid-cols-3">
          {MOCK_PLANS.map((plan, index) => (
            <div key={plan.id} data-reveal className="reveal reveal-up" style={{ '--delay': `${index * 90}ms` }}>
              <PlanCard plan={plan} currentPlan="free" onSelect={() => navigate('/membership')} />
            </div>
          ))}
        </div>
      </section>

      <section data-reveal className="reveal reveal-scale rounded-[44px] border border-white/60 bg-[linear-gradient(135deg,rgba(167,243,208,0.65)_0%,rgba(255,255,255,0.72)_48%,rgba(238,250,245,0.92)_100%)] p-6 shadow-card sm:p-8 lg:p-10">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <Badge variant="mint">SOFTRent</Badge>
            <h2 className="mt-4 text-3xl font-black tracking-[-0.06em] sm:text-4xl">Phong cách mới đang chờ bạn</h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-ink/65">
              Khám phá outfit nổi bật, trải nghiệm AI Try-On và tìm phong cách phù hợp với mọi dịp chỉ trong vài thao tác.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
            <Button variant="primary" onClick={() => navigate('/products')} rightIcon={<ArrowRight className="h-4 w-4" />}>
              Khám phá outfit
            </Button>
            <Button variant="glass" onClick={() => navigate('/ai-styling')} leftIcon={<Wand2 className="h-4 w-4" />}>
              Thử bằng AI
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
