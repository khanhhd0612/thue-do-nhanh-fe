export default function RentalDatePicker({ pickupDate, returnDate, onPickupChange, onReturnChange, minDate }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <label className="block">
        <span className="mb-2 block text-sm font-semibold text-ink/70">Ngày nhận đồ</span>
        <input
          type="date"
          value={pickupDate}
          min={minDate}
          onChange={(event) => onPickupChange?.(event.target.value)}
          className="w-full rounded-[1.4rem] border border-white/55 bg-white/55 px-4 py-3 text-sm outline-none transition focus:border-mint focus:bg-white focus:shadow-float"
        />
      </label>
      <label className="block">
        <span className="mb-2 block text-sm font-semibold text-ink/70">Ngày trả đồ</span>
        <input
          type="date"
          value={returnDate}
          min={pickupDate || minDate}
          onChange={(event) => onReturnChange?.(event.target.value)}
          className="w-full rounded-[1.4rem] border border-white/55 bg-white/55 px-4 py-3 text-sm outline-none transition focus:border-mint focus:bg-white focus:shadow-float"
        />
      </label>
    </div>
  );
}
