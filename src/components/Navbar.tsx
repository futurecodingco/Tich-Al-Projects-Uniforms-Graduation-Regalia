import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Heart,
  Menu,
  PackageCheck,
  Search,
  ShoppingBag,
  X,
} from 'lucide-react';
import { useRef, useState } from 'react';
import { CATEGORIES, MEGA_MENUS, PRODUCTS } from '../data/products';
import { CategoryId, PageRoute } from '../types';
import { formatZAR, WHATSAPP_NUMBER_DISPLAY } from '../utils/format';

interface NavbarProps {
  route: PageRoute;
  onNavigate: (next: PageRoute) => void;
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenSizeGuide: () => void;
  onOpenWhatsApp: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
}

const ANNOUNCEMENTS = [
  {
    text: 'Spend R 3,500 or more to unlock FREE SA DELIVERY!',
    cta: 'Shop Now',
    route: { page: 'shop', category: 'all' } as PageRoute,
  },
  {
    text: 'Graduation Regalia: Degree R1,200 · Diploma R1,000 · Hire R300',
    cta: 'Shop Regalia',
    route: { page: 'shop', category: 'graduation' } as PageRoute,
  },
  {
    text: `Bulk School & ECD Embroidery Direct From JHB CBD · ${WHATSAPP_NUMBER_DISPLAY}`,
    cta: 'Bulk Quote',
    route: { page: 'bulk' } as PageRoute,
  },
  {
    text: 'NEW: Flip Through Our Interactive 2026 Lookbook Magazine',
    cta: 'Open Magazine',
    route: { page: 'magazine' } as PageRoute,
  },
];

const TOP_LINKS: { label: string; route: PageRoute; matchPage: PageRoute['page'] }[] = [
  { label: 'Home', route: { page: 'home' }, matchPage: 'home' },
  { label: 'Shop All', route: { page: 'shop', category: 'all' }, matchPage: 'shop' },
  { label: 'Catalogue', route: { page: 'magazine' }, matchPage: 'magazine' },
  { label: 'Bulk Orders', route: { page: 'bulk' }, matchPage: 'bulk' },
  { label: 'About', route: { page: 'about' }, matchPage: 'about' },
  { label: 'Contact', route: { page: 'contact' }, matchPage: 'contact' },
];

export function Navbar({
  route,
  onNavigate,
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
  onOpenSizeGuide,
  onOpenWhatsApp,
  searchQuery,
  onSearchChange,
}: NavbarProps) {
  const [announcementIdx, setAnnouncementIdx] = useState(0);
  const [bannerVisible, setBannerVisible] = useState(true);
  const [openMenuCat, setOpenMenuCat] = useState<Exclude<CategoryId, 'all'> | null>(null);
  const [searchFocused, setSearchFocused] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const closeTimerRef = useRef<number | null>(null);

  const activeCategory: CategoryId | null =
    route.page === 'shop' ? route.category : null;

  const scheduleCloseMenu = () => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => setOpenMenuCat(null), 140);
  };

  const cancelCloseMenu = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const handleOpenCategoryMenu = (cat: CategoryId) => {
    cancelCloseMenu();
    if (cat === 'all') {
      setOpenMenuCat(null);
    } else {
      setOpenMenuCat(cat);
    }
  };

  const liveSearchResults =
    searchQuery.trim().length > 1
      ? PRODUCTS.filter(
          (p) =>
            p.name.toLowerCase().includes(searchQuery.trim().toLowerCase()) ||
            p.categoryLabel.toLowerCase().includes(searchQuery.trim().toLowerCase()) ||
            p.sku.toLowerCase().includes(searchQuery.trim().toLowerCase())
        ).slice(0, 5)
      : [];

  const currentAnnouncement = ANNOUNCEMENTS[announcementIdx];
  const activeMegaMenu = openMenuCat ? MEGA_MENUS[openMenuCat] : null;

  return (
    <div
      className="sticky top-0 z-40 w-full bg-white"
      onMouseLeave={scheduleCloseMenu}
    >
      {/* Top Rotating Fashion-Retail Announcement Strip */}
      {bannerVisible && (
        <div className="relative flex h-9 items-center justify-center bg-[#0A0A0A] px-10 text-white">
          <button
            type="button"
            onClick={() =>
              setAnnouncementIdx((i) => (i - 1 + ANNOUNCEMENTS.length) % ANNOUNCEMENTS.length)
            }
            aria-label="Previous announcement"
            className="mr-4 hidden p-1 text-zinc-400 hover:text-white sm:inline-flex cursor-pointer"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>

          <div className="flex items-center gap-3 text-[11px] font-medium tracking-wide">
            <span className="truncate">{currentAnnouncement.text}</span>
            <button
              type="button"
              onClick={() => onNavigate(currentAnnouncement.route)}
              className="hidden rounded-full border border-white/70 px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white transition-colors hover:bg-white hover:text-[#0A0A0A] sm:inline-flex whitespace-nowrap cursor-pointer"
            >
              {currentAnnouncement.cta}
            </button>
          </div>

          <button
            type="button"
            onClick={() => setAnnouncementIdx((i) => (i + 1) % ANNOUNCEMENTS.length)}
            aria-label="Next announcement"
            className="ml-4 hidden p-1 text-zinc-400 hover:text-white sm:inline-flex cursor-pointer"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setBannerVisible(false)}
            aria-label="Dismiss announcement"
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-zinc-400 hover:text-white cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Main Header Bar */}
      <header className="border-b border-zinc-200 bg-white">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
          {/* Left: Mobile Trigger + Brand + Top Page Links */}
          <div className="flex items-center gap-6 shrink-0">
            <div className="flex items-center gap-2.5">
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
                  setOpenMenuCat(null);
                  setMobileMenuOpen(false);
                }}
                className="flex items-center gap-2 whitespace-nowrap shrink-0"
              >
                <img
                  src="/assets/aistudio/WhatsApp_Image_2026-12-14_at_12.55.51_PM_70458c74.jpeg"
                  alt="Tich & Al Projects logo"
                  referrerPolicy="no-referrer"
                  className="h-8 w-8 rounded object-contain bg-white"
                />
                <span className="font-display text-base font-extrabold tracking-tight text-[#0A0A0A] sm:text-lg">
                  TICH &amp; AL
                </span>
              </a>
            </div>

            <nav className="hidden xl:flex items-center gap-5" aria-label="Main navigation">
              {TOP_LINKS.map((item) => {
                const isActive = route.page === item.matchPage;
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => {
                      onNavigate(item.route);
                      setOpenMenuCat(null);
                    }}
                    className={`relative py-1 text-xs font-bold uppercase tracking-wider whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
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
          </div>

          {/* Center-Right: Single Unified Fashion Nova Pill Search Bar */}
          <div className="relative hidden md:block flex-1 max-w-md mx-2">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSearchFocused(false);
                onNavigate({ page: 'shop', category: 'all' });
              }}
              className="flex items-center gap-2.5 rounded-full border border-zinc-300 bg-zinc-50 px-4 py-2 focus-within:border-[#0A0A0A] focus-within:bg-white transition-colors"
            >
              <Search className="h-4 w-4 text-zinc-400 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => window.setTimeout(() => setSearchFocused(false), 180)}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search uniforms, gowns, blazers, scrubs..."
                aria-label="Search store catalog"
                className="w-full bg-transparent text-xs text-[#0A0A0A] placeholder:text-zinc-400 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  className="text-[11px] font-medium text-zinc-500 hover:text-[#0A0A0A] cursor-pointer"
                >
                  Clear
                </button>
              )}
            </form>

            {/* Instant Search Results Dropdown */}
            {searchFocused && liveSearchResults.length > 0 && (
              <div className="absolute left-0 right-0 top-full z-50 mt-1.5 border border-zinc-200 bg-white shadow-xl">
                <div className="border-b border-zinc-100 px-3.5 py-2 text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                  Matching Styles
                </div>
                <ul className="divide-y divide-zinc-100">
                  {liveSearchResults.map((p) => (
                    <li key={p.id}>
                      <button
                        type="button"
                        onMouseDown={() => {
                          onNavigate({ page: 'product', productId: p.id });
                          setSearchFocused(false);
                        }}
                        className="flex w-full items-center gap-3 px-3.5 py-2.5 text-left hover:bg-zinc-50 cursor-pointer"
                      >
                        <img
                          src={p.images[0]}
                          alt={p.name}
                          referrerPolicy="no-referrer"
                          className="h-11 w-9 shrink-0 bg-zinc-100 object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-xs font-semibold text-[#0A0A0A]">{p.name}</p>
                          <p className="text-[11px] text-zinc-500">{p.categoryLabel}</p>
                        </div>
                        <span className="text-xs font-bold text-[#0A0A0A] tabular-nums">
                          {formatZAR(p.price)}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Right Utility Icons: Orders, Wishlist, Bag */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'orders' })}
              title="Order History & Tracking"
              aria-label="Order History & Tracking"
              className="hidden sm:flex h-10 w-10 items-center justify-center rounded-full text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-[#0A0A0A] cursor-pointer"
            >
              <PackageCheck className="h-4.5 w-4.5" />
            </button>

            <button
              type="button"
              onClick={onOpenWishlist}
              title="Saved Items"
              aria-label={`Saved Items (${wishlistCount})`}
              className="relative flex h-10 w-10 items-center justify-center rounded-full text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-[#0A0A0A] cursor-pointer"
            >
              <Heart className="h-4.5 w-4.5" />
              {wishlistCount > 0 && (
                <span className="absolute right-1 top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#0F2547] px-1 text-[10px] font-bold text-white tabular-nums">
                  {wishlistCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              className="flex items-center gap-2 bg-[#0A0A0A] px-3.5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#0F2547] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="hidden sm:inline">Bag</span>
              <span className="tabular-nums font-mono text-[11px]">({cartCount})</span>
            </button>
          </div>
        </div>

        {/* Fashion Nova Style Category Sub-Navigation Bar (Triggers Mega-Menu Dropdown) */}
        <div className="hidden lg:block border-t border-zinc-100 bg-white">
          <div className="mx-auto flex max-w-[1440px] items-center gap-2 overflow-x-auto px-6 py-2.5 lg:px-10">
            {CATEGORIES.map((cat) => {
              const isHoverMenu = openMenuCat === cat.id;
              const isActivePage = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onMouseEnter={() => handleOpenCategoryMenu(cat.id)}
                  onClick={() => {
                    onNavigate({ page: 'shop', category: cat.id });
                    setOpenMenuCat(null);
                  }}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isHoverMenu || isActivePage
                      ? 'border border-[#0A0A0A] bg-zinc-100 font-semibold text-[#0A0A0A]'
                      : 'border border-transparent text-zinc-700 hover:text-[#0A0A0A]'
                  }`}
                >
                  {cat.shortLabel}
                </button>
              );
            })}

            <span className="mx-1 h-4 w-px bg-zinc-200 shrink-0" aria-hidden="true" />

            <button
              type="button"
              onMouseEnter={() => setOpenMenuCat(null)}
              onClick={() => onNavigate({ page: 'magazine' })}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                route.page === 'magazine'
                  ? 'bg-[#0A0A0A] text-white'
                  : 'text-[#0F2547] hover:text-[#0A0A0A]'
              }`}
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>2026 Magazine</span>
            </button>
            <button
              type="button"
              onMouseEnter={() => setOpenMenuCat(null)}
              onClick={onOpenSizeGuide}
              className="px-3 py-1.5 text-xs font-medium text-zinc-600 hover:text-[#0A0A0A] whitespace-nowrap shrink-0 cursor-pointer"
            >
              SA Size Guide
            </button>
            <button
              type="button"
              onMouseEnter={() => setOpenMenuCat(null)}
              onClick={() => onNavigate({ page: 'bulk' })}
              className="px-3 py-1.5 text-xs font-semibold text-[#0F2547] hover:text-[#0A0A0A] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Institutional Bulk
            </button>
          </div>
        </div>

        {/* Mobile Search + Drawer Navigation */}
        {mobileMenuOpen && (
          <nav
            className="border-t border-zinc-200 bg-white px-4 py-4 lg:hidden space-y-3"
            aria-label="Mobile navigation"
          >
            <form
              onSubmit={(e) => {
                e.preventDefault();
                onNavigate({ page: 'shop', category: 'all' });
                setMobileMenuOpen(false);
              }}
              className="flex items-center gap-2 rounded-full border border-zinc-300 bg-zinc-50 px-3.5 py-2"
            >
              <Search className="h-4 w-4 text-zinc-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search uniforms, gowns, scrubs..."
                className="w-full bg-transparent text-xs focus:outline-none"
              />
            </form>

            <div className="grid grid-cols-2 gap-1.5">
              {TOP_LINKS.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => {
                    onNavigate(item.route);
                    setMobileMenuOpen(false);
                  }}
                  className={`px-3 py-2 text-left text-xs font-bold uppercase tracking-wider cursor-pointer ${
                    route.page === item.matchPage
                      ? 'bg-zinc-100 text-[#0A0A0A]'
                      : 'text-zinc-600'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  onNavigate({ page: 'orders' });
                  setMobileMenuOpen(false);
                }}
                className="px-3 py-2 text-left text-xs font-bold uppercase tracking-wider text-zinc-600 cursor-pointer"
              >
                My Orders
              </button>
            </div>

            <div className="border-t border-zinc-100 pt-3">
              <p className="px-3 text-[10px] font-bold uppercase tracking-widest text-zinc-400">
                Categories
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5 px-1">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      onNavigate({ page: 'shop', category: cat.id });
                      setMobileMenuOpen(false);
                    }}
                    className="border border-zinc-200 px-3 py-1.5 text-xs font-medium text-zinc-700 cursor-pointer"
                  >
                    {cat.shortLabel}
                  </button>
                ))}
              </div>
            </div>
          </nav>
        )}
      </header>

      {/* Fashion Nova Full-Width Mega-Menu Dropdown Panel */}
      {activeMegaMenu && (
        <div
          onMouseEnter={cancelCloseMenu}
          onMouseLeave={scheduleCloseMenu}
          className="absolute left-0 right-0 z-50 hidden lg:block border-b border-zinc-200 bg-white shadow-2xl"
        >
          <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-8 px-10 py-8">
            <div className="col-span-9 grid grid-cols-3 gap-8">
              {activeMegaMenu.columns.map((col) => (
                <div key={col.heading}>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#0A0A0A]">
                    {col.heading}
                  </h3>
                  <ul className="mt-3.5 space-y-2.5">
                    {col.links.map((link) => (
                      <li key={link.label}>
                        <button
                          type="button"
                          onClick={() => {
                            setOpenMenuCat(null);
                            if (link.action === 'bulk') {
                              onNavigate({ page: 'bulk' });
                            } else if (link.action === 'size-guide') {
                              onOpenSizeGuide();
                            } else if (link.action === 'whatsapp') {
                              onOpenWhatsApp();
                            } else if (link.action === 'orders') {
                              onNavigate({ page: 'orders' });
                            } else {
                              onNavigate({
                                page: 'shop',
                                category: link.category,
                                style: link.style,
                              });
                            }
                          }}
                          className="text-left text-xs text-zinc-600 transition-colors hover:text-[#0A0A0A] hover:underline underline-offset-2 cursor-pointer"
                        >
                          {link.label}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Right Featured Editorial Photo Card */}
            <div className="col-span-3">
              <button
                type="button"
                onClick={() => {
                  onNavigate({ page: 'shop', category: activeMegaMenu.id });
                  setOpenMenuCat(null);
                }}
                className="group block w-full text-left cursor-pointer"
              >
                <div className="aspect-[3/4] max-h-[260px] w-full overflow-hidden bg-[#F5F5F7]">
                  <img
                    src={activeMegaMenu.featureImage}
                    alt={activeMegaMenu.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <p className="mt-2.5 text-xs font-semibold text-[#0A0A0A] group-hover:underline">
                  {activeMegaMenu.featureCaption}
                </p>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
