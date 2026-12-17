import { Menu, Search, ShoppingBag, X } from 'lucide-react';
import { useState } from 'react';
import { CategoryId } from '../types';
import { WHATSAPP_NUMBER_DISPLAY } from '../utils/format';

export type PageRoute =
  | { page: 'home' }
  | { page: 'shop'; category: CategoryId }
  | { page: 'product'; productId: string }
  | { page: 'bulk' }
  | { page: 'about' }
  | { page: 'contact' }
  | { page: 'checkout' };

interface NavbarProps {
  route: PageRoute;
  onNavigate: (next: PageRoute) => void;
  cartCount: number;
  onOpenCart: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
}

const TOP_NAV_LINKS: { label: string; route: PageRoute; matchPage: PageRoute['page'] }[] = [
  { label: 'Home', route: { page: 'home' }, matchPage: 'home' },
  { label: 'Shop All', route: { page: 'shop', category: 'all' }, matchPage: 'shop' },
  { label: 'Bulk Orders', route: { page: 'bulk' }, matchPage: 'bulk' },
  { label: 'About Us', route: { page: 'about' }, matchPage: 'about' },
  { label: 'Contact', route: { page: 'contact' }, matchPage: 'contact' },
];

export function Navbar({
  route,
  onNavigate,
  cartCount,
  onOpenCart,
  searchQuery,
  onSearchChange,
}: NavbarProps) {
  const [bannerVisible, setBannerVisible] = useState(true);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNavigate({ page: 'shop', category: 'all' });
    setSearchOpen(false);
  };

  return (
    <div className="sticky top-0 z-40 w-full bg-white">
      {bannerVisible && (
        <div className="relative flex h-8 items-center justify-center bg-[#0A0A0A] px-8 text-[11px] font-medium tracking-wide text-white">
          <p className="truncate text-center">
            NATIONWIDE DELIVERY ACROSS SOUTH AFRICA · BULK EMBROIDERY &amp; INSTITUTIONAL QUOTES ·{' '}
            <span className="tabular-nums">{WHATSAPP_NUMBER_DISPLAY}</span>
          </p>
          <button
            type="button"
            onClick={() => setBannerVisible(false)}
            aria-label="Dismiss announcement"
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-zinc-400 transition-colors hover:text-white cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      <header className="border-b border-zinc-200 bg-white">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-6 px-4 sm:px-6 lg:px-10">
          {/* Zone 1: Brand Wordmark */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="flex h-9 w-9 items-center justify-center text-[#0A0A0A] lg:hidden cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>

            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate({ page: 'home' });
                setMobileMenuOpen(false);
              }}
              className="flex items-center gap-2.5 whitespace-nowrap shrink-0"
            >
              <img
                src="/assets/aistudio/WhatsApp_Image_2026-12-14_at_12.55.51_PM_70458c74.jpeg"
                alt="Tich & Al Projects logo"
                referrerPolicy="no-referrer"
                className="h-9 w-9 rounded object-contain bg-white"
              />
              <span className="font-display text-base font-extrabold tracking-tight text-[#0A0A0A] sm:text-xl">
                TICH &amp; AL PROJECTS
              </span>
            </a>
          </div>

          {/* Zone 2: 5 Single-Line Page Links */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Primary pages">
            {TOP_NAV_LINKS.map((item) => {
              const isActive = route.page === item.matchPage;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => onNavigate(item.route)}
                  className={`relative py-1 text-xs font-semibold uppercase tracking-wider whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[#0A0A0A] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-[#0A0A0A]'
                      : 'text-zinc-500 hover:text-[#0A0A0A]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Search & Bag Action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label="Toggle product search"
              className="flex h-10 w-10 items-center justify-center rounded-full text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-[#0A0A0A] cursor-pointer"
            >
              {searchOpen ? <X className="h-4.5 w-4.5" /> : <Search className="h-4.5 w-4.5" />}
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              className="flex items-center gap-2 bg-[#0A0A0A] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#0F2547] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>Bag</span>
              <span className="tabular-nums font-mono text-[11px]">({cartCount})</span>
            </button>
          </div>
        </div>

        {/* Mobile Slide-Down Navigation */}
        {mobileMenuOpen && (
          <nav
            className="border-t border-zinc-200 bg-white px-4 py-4 lg:hidden"
            aria-label="Mobile navigation"
          >
            <div className="flex flex-col space-y-1">
              {TOP_NAV_LINKS.map((item) => {
                const isActive = route.page === item.matchPage;
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => {
                      onNavigate(item.route);
                      setMobileMenuOpen(false);
                    }}
                    className={`px-3 py-2.5 text-left text-xs font-bold uppercase tracking-wider cursor-pointer ${
                      isActive ? 'bg-zinc-100 text-[#0A0A0A]' : 'text-zinc-600'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </nav>
        )}

        {/* Expandable Search Bar */}
        {searchOpen && (
          <form
            onSubmit={handleSearchSubmit}
            className="border-t border-zinc-200 bg-zinc-50 px-4 py-3 sm:px-6 lg:px-10"
          >
            <div className="mx-auto flex max-w-2xl items-center gap-3 rounded-full border border-zinc-300 bg-white px-4 py-2 focus-within:border-[#0A0A0A]">
              <Search className="h-4 w-4 text-zinc-400 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  onSearchChange(e.target.value);
                  if (route.page !== 'shop' && e.target.value.trim().length > 0) {
                    onNavigate({ page: 'shop', category: 'all' });
                  }
                }}
                placeholder="Search graduation gowns, school blazers, ECD sets, scrubs, hi-vis..."
                className="w-full bg-transparent text-sm text-[#0A0A0A] placeholder:text-zinc-400 focus:outline-none"
                autoFocus
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  className="text-xs font-medium text-zinc-500 hover:text-[#0A0A0A] cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>
          </form>
        )}
      </header>
    </div>
  );
}
