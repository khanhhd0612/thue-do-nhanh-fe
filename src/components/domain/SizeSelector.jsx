export default function SizeSelector({ sizes = [], availableSizes = [], value, onChange }) {
  return (
    <div className="flex flex-wrap gap-2">
      {sizes.map((size) => {
        const disabled = availableSizes.length > 0 && !availableSizes.includes(size);
        const active = value === size;
        return (
          <button
            key={size}
            type="button"
            disabled={disabled}
            onClick={() => onChange?.(size)}
            className={`interactive-btn rounded-full px-4 py-2 text-sm font-semibold transition focus-visible:ring-2 focus-visible:ring-mint focus-visible:ring-offset-2 focus-visible:ring-offset-soft disabled:cursor-not-allowed disabled:opacity-40 ${
              active ? 'bg-ink text-white shadow-card' : 'bg-white/55 text-ink hover:bg-white/80'
            }`}
          >
            {size}
          </button>
        );
      })}
    </div>
  );
}
