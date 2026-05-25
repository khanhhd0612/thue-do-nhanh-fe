import { Facebook, Instagram, Twitter } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const links = [
  { label: 'Chính sách thuê', href: '/policies/rental' },
  { label: 'Vận chuyển', href: '/shipping' },
  { label: 'Hỗ trợ', href: '/support' },
  { label: 'Điều khoản', href: '/terms' },
  { label: 'AI Styling', href: '/ai-styling' },
];

export default function Footer() {
  return (
    <footer className="px-3 pb-6 pt-2 sm:px-4 lg:px-6 lg:pb-8">
      <div className="glass mx-auto max-w-[1440px] rounded-[2rem] border border-white/50 px-5 py-6 shadow-card sm:px-8 sm:py-8">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-ink text-white shadow-card">
                <span className="text-sm font-black">SR</span>
              </div>
              <div>
                <p className="text-lg font-black tracking-[-0.05em] leading-none">SoftRent</p>
                <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-ink/45">Fashion rental</p>
              </div>
            </div>
            <p className="mt-4 max-w-xl text-sm leading-7 text-ink/65">
              Nền tảng thuê trang phục với trải nghiệm mềm mại, hiện đại và đầy cảm hứng, tối ưu cho hành trình chọn đồ, thử đồ AI và quản lý thuê.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a href="#" aria-label="Facebook" className="interactive-btn flex h-11 w-11 items-center justify-center rounded-full bg-white/55 text-ink hover:bg-white/80">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="#" aria-label="Instagram" className="interactive-btn flex h-11 w-11 items-center justify-center rounded-full bg-white/55 text-ink hover:bg-white/80">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="#" aria-label="Twitter" className="interactive-btn flex h-11 w-11 items-center justify-center rounded-full bg-white/55 text-ink hover:bg-white/80">
                <Twitter className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <p className="text-sm font-bold uppercase tracking-[0.24em] text-ink/45">Liên kết</p>
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {links.map((link) => (
                <NavLink
                  key={link.href}
                  to={link.href}
                  className="rounded-full bg-white/40 px-4 py-3 text-sm font-semibold text-ink transition hover:bg-white/70"
                >
                  {link.label}
                </NavLink>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
