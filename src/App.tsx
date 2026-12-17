import { Check } from 'lucide-react';
import { useEffect, useState } from 'react';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { Navbar, PageRoute } from './components/Navbar';
import { WhatsAppWidget } from './components/WhatsAppWidget';
import { AboutPage } from './pages/AboutPage';
import { BulkOrdersPage } from './pages/BulkOrdersPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ShopPage } from './pages/ShopPage';
import { CartItem, CategoryId, ConfirmedOrder, Product } from './types';

const STORAGE_CART_KEY = 'tich_al_cart_v1';
const STORAGE_ORDERS_KEY = 'tich_al_orders_v1';

function parseHashRoute(): PageRoute {
  const hash = window.location.hash.replace(/^#/, '');
  const raw = hash || window.location.pathname;
  if (!raw || raw === '/') return { page: 'home' };
  const parts = raw.split('/').filter(Boolean);
  if (parts[0] === 'shop') {
    const cat = (parts[1] as CategoryId) || 'all';
    return { page: 'shop', category: cat };
  }
  if (parts[0] === 'product' && parts[1]) {
    return { page: 'product', productId: parts[1] };
  }
  if (parts[0] === 'bulk-orders') return { page: 'bulk' };
  if (parts[0] === 'about') return { page: 'about' };
  if (parts[0] === 'contact') return { page: 'contact' };
  if (parts[0] === 'checkout') return { page: 'checkout' };
  return { page: 'home' };
}

function serializeRoute(route: PageRoute): string {
  switch (route.page) {
    case 'home':
      return '#/';
    case 'shop':
      return route.category === 'all' ? '#/shop' : `#/shop/${route.category}`;
    case 'product':
      return `#/product/${route.productId}`;
    case 'bulk':
      return '#/bulk-orders';
    case 'about':
      return '#/about';
    case 'contact':
      return '#/contact';
    case 'checkout':
      return '#/checkout';
  }
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() => parseHashRoute());
  const [searchQuery, setSearchQuery] = useState('');
  const [cartOpen, setCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_CART_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [, setRecentOrders] = useState<ConfirmedOrder[]>(() => {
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
      // ignore storage errors
    }
  }, [cart]);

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
      const updated = [order, ...prev.slice(0, 4)];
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

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0A0A0A]">
      <Navbar
        route={route}
        onNavigate={navigate}
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <main className="flex-1">
        {route.page === 'home' && (
          <HomePage
            onNavigate={navigate}
            onQuickAdd={(p, size, color) => addToCart(p, size, color, 1)}
          />
        )}

        {route.page === 'shop' && (
          <ShopPage
            initialCategory={route.category}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onNavigate={navigate}
            onQuickAdd={(p, size, color) => addToCart(p, size, color, 1)}
          />
        )}

        {route.page === 'product' && (
          <ProductDetailPage
            productId={route.productId}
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
        {route.page === 'checkout' && (
          <CheckoutPage
            items={cart}
            onNavigate={navigate}
            onOrderComplete={handleOrderComplete}
          />
        )}
      </main>

      <Footer onNavigate={navigate} />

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

      <WhatsAppWidget />

      {toastMessage && (
        <div className="fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-3 bg-[#0A0A0A] px-5 py-3 text-xs font-semibold text-white shadow-xl">
          <Check className="h-4 w-4 text-[#E5C158] shrink-0" />
          <span className="whitespace-nowrap">{toastMessage}</span>
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="ml-1 underline underline-offset-2 text-[#E5C158] hover:text-white cursor-pointer whitespace-nowrap"
          >
            View Bag
          </button>
        </div>
      )}
    </div>
  );
}
