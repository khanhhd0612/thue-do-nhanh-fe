const options = [
  { label: 'Phổ biến nhất', value: 'popular' },
  { label: 'Mới nhất', value: 'newest' },
  { label: 'Giá thấp đến cao', value: 'price_asc' },
  { label: 'Giá cao đến thấp', value: 'price_desc' },
];

export default function ProductSort({ value = 'popular', onChange }) {
  return (
    <label className="flex items-center gap-3 text-sm font-semibold text-ink/70">
      <span className="whitespace-nowrap">Sắp xếp</span>
      <select
        value={value}
        onChange={(event) => onChange?.(event.target.value)}
        className="glass rounded-full border border-white/50 px-4 py-2 text-sm outline-none transition focus:border-mint focus:shadow-float"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>{option.label}</option>
        ))}
      </select>
    </label>
  );
}
