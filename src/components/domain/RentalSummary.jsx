export default function RentalSummary({ durationDays = 0, subtotal = 0, depositAmount = 0 }) {
  return (
    <div className="grid gap-3 rounded-[1.75rem] bg-white/45 p-4 text-sm text-ink/70">
      <div className="flex items-center justify-between gap-3">
        <span className="font-semibold">Thời gian thuê</span>
        <span>{durationDays} ngày</span>
      </div>
      <div className="flex items-center justify-between gap-3">
        <span className="font-semibold">Tạm tính</span>
        <span>{Number(subtotal).toLocaleString('vi-VN')}đ</span>
      </div>
      <div className="flex items-center justify-between gap-3">
        <span className="font-semibold">Tiền cọc</span>
        <span>{Number(depositAmount).toLocaleString('vi-VN')}đ</span>
      </div>
    </div>
  );
}
