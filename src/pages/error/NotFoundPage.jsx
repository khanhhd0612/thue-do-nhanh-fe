import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="glass rounded-[32px] p-8 text-center shadow-card">
      <h1 className="text-4xl font-black">404</h1>
      <p className="mt-3 text-sm text-ink/60">Không tìm thấy trang.</p>
      <Link to="/" className="mt-5 inline-flex rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white">Về trang chủ</Link>
    </div>
  );
}
