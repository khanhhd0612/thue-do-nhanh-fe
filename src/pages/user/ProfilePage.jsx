import useAuth from '../../hooks/useAuth';

export default function ProfilePage() {
  const { user } = useAuth();

  return (
    <div className="glass rounded-[32px] p-6 shadow-card">
      <h1 className="text-3xl font-black tracking-[-0.06em]">Hồ sơ cá nhân</h1>
      <div className="mt-5 grid gap-3 text-sm text-ink/70 sm:grid-cols-2">
        <div className="rounded-[1.5rem] bg-white/45 p-4"><span className="block text-ink/45">Họ</span>{user?.firstName || '—'}</div>
        <div className="rounded-[1.5rem] bg-white/45 p-4"><span className="block text-ink/45">Tên</span>{user?.lastName || '—'}</div>
        <div className="rounded-[1.5rem] bg-white/45 p-4"><span className="block text-ink/45">Email</span>{user?.email || '—'}</div>
        <div className="rounded-[1.5rem] bg-white/45 p-4"><span className="block text-ink/45">Vai trò</span>{user?.role || 'guest'}</div>
      </div>
    </div>
  );
}
