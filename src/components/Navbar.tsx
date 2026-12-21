import {
  BookOpen,
  ChevronDown,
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
    text: 'PAXI PEP Store Delivery (From R60) · FREE SA Delivery Over R3,500!',
    cta: 'Shop Now',
    route: { page: 'shop', category: 'all' } as PageRoute,
  },
  {
    text: 'NEW Winter Wear Tracksuits: 2PC R330 · 4PC + Beanie & Scarf R400 (Incl. Logo & Polar Fleece)',
    cta: 'Shop Tracksuits',
    route: { page: 'shop', category: 'winter' } as PageRoute,
  },
  {
    text: 'Summer Wear: 2PC Short / Girls Skort R280 · 3PC + Hat R330 (Incl. Logo)',
    cta: 'Shop Summer',
    route: { page: 'shop', category: 'summer' } as PageRoute,
  },
  {
    text: 'Graduation: Diploma R450–R800 · Degree R550–R950 · Hats R100/R120 · Clergy Shirts R250 (XS–4XL)',
    cta: 'Shop Regalia',
    route: { page: 'shop', category: 'graduation' } as PageRoute,
  },
  {
    text: 'Pre-School Mattresses (R120 & R150) + Plastic Tables & Chairs Now Live',
    cta: 'View Catalog',
    route: { page: 'shop', category: 'preschool' } as PageRoute,
  },
  {
    text: `We Supply Zimbabwe, Namibia & Botswana (At Client's Cost) · ${WHATSAPP_NUMBER_DISPLAY}`,
    cta: 'Export Quote',
    route: { page: 'bulk' } as PageRoute,
  },
  {
    text: 'Flip Through Our Interactive 2026 Lookbook Magazine',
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
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [expandedMobileCat, setExpandedMobileCat] = useState<Exclude<CategoryId, 'all'> | null>('summer');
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
                placeholder="Search tracksuits, summer wear, mattresses, gowns..."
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

          {/* Right Utility Icons: Mobile Search, Orders, Wishlist, Bag */}
          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => {
                setMobileSearchOpen((s) => !s);
                setMobileMenuOpen(false);
              }}
              aria-label="Search catalog"
              className="flex h-9 w-9 items-center justify-center rounded-full text-zinc-700 hover:bg-zinc-100 md:hidden cursor-pointer"
            >
              {mobileSearchOpen ? <X className="h-4.5 w-4.5" /> : <Search className="h-4.5 w-4.5" />}
            </button>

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
              className="relative flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-[#0A0A0A] cursor-pointer"
            >
              <Heart className="h-4.5 w-4.5" />
              {wishlistCount > 0 && (
                <span className="absolute right-0.5 top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#0F2547] px-1 text-[10px] font-bold text-white tabular-nums">
                  {wishlistCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              className="flex items-center gap-2 bg-[#0A0A0A] px-3 py-2 sm:px-3.5 sm:py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#0F2547] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="hidden sm:inline">Bag</span>
              <span className="tabular-nums font-mono text-[11px]">({cartCount})</span>
            </button>
          </div>
        </div>

        {/* Mobile Quick Search Bar (Expandable on tap) */}
        {mobileSearchOpen && (
          <div className="border-t border-zinc-100 bg-zinc-50 px-4 py-2.5 md:hidden">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setMobileSearchOpen(false);
                onNavigate({ page: 'shop', category: 'all' });
              }}
              className="flex items-center gap-2 rounded-full border border-zinc-300 bg-white px-3.5 py-2"
            >
              <Search className="h-4 w-4 text-zinc-400 shrink-0" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search tracksuits, summer wear, mattresses..."
                className="w-full bg-transparent text-xs focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  className="text-[11px] font-semibold text-zinc-500 cursor-pointer"
                >
                  Clear
                </button>
              )}
            </form>
            {liveSearchResults.length > 0 && (
              <ul className="mt-2 divide-y divide-zinc-200 border border-zinc-200 bg-white">
                {liveSearchResults.map((p) => (
                  <li key={p.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setMobileSearchOpen(false);
                        onNavigate({ page: 'product', productId: p.id });
                      }}
                      className="flex w-full items-center gap-3 px-3 py-2 text-left cursor-pointer"
                    >
                      <img
                        src={p.images[0]}
                        alt={p.name}
                        referrerPolicy="no-referrer"
                        className="h-10 w-8 shrink-0 object-cover bg-zinc-100"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-semibold text-[#0A0A0A]">{p.name}</p>
                        <p className="text-[10px] text-zinc-500">{p.categoryLabel}</p>
                      </div>
                      <span className="text-xs font-bold tabular-nums">{formatZAR(p.price)}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {/* Mobile Horizontal Category Quick-Scroller (< lg) */}
        <div className="border-t border-zinc-100 bg-white lg:hidden">
          <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto px-3 py-2">
            {CATEGORIES.map((cat) => {
              const isActivePage = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    onNavigate({ page: 'shop', category: cat.id });
                    setMobileMenuOpen(false);
                  }}
                  className={`rounded-full px-3 py-1.5 text-[11px] font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActivePage
                      ? 'bg-[#0A0A0A] text-white'
                      : 'border border-zinc-200 bg-zinc-50 text-zinc-700'
                  }`}
                >
                  {cat.shortLabel}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => onNavigate({ page: 'magazine' })}
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[11px] font-bold whitespace-nowrap shrink-0 cursor-pointer ${
                route.page === 'magazine'
                  ? 'bg-[#0F2547] text-white'
                  : 'border border-[#0F2547]/30 bg-[#0F2547]/5 text-[#0F2547]'
              }`}
            >
              <BookOpen className="h-3 w-3" />
              <span>2026 Magazine</span>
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

        {/* Mobile Search + Accordion Drawer Navigation */}
        {mobileMenuOpen && (
          <nav
            className="max-h-[75vh] overflow-y-auto border-t border-zinc-200 bg-white px-4 py-4 lg:hidden space-y-4"
            aria-label="Mobile navigation"
          >
            <div className="grid grid-cols-2 gap-1.5">
              {TOP_LINKS.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => {
                    onNavigate(item.route);
                    setMobileMenuOpen(false);
                  }}
                  className={`px-3 py-2.5 text-left text-xs font-bold uppercase tracking-wider cursor-pointer ${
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
                className="px-3 py-2.5 text-left text-xs font-bold uppercase tracking-wider text-zinc-600 cursor-pointer"
              >
                My Orders
              </button>
              <button
                type="button"
                onClick={() => {
                  onOpenSizeGuide();
                  setMobileMenuOpen(false);
                }}
                className="px-3 py-2.5 text-left text-xs font-bold uppercase tracking-wider text-[#0F2547] cursor-pointer"
              >
                SA Size Guide
              </button>
            </div>

            <div className="border-t border-zinc-200 pt-3 space-y-1">
              <p className="px-1 pb-1 text-[10px] font-bold uppercase tracking-widest text-zinc-400">
                Shop Departments &amp; Sub-Collections
              </p>
              {CATEGORIES.filter((c): c is { id: Exclude<CategoryId, 'all'>; label: string; shortLabel: string; description: string } => c.id !== 'all').map((cat) => {
                const menu = MEGA_MENUS[cat.id];
                const isExpanded = expandedMobileCat === cat.id;
                return (
                  <div key={cat.id} className="border-b border-zinc-100">
                    <button
                      type="button"
                      onClick={() => setExpandedMobileCat(isExpanded ? null : cat.id)}
                      className="flex w-full items-center justify-between py-2.5 px-1 text-left text-xs font-bold text-[#0A0A0A] cursor-pointer"
                    >
                      <span>{cat.shortLabel}</span>
                      <ChevronDown
                        className={`h-4 w-4 text-zinc-400 transition-transform ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isExpanded && (
                      <div className="pb-3 pl-2 space-y-2">
                        <button
                          type="button"
                          onClick={() => {
                            onNavigate({ page: 'shop', category: cat.id });
                            setMobileMenuOpen(false);
                          }}
                          className="block text-xs font-bold text-[#0F2547] underline cursor-pointer"
                        >
                          Shop All {cat.shortLabel} →
                        </button>
                        <div className="grid grid-cols-2 gap-1.5">
                          {menu.columns
                            .flatMap((col) => col.links)
                            .filter((l) => !l.action)
                            .slice(0, 8)
                            .map((link) => (
                              <button
                                key={link.label}
                                type="button"
                                onClick={() => {
                                  onNavigate({
                                    page: 'shop',
                                    category: link.category,
                                    style: link.style,
                                  });
                                  setMobileMenuOpen(false);
                                }}
                                className="truncate py-1 text-left text-[11px] text-zinc-600 hover:text-[#0A0A0A] cursor-pointer"
                              >
                                {link.label}
                              </button>
                            ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="border border-zinc-200 bg-zinc-50 p-3 text-[11px] text-zinc-600">
              <strong className="text-[#0A0A0A]">PAXI PEP Store (R60)</strong> · SA Courier · Free Over R3,500 · Zimbabwe, Namibia &amp; Botswana (Client&apos;s Cost)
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
