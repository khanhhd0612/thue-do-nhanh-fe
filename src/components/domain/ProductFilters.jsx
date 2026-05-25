import { X } from 'lucide-react';
import { Button, Badge } from '../common';
import { getProductFilterOptions } from '../../hooks/useProductFilters';

function FilterGroup({ title, items, selectedValues, onToggle, multiple = true }) {
  return (
    <div className="space-y-3">
      <p className="text-sm font-bold uppercase tracking-[0.22em] text-ink/45">{title}</p>
      <div className="flex flex-wrap gap-2">
        {items.map((item) => {
          const value = typeof item === 'string' ? item : item.value;
          const label = typeof item === 'string' ? item : item.label;
          const active = selectedValues.includes(value);
          return (
            <button
              key={value}
              type="button"
              onClick={() => onToggle(value, multiple)}
              className={`interactive-btn rounded-full px-4 py-2 text-sm font-semibold transition ${
                active ? 'bg-ink text-white shadow-card' : 'bg-white/50 text-ink hover:bg-white/75'
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function ProductFilters({ filters, onToggle, onClear, className = '' }) {
  const options = getProductFilterOptions();

  return (
    <aside className={`glass rounded-[32px] p-5 shadow-card ${className}`}>
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-lg font-black tracking-[-0.04em]">Bộ lọc</h3>
        <Button variant="ghost" size="sm" onClick={onClear} leftIcon={<X className="h-4 w-4" />}>
          Xóa bộ lọc
        </Button>
      </div>

      <div className="mt-6 space-y-6">
        <FilterGroup title="Danh mục" items={options.categories} selectedValues={filters.categories} onToggle={(value) => onToggle('category', value)} />
        <FilterGroup title="Theo dịp" items={options.occasions} selectedValues={filters.occasions} onToggle={(value) => onToggle('occasion', value)} />
        <FilterGroup title="Size" items={options.sizes} selectedValues={filters.sizes} onToggle={(value) => onToggle('size', value)} />
        <FilterGroup title="Khoảng giá thuê" items={options.priceRanges} selectedValues={filters.priceRanges} onToggle={(value) => onToggle('price', value)} />
        <FilterGroup title="Tình trạng" items={options.availability} selectedValues={filters.availability ? [filters.availability] : []} onToggle={(value) => onToggle('availability', value, false)} multiple={false} />
      </div>

      <div className="mt-6 rounded-[1.5rem] bg-white/40 p-4 text-sm text-ink/60">
        <p className="font-semibold text-ink">Gợi ý nhanh</p>
        <p className="mt-2 leading-6">Bạn có thể kết hợp nhiều filter và URL sẽ tự đồng bộ để reload không mất trạng thái.</p>
      </div>
    </aside>
  );
}
