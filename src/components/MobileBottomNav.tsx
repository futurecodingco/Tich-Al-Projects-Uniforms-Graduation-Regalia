import { BookOpen, Home, MessageCircle, ShoppingBag, Store } from 'lucide-react';
import { PageRoute } from '../types';

interface MobileBottomNavProps {
  route: PageRoute;
  cartCount: number;
  onNavigate: (next: PageRoute) => void;
  onOpenCart: () => void;
  onOpenWhatsApp: () => void;
}

export function MobileBottomNav({
  route,
  cartCount,
  onNavigate,
  onOpenCart,
  onOpenWhatsApp,
}: MobileBottomNavProps) {
  const isHome = route.page === 'home';
  const isShop = route.page === 'shop' || route.page === 'product';
  const isMagazine = route.page === 'magazine';

  return (
    <nav
      aria-label="Mobile quick actions"
      className="fixed bottom-0 inset-x-0 z-40 grid grid-cols-5 border-t border-zinc-200 bg-white/95 backdrop-blur-md pb-[env(safe-area-inset-bottom)] lg:hidden shadow-[0_-4px_20px_rgba(0,0,0,0.06)]"
    >
      <button
        type="button"
        onClick={() => onNavigate({ page: 'home' })}
        className={`flex flex-col items-center justify-center gap-0.5 py-2.5 text-[10px] font-semibold tracking-wide cursor-pointer ${
          isHome ? 'text-[#0A0A0A] font-bold' : 'text-zinc-500'
        }`}
      >
        <Home className={`h-4.5 w-4.5 ${isHome ? 'stroke-[2.4]' : ''}`} />
        <span>Home</span>
      </button>

      <button
        type="button"
        onClick={() => onNavigate({ page: 'shop', category: 'all' })}
        className={`flex flex-col items-center justify-center gap-0.5 py-2.5 text-[10px] font-semibold tracking-wide cursor-pointer ${
          isShop ? 'text-[#0A0A0A] font-bold' : 'text-zinc-500'
        }`}
      >
        <Store className={`h-4.5 w-4.5 ${isShop ? 'stroke-[2.4]' : ''}`} />
        <span>Shop</span>
      </button>

      <button
        type="button"
        onClick={() => onNavigate({ page: 'magazine' })}
        className={`flex flex-col items-center justify-center gap-0.5 py-2.5 text-[10px] font-semibold tracking-wide cursor-pointer ${
          isMagazine ? 'text-[#0F2547] font-bold' : 'text-zinc-500'
        }`}
      >
        <BookOpen className={`h-4.5 w-4.5 ${isMagazine ? 'stroke-[2.4]' : ''}`} />
        <span>Catalog</span>
      </button>

      <button
        type="button"
        onClick={onOpenCart}
        className="relative flex flex-col items-center justify-center gap-0.5 py-2.5 text-[10px] font-semibold tracking-wide text-zinc-700 cursor-pointer"
      >
        <div className="relative">
          <ShoppingBag className="h-4.5 w-4.5" />
          {cartCount > 0 && (
            <span className="absolute -right-2 -top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#0A0A0A] px-1 text-[9px] font-bold text-white tabular-nums">
              {cartCount}
            </span>
          )}
        </div>
        <span>Bag</span>
      </button>

      <button
        type="button"
        onClick={onOpenWhatsApp}
        className="flex flex-col items-center justify-center gap-0.5 py-2.5 text-[10px] font-bold tracking-wide text-[#075E54] cursor-pointer"
      >
        <MessageCircle className="h-4.5 w-4.5 text-[#075E54]" />
        <span>WhatsApp</span>
      </button>
    </nav>
  );
}
