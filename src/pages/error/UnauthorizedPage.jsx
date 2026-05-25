import { Link } from 'react-router-dom';

export default function UnauthorizedPage() {
  return (
    <div className="glass rounded-[32px] p-8 text-center shadow-card">
      <h1 className="text-4xl font-black">403</h1>
      <p className="mt-3 text-sm text-ink/60">Bạn không có quyền truy cập trang này.</p>
      <Link to="/" className="mt-5 inline-flex rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white">Về trang chủ</Link>
    </div>
  );
}
