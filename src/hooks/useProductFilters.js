import { useMemo } from 'react';
import { MOCK_PRODUCTS } from '../constants/mock.constants';
import useDebounce from './useDebounce';

const PRICE_RANGES = {
  under100: [0, 99999],
  range100to200: [100000, 200000],
  range200to400: [200000, 400000],
  over400: [400001, Infinity],
};

const categoryMap = {
  'váy-dự-tiệc': 'Váy dự tiệc',
  'ao-dai': 'Áo dài',
  'streetwear': 'Streetwear',
  'suit-blazer': 'Suit & Blazer',
  accessories: 'Phụ kiện',
};

const occasionMap = {
  party: 'Dự tiệc',
  date: 'Hẹn hò',
  travel: 'Du lịch',
  shooting: 'Chụp ảnh',
  office: 'Công sở',
};

const tagToCategory = {
  trending: null,
  newest: null,
  'váy-dự-tiệc': 'Váy dự tiệc',
  'áo-dài': 'Áo dài',
  streetwear: 'Streetwear',
  suit: 'Suit & Blazer',
  'du-lich': 'Du lịch',
};

const sorters = {
  popular: (a, b) => (b.rating || 0) - (a.rating || 0),
  newest: (a, b) => Number(b.id) - Number(a.id),
  price_asc: (a, b) => (a.rentalPrice || 0) - (b.rentalPrice || 0),
  price_desc: (a, b) => (b.rentalPrice || 0) - (a.rentalPrice || 0),
};

export function normalizeProductFilters(searchParams) {
  return {
    search: searchParams.get('search') || '',
    tag: searchParams.get('tag') || '',
    sort: searchParams.get('sort') || 'popular',
    categories: searchParams.getAll('category'),
    occasions: searchParams.getAll('occasion'),
    sizes: searchParams.getAll('size'),
    priceRanges: searchParams.getAll('price'),
    availability: searchParams.get('availability') || '',
  };
}

export function getProductFilterOptions() {
  return {
    categories: [
      { label: 'Váy dự tiệc', value: 'váy-dự-tiệc' },
      { label: 'Áo dài', value: 'ao-dai' },
      { label: 'Streetwear', value: 'streetwear' },
      { label: 'Suit & Blazer', value: 'suit-blazer' },
      { label: 'Phụ kiện', value: 'accessories' },
    ],
    occasions: [
      { label: 'Dự tiệc', value: 'party' },
      { label: 'Hẹn hò', value: 'date' },
      { label: 'Du lịch', value: 'travel' },
      { label: 'Chụp ảnh', value: 'shooting' },
      { label: 'Công sở', value: 'office' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    priceRanges: [
      { label: 'Dưới 100.000đ', value: 'under100' },
      { label: '100.000đ – 200.000đ', value: 'range100to200' },
      { label: '200.000đ – 400.000đ', value: 'range200to400' },
      { label: 'Trên 400.000đ', value: 'over400' },
    ],
    availability: [
      { label: 'Có sẵn', value: 'available' },
      { label: 'Sẵn sàng thuê ngay', value: 'ready' },
    ],
    tags: [
      { label: 'Trending', value: 'trending' },
      { label: 'Mới nhất', value: 'newest' },
      { label: 'Váy dự tiệc', value: 'váy-dự-tiệc' },
      { label: 'Áo dài', value: 'áo-dài' },
      { label: 'Streetwear', value: 'streetwear' },
      { label: 'Suit', value: 'suit' },
      { label: 'Du lịch', value: 'du-lich' },
    ],
  };
}

export function useProductFilters(searchParams) {
  const filters = normalizeProductFilters(searchParams);
  const debouncedSearch = useDebounce(filters.search, 250);

  const filteredProducts = useMemo(() => {
    let products = [...MOCK_PRODUCTS];

    if (debouncedSearch) {
      const keyword = debouncedSearch.toLowerCase();
      products = products.filter((product) =>
        [product.name, product.category, product.badge, product.description]
          .filter(Boolean)
          .some((field) => String(field).toLowerCase().includes(keyword)),
      );
    }

    const tagCategory = tagToCategory[filters.tag];
    if (tagCategory) {
      products = products.filter((product) => product.category === tagCategory);
    }

    if (filters.categories.length) {
      products = products.filter((product) => filters.categories.some((category) => categoryMap[category] === product.category));
    }

    if (filters.occasions.length) {
      products = products.filter((product) =>
        filters.occasions.some((occasion) => {
          const occasionName = occasionMap[occasion];
          if (!occasionName) return false;
          return product.category === occasionName || String(product.description || '').toLowerCase().includes(occasionName.toLowerCase());
        }),
      );
    }

    if (filters.sizes.length) {
      products = products.filter((product) => product.sizes?.some((size) => filters.sizes.includes(size)));
    }

    if (filters.priceRanges.length) {
      products = products.filter((product) =>
        filters.priceRanges.some((rangeKey) => {
          const [min, max] = PRICE_RANGES[rangeKey] || [0, Infinity];
          return (product.rentalPrice || 0) >= min && (product.rentalPrice || 0) <= max;
        }),
      );
    }

    if (filters.availability) {
      products = products.filter((product) => product.isAvailable);
    }

    products.sort(sorters[filters.sort] || sorters.popular);
    return products;
  }, [debouncedSearch, filters]);

  return { filters, filteredProducts, debouncedSearch };
}
