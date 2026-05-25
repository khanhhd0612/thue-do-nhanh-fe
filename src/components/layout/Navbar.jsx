import { useEffect, useState } from 'react';
import { Heart, Menu, Search, User, Wallet, ShoppingBag } from 'lucide-react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Button } from '../common';
import MobileDrawer from './MobileDrawer';
import useCart from '../../hooks/useCart';

const defaultItems = [
  { label: 'Sản phẩm', href: '/products' },
  { label: 'AI thử đồ', href: '/ai-styling' },
  { label: 'Theo dịp', href: '/occasions' },
  { label: 'Membership', href: '/membership' },
];

export default function Navbar({ user, walletBalance = '350.000đ', isAuthenticated = false }) {
  const navigate = useNavigate();
  const { totalItems } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, []);

  return (
    <>
      <header className="sticky top-3 z-40 px-3 sm:px-4 lg:px-6">
        <div
          className={`glass mx-auto flex max-w-[1440px] items-center justify-between rounded-[1.75rem] px-4 py-3 transition-all duration-300 sm:px-5 ${
            scrolled ? 'shadow-float backdrop-blur-2xl bg-white/55 border-white/65' : 'shadow-glass bg-white/40 border-white/45'
          }`}
        >
          <NavLink to="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-ink text-white shadow-card">
              <span className="text-sm font-black">SR</span>
            </div>
            <div>
              <p className="text-lg font-black tracking-[-0.05em] leading-none">SoftRent</p>
              <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-ink/45">Fashion rental</p>
            </div>
          </NavLink>

          <nav className="hidden items-center gap-2 xl:flex">
            {defaultItems.map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                className={({ isActive }) =>
                  `rounded-full px-4 py-2 text-sm font-semibold transition interactive-btn ${
                    isActive ? 'bg-ink text-white shadow-card' : 'bg-white/45 text-ink hover:bg-white/70'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <Button variant="glass" size="sm" leftIcon={<Wallet className="h-4 w-4" />} className="hidden md:inline-flex">
              {walletBalance}
            </Button>
            <button type="button" className="interactive-btn hidden h-11 w-11 items-center justify-center rounded-full bg-white/50 text-ink hover:bg-white/75 focus-visible:ring-2 focus-visible:ring-mint focus-visible:ring-offset-2 focus-visible:ring-offset-soft md:inline-flex" aria-label="Search">
              <Search className="h-5 w-5" />
            </button>
            <button type="button" onClick={() => navigate('/cart')} className="interactive-btn relative hidden h-11 w-11 items-center justify-center rounded-full bg-white/50 text-ink hover:bg-white/75 focus-visible:ring-2 focus-visible:ring-mint focus-visible:ring-offset-2 focus-visible:ring-offset-soft md:inline-flex" aria-label="Cart">
              <ShoppingBag className="h-5 w-5" />
              {totalItems > 0 ? <span className="absolute -right-1 -top-1 min-w-5 rounded-full bg-ink px-1.5 py-0.5 text-[10px] font-bold text-white">{totalItems}</span> : null}
            </button>
            <button type="button" className="interactive-btn hidden h-11 w-11 items-center justify-center rounded-full bg-white/50 text-ink hover:bg-white/75 focus-visible:ring-2 focus-visible:ring-mint focus-visible:ring-offset-2 focus-visible:ring-offset-soft md:inline-flex" aria-label="Wishlist">
              <Heart className="h-5 w-5" />
            </button>
            <button type="button" className="interactive-btn hidden h-11 w-11 items-center justify-center rounded-full bg-white/50 text-ink hover:bg-white/75 focus-visible:ring-2 focus-visible:ring-mint focus-visible:ring-offset-2 focus-visible:ring-offset-soft md:inline-flex" aria-label="User account">
              <User className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="interactive-btn inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/50 text-ink hover:bg-white/75 focus-visible:ring-2 focus-visible:ring-mint focus-visible:ring-offset-2 focus-visible:ring-offset-soft xl:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <MobileDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        navigationItems={defaultItems}
        isAuthenticated={isAuthenticated}
      />
    </>
  );
}
