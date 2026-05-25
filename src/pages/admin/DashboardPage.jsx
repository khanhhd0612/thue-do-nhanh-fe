export default function DashboardPage() {
  return (
    <div className="grid gap-6">
      <h1 className="text-3xl font-black tracking-[-0.06em]">Tổng quan admin</h1>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {['Doanh thu', 'Đơn thuê', 'Người dùng', 'AI Usage'].map((item) => (
          <div key={item} className="glass rounded-[28px] p-5 shadow-card">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-ink/45">{item}</p>
            <p className="mt-3 text-3xl font-black tracking-[-0.06em]">—</p>
          </div>
        ))}
      </div>
      <div className="glass rounded-[32px] p-6 shadow-card">
        <p className="text-sm text-ink/60">Bảng đơn thuê gần đây placeholder.</p>
      </div>
    </div>
  );
}
