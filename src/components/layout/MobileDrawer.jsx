import { X, ChevronRight, LogIn, UserPlus, User, LogOut } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { Button } from '../common';

const defaultItems = [
  { label: 'Sản phẩm', href: '/products' },
  { label: 'AI thử đồ', href: '/ai-try-on' },
  { label: 'Theo dịp', href: '/occasions' },
  { label: 'Membership', href: '/membership' },
];

export default function MobileDrawer({
  isOpen,
  onClose,
  navigationItems = defaultItems,
  isAuthenticated = false,
}) {
  return (
    <div className={`fixed inset-0 z-50 transition ${isOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}>
      <div
        className={`absolute inset-0 bg-ink/25 backdrop-blur-md transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0'}`}
        onClick={onClose}
        role="presentation"
      />
      <aside
        className={`absolute right-0 top-0 h-full w-full max-w-sm glass border-l border-white/50 px-4 py-4 shadow-float transition-transform duration-300 ease-out sm:rounded-l-[2rem] ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
        aria-label="Mobile navigation drawer"
      >
        <div className="flex items-center justify-between">
          <span className="text-lg font-black tracking-[-0.04em]">SoftRent</span>
          <button
            type="button"
            onClick={onClose}
            className="interactive-btn inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/60 text-ink hover:bg-white/80 focus-visible:ring-2 focus-visible:ring-mint focus-visible:ring-offset-2 focus-visible:ring-offset-soft"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="mt-6 space-y-2">
          {navigationItems.map((item) => (
            <NavLink
              key={item.href}
              to={item.href}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center justify-between rounded-full px-4 py-3 text-sm font-semibold transition ${
                  isActive ? 'bg-ink text-white shadow-card' : 'bg-white/40 text-ink hover:bg-white/65'
                }`
              }
            >
              <span>{item.label}</span>
              <ChevronRight className="h-4 w-4" />
            </NavLink>
          ))}
        </nav>

        <div className="mt-6 rounded-[1.75rem] border border-white/50 bg-white/35 p-4">
          {isAuthenticated ? (
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-ink text-white">
                  <User className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold">Tài khoản</p>
                  <p className="text-xs text-ink/55">User placeholder</p>
                </div>
              </div>
              <Button variant="glass" className="w-full justify-start" leftIcon={<User className="h-4 w-4" />}>Hồ sơ</Button>
              <Button variant="ghost" className="w-full justify-start" leftIcon={<LogOut className="h-4 w-4" />}>Đăng xuất</Button>
            </div>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              <Button variant="primary" leftIcon={<LogIn className="h-4 w-4" />}>Đăng nhập</Button>
              <Button variant="mint" leftIcon={<UserPlus className="h-4 w-4" />}>Đăng ký</Button>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
