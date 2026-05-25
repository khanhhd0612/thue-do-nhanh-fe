import { useState } from 'react';
import { Bell, Menu, Search, Settings, Users, Package, ReceiptText, UserRound, WalletCards, Sparkles, LayoutDashboard, X } from 'lucide-react';
import { Outlet, NavLink } from 'react-router-dom';
import { Button, Input } from '../components/common';

const sidebarItems = [
  { label: 'Tổng quan', href: '/admin', icon: LayoutDashboard },
  { label: 'Sản phẩm', href: '/admin/products', icon: Package },
  { label: 'Đơn thuê', href: '/admin/rentals', icon: ReceiptText },
  { label: 'Người dùng', href: '/admin/users', icon: Users },
  { label: 'Ví & giao dịch', href: '/admin/wallet', icon: WalletCards },
  { label: 'Thành viên', href: '/admin/membership', icon: UserRound },
  { label: 'AI Usage', href: '/admin/ai-usage', icon: Sparkles },
  { label: 'Cài đặt', href: '/admin/settings', icon: Settings },
];

function SidebarContent({ onNavigate }) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-3 px-1 py-2">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-ink text-white shadow-card">
          <span className="text-sm font-black">SR</span>
        </div>
        <div>
          <p className="text-lg font-black tracking-[-0.05em] leading-none">SoftRent</p>
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-ink/45">Admin</p>
        </div>
      </div>

      <nav className="mt-6 flex-1 space-y-2 overflow-y-auto pr-1">
        {sidebarItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.href}
              to={item.href}
              onClick={onNavigate}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-full px-4 py-3 text-sm font-semibold transition ${
                  isActive ? 'bg-ink text-white shadow-card' : 'bg-white/40 text-ink hover:bg-white/70'
                }`
              }
            >
              <Icon className="h-4 w-4" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>
    </div>
  );
}

export default function AdminLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,rgba(167,243,208,0.35)_0%,rgba(255,255,255,0.95)_45%,rgba(238,250,245,1)_100%)] p-3 text-ink sm:p-4 lg:p-6">
      <div className="mx-auto grid max-w-[1600px] gap-4 lg:grid-cols-[280px_minmax(0,1fr)]">
        <aside className="hidden glass rounded-[2rem] border border-white/50 p-4 shadow-card lg:block">
          <SidebarContent />
        </aside>

        <div className="flex min-w-0 flex-col gap-4">
          <header className="glass flex flex-wrap items-center gap-3 rounded-[2rem] border border-white/50 px-4 py-4 shadow-card sm:px-5">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="interactive-btn inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/55 text-ink hover:bg-white/80 lg:hidden"
              aria-label="Open admin menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="min-w-0 flex-1">
              <h1 className="truncate text-lg font-black tracking-[-0.05em] sm:text-xl">Admin Dashboard</h1>
              <p className="text-sm text-ink/55">Quản trị SoftRent trong giao diện glassmorphism.</p>
            </div>
            <div className="w-full sm:w-[320px] lg:w-[360px]">
              <Input placeholder="Tìm kiếm..." leftIcon={<Search className="h-4 w-4" />} />
            </div>
            <button type="button" className="interactive-btn inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/55 hover:bg-white/80" aria-label="Notifications">
              <Bell className="h-5 w-5" />
            </button>
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-ink text-white shadow-card">
              <span className="text-xs font-bold">AD</span>
            </div>
          </header>

          <main className="glass min-h-[calc(100vh-10rem)] rounded-[2rem] border border-white/50 p-4 shadow-card sm:p-6 lg:p-8">
            <Outlet />
          </main>
        </div>
      </div>

      <div className={`fixed inset-0 z-50 lg:hidden ${mobileOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}>
        <div className={`absolute inset-0 bg-ink/25 backdrop-blur-md transition-opacity ${mobileOpen ? 'opacity-100' : 'opacity-0'}`} onClick={() => setMobileOpen(false)} />
        <div className={`absolute left-3 top-3 h-[calc(100%-1.5rem)] w-[calc(100%-1.5rem)] max-w-sm glass rounded-[2rem] border border-white/55 p-4 shadow-float transition-transform duration-300 ${mobileOpen ? 'translate-x-0' : '-translate-x-[110%]'}`}>
          <div className="flex items-center justify-between">
            <span className="text-lg font-black">Admin Menu</span>
            <button type="button" onClick={() => setMobileOpen(false)} className="interactive-btn inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/60 hover:bg-white/80" aria-label="Close admin menu">
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="mt-4 h-[calc(100%-3rem)] overflow-y-auto">
            <SidebarContent onNavigate={() => setMobileOpen(false)} />
          </div>
        </div>
      </div>
    </div>
  );
}
