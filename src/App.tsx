import { Check } from 'lucide-react';
import { useEffect, useState } from 'react';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { MobileBottomNav } from './components/MobileBottomNav';
import { Navbar } from './components/Navbar';
import { SizeGuideModal } from './components/SizeGuideModal';
import { WhatsAppWidget } from './components/WhatsAppWidget';
import { WishlistDrawer } from './components/WishlistDrawer';
import { PRODUCTS } from './data/products';
import { AboutPage } from './pages/AboutPage';
import { BulkOrdersPage } from './pages/BulkOrdersPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { MagazinePage } from './pages/MagazinePage';
import { OrdersPage } from './pages/OrdersPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ShopPage } from './pages/ShopPage';
import { CartItem, CategoryId, ConfirmedOrder, PageRoute, Product } from './types';

const STORAGE_CART_KEY = 'tich_al_cart_v1';
const STORAGE_ORDERS_KEY = 'tich_al_orders_v1';
const STORAGE_WISHLIST_KEY = 'tich_al_wishlist_v1';

function parseHashRoute(): PageRoute {
  const hash = window.location.hash.replace(/^#/, '');
  const raw = hash || window.location.pathname;
  if (!raw || raw === '/') return { page: 'home' };
  const [pathPart, queryPart] = raw.split('?');
  const parts = pathPart.split('/').filter(Boolean);
  const styleParam = queryPart ? new URLSearchParams(queryPart).get('style') ?? undefined : undefined;

  if (parts[0] === 'shop') {
    const cat = (parts[1] as CategoryId) || 'all';
    return { page: 'shop', category: cat, style: styleParam };
  }
  if (parts[0] === 'product' && parts[1]) {
    return { page: 'product', productId: parts[1] };
  }
  if (parts[0] === 'bulk-orders') return { page: 'bulk' };
  if (parts[0] === 'about') return { page: 'about' };
  if (parts[0] === 'contact') return { page: 'contact' };
  if (parts[0] === 'orders') return { page: 'orders' };
  if (parts[0] === 'checkout') return { page: 'checkout' };
  if (parts[0] === 'magazine' || parts[0] === 'catalogue') return { page: 'magazine' };
  return { page: 'home' };
}

function serializeRoute(route: PageRoute): string {
  switch (route.page) {
    case 'home':
      return '#/';
    case 'shop': {
      const base = route.category === 'all' ? '#/shop' : `#/shop/${route.category}`;
      return route.style ? `${base}?style=${encodeURIComponent(route.style)}` : base;
    }
    case 'product':
      return `#/product/${route.productId}`;
    case 'bulk':
      return '#/bulk-orders';
    case 'about':
      return '#/about';
    case 'contact':
      return '#/contact';
    case 'orders':
      return '#/orders';
    case 'checkout':
      return '#/checkout';
    case 'magazine':
      return '#/magazine';
  }
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() => parseHashRoute());
  const [searchQuery, setSearchQuery] = useState('');
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [whatsAppOpen, setWhatsAppOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_CART_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_WISHLIST_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [recentOrders, setRecentOrders] = useState<ConfirmedOrder[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_ORDERS_KEY);
      return saved ? (JSON.parse(saved) as ConfirmedOrder[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute());
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_WISHLIST_KEY, JSON.stringify(wishlistIds));
    } catch {
      // ignore
    }
  }, [wishlistIds]);

  const navigate = (next: PageRoute) => {
    const targetHash = serializeRoute(next);
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    setRoute(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2600);
  };

  const toggleSaveProduct = (productId: string) => {
    setWishlistIds((prev) => {
      const exists = prev.includes(productId);
      const next = exists ? prev.filter((id) => id !== productId) : [productId, ...prev];
      showToast(exists ? 'Removed from Saved Items' : 'Saved to Shortlist');
      return next;
    });
  };

  const addToCart = (
    product: Product,
    size: string,
    color: string,
    quantity = 1,
    embroideryNote?: string
  ) => {
    const itemKey = `${product.id}__${size}__${color}__${embroideryNote ?? ''}`;
    setCart((prev) => {
      const existing = prev.find((i) => i.cartItemId === itemKey);
      if (existing) {
        return prev.map((i) =>
          i.cartItemId === itemKey ? { ...i, quantity: i.quantity + quantity } : i
        );
      }
      return [
        ...prev,
        {
          cartItemId: itemKey,
          product,
          selectedSize: size,
          selectedColor: color,
          quantity,
          embroideryNote,
        },
      ];
    });
    showToast(`Added ${quantity} × ${product.name} (${size}) to Bag`);
  };

  const updateCartQty = (cartItemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.cartItemId === cartItemId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeCartItem = (cartItemId: string) => {
    setCart((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
  };

  const handleOrderComplete = (order: ConfirmedOrder) => {
    setRecentOrders((prev) => {
      const updated = [order, ...prev.slice(0, 9)];
      try {
        localStorage.setItem(STORAGE_ORDERS_KEY, JSON.stringify(updated));
      } catch {
        // ignore
      }
      return updated;
    });
    setCart([]);
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const wishlistProducts = PRODUCTS.filter((p) => wishlistIds.includes(p.id));

  return (
    <div
      className={`flex min-h-screen flex-col bg-white text-[#0A0A0A] ${
        route.page === 'product' ? 'pb-32 lg:pb-0' : 'pb-16 lg:pb-0'
      }`}
    >
      <Navbar
        route={route}
        onNavigate={navigate}
        cartCount={cartCount}
        wishlistCount={wishlistProducts.length}
        onOpenCart={() => setCartOpen(true)}
        onOpenWishlist={() => setWishlistOpen(true)}
        onOpenSizeGuide={() => setSizeGuideOpen(true)}
        onOpenWhatsApp={() => setWhatsAppOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <main className="flex-1">
        {route.page === 'home' && (
          <HomePage
            wishlistIds={wishlistIds}
            onToggleSave={toggleSaveProduct}
            onNavigate={navigate}
            onQuickAdd={(p, size, color) => addToCart(p, size, color, 1)}
          />
        )}

        {route.page === 'shop' && (
          <ShopPage
            initialCategory={route.category}
            styleFilter={route.style}
            searchQuery={searchQuery}
            wishlistIds={wishlistIds}
            onToggleSave={toggleSaveProduct}
            onSearchChange={setSearchQuery}
            onNavigate={navigate}
            onQuickAdd={(p, size, color) => addToCart(p, size, color, 1)}
          />
        )}

        {route.page === 'product' && (
          <ProductDetailPage
            productId={route.productId}
            wishlistIds={wishlistIds}
            onToggleSave={toggleSaveProduct}
            onOpenSizeGuide={() => setSizeGuideOpen(true)}
            onNavigate={navigate}
            onAddToCart={(product, size, color, qty, note) => {
              addToCart(product, size, color, qty, note);
              setCartOpen(true);
            }}
          />
        )}

        {route.page === 'bulk' && <BulkOrdersPage onNavigate={navigate} />}
        {route.page === 'about' && <AboutPage onNavigate={navigate} />}
        {route.page === 'contact' && <ContactPage onNavigate={navigate} />}
        {route.page === 'orders' && (
          <OrdersPage orders={recentOrders} onNavigate={navigate} />
        )}
        {route.page === 'checkout' && (
          <CheckoutPage
            items={cart}
            onNavigate={navigate}
            onOrderComplete={handleOrderComplete}
          />
        )}
        {route.page === 'magazine' && (
          <MagazinePage
            onNavigate={navigate}
            onQuickAdd={(p, size, color) => addToCart(p, size, color, 1)}
            onOpenSizeGuide={() => setSizeGuideOpen(true)}
          />
        )}
      </main>

      <Footer
        onNavigate={navigate}
        onOpenSizeGuide={() => setSizeGuideOpen(true)}
      />

      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={updateCartQty}
        onRemoveItem={removeCartItem}
        onCheckout={() => {
          setCartOpen(false);
          navigate({ page: 'checkout' });
        }}
      />

      <WishlistDrawer
        open={wishlistOpen}
        items={wishlistProducts}
        onClose={() => setWishlistOpen(false)}
        onRemove={toggleSaveProduct}
        onMoveToBag={(p) => {
          addToCart(p, p.sizes[0] ?? 'M', p.colors[0]?.name ?? 'Standard', 1);
          setCartOpen(true);
        }}
        onSelectProduct={(id) => navigate({ page: 'product', productId: id })}
      />

      <SizeGuideModal
        open={sizeGuideOpen}
        onClose={() => setSizeGuideOpen(false)}
      />

      <MobileBottomNav
        route={route}
        cartCount={cartCount}
        onNavigate={navigate}
        onOpenCart={() => setCartOpen(true)}
        onOpenWhatsApp={() => setWhatsAppOpen((prev) => !prev)}
      />

      <WhatsAppWidget
        externalOpen={whatsAppOpen}
        onToggleExternal={setWhatsAppOpen}
      />

      {toastMessage && (
        <div className="fixed bottom-20 left-1/2 z-50 flex w-[calc(100%-24px)] max-w-md -translate-x-1/2 items-center justify-between gap-3 bg-[#0A0A0A] px-4 py-3 text-xs font-semibold text-white shadow-xl lg:bottom-5 lg:w-auto">
          <div className="flex min-w-0 items-center gap-2.5">
            <Check className="h-4 w-4 text-[#E5C158] shrink-0" />
            <span className="truncate">{toastMessage}</span>
          </div>
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="shrink-0 underline underline-offset-2 text-[#E5C158] hover:text-white cursor-pointer whitespace-nowrap"
          >
            View Bag
          </button>
        </div>
      )}
    </div>
  );
}
