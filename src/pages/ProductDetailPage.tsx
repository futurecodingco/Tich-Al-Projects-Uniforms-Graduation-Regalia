import {
  Check,
  ChevronRight,
  Heart,
  MessageCircle,
  Minus,
  Package,
  Plus,
  Ruler,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { ProductCard } from '../components/ProductCard';
import { PRODUCTS } from '../data/products';
import { PageRoute, Product } from '../types';
import { buildWhatsAppUrl, formatZAR, PAXI_STANDARD_FEE, WHATSAPP_NUMBER_DISPLAY } from '../utils/format';

interface ProductDetailPageProps {
  productId: string;
  wishlistIds: string[];
  onToggleSave: (productId: string) => void;
  onOpenSizeGuide: () => void;
  onNavigate: (next: PageRoute) => void;
  onAddToCart: (
    product: Product,
    size: string,
    color: string,
    quantity: number,
    embroideryNote?: string
  ) => void;
}

export function ProductDetailPage({
  productId,
  wishlistIds,
  onToggleSave,
  onOpenSizeGuide,
  onNavigate,
  onAddToCart,
}: ProductDetailPageProps) {
  const product = PRODUCTS.find((p) => p.id === productId) ?? PRODUCTS[0];

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] ?? 'M');
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name ?? 'Standard');
  const [quantity, setQuantity] = useState(1);
  const [embroideryNote, setEmbroideryNote] = useState('');

  useEffect(() => {
    setActiveImageIdx(0);
    setSelectedSize(product.sizes[0] ?? 'M');
    setSelectedColor(product.colors[0]?.name ?? 'Standard');
    setQuantity(1);
    setEmbroideryNote('');
  }, [product]);

  const isSaved = wishlistIds.includes(product.id);
  const isBulkTier = quantity >= product.bulkMinQty;
  const activeUnitPrice = isBulkTier ? product.bulkPrice : product.price;
  const lineTotal = activeUnitPrice * quantity;

  const relatedProducts = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 4);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddToCart(
      product,
      selectedSize,
      selectedColor,
      quantity,
      embroideryNote.trim() || undefined
    );
  };

  const whatsappDirectUrl = buildWhatsAppUrl(
    `Hello Tich & Al Projects! I am viewing "${product.name}" (SKU: ${product.sku}) in ${selectedColor}, Size ${selectedSize} (Qty: ${quantity}).${
      embroideryNote ? ` Custom Embroidery: ${embroideryNote}.` : ''
    } Could we chat about this item?`
  );

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-10 lg:py-12">
      {/* Breadcrumb */}
      <nav className="flex flex-wrap items-center gap-1.5 text-xs text-zinc-500" aria-label="Breadcrumb">
        <button
          type="button"
          onClick={() => onNavigate({ page: 'home' })}
          className="hover:text-[#0A0A0A] cursor-pointer"
        >
          Home
        </button>
        <ChevronRight className="h-3.5 w-3.5" />
        <button
          type="button"
          onClick={() => onNavigate({ page: 'shop', category: product.category })}
          className="hover:text-[#0A0A0A] cursor-pointer"
        >
          {product.categoryLabel}
        </button>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="font-semibold text-[#0A0A0A]">{product.name}</span>
      </nav>

      {/* Contiguous Purchase Module */}
      <div className="mt-6 grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Left: Sticky Gallery */}
        <div className="lg:col-span-7 lg:sticky lg:top-32">
          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:gap-4">
            {product.images.length > 1 && (
              <div className="flex gap-2.5 overflow-x-auto sm:flex-col sm:w-20 sm:shrink-0">
                {product.images.map((img, idx) => (
                  <button
                    key={`${img}-${idx}`}
                    type="button"
                    onClick={() => setActiveImageIdx(idx)}
                    className={`h-24 w-20 shrink-0 overflow-hidden border bg-[#F5F5F7] transition-all cursor-pointer ${
                      activeImageIdx === idx
                        ? 'border-[#0A0A0A] ring-1 ring-[#0A0A0A]'
                        : 'border-zinc-200 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${product.name} angle ${idx + 1}`}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}

            <div className="aspect-[3/4] w-full flex-1 overflow-hidden bg-[#F5F5F7]">
              <img
                src={product.images[activeImageIdx] ?? product.images[0]}
                alt={product.name}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>
        </div>

        {/* Right: Purchase Controls */}
        <form onSubmit={handleSubmit} className="lg:col-span-5 lg:sticky lg:top-32">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-zinc-500">
              <span>{product.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono">{product.sku}</span>
            </div>

            <button
              type="button"
              onClick={() => onToggleSave(product.id)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-600 hover:text-[#0A0A0A] cursor-pointer"
            >
              <Heart className={`h-4 w-4 ${isSaved ? 'fill-[#0A0A0A] text-[#0A0A0A]' : ''}`} />
              <span>{isSaved ? 'Saved' : 'Save'}</span>
            </button>
          </div>

          <h1 className="mt-2 font-display text-2xl font-extrabold text-[#0A0A0A] sm:text-3xl">
            {product.name}
          </h1>

          <div className="mt-3 flex flex-wrap items-baseline gap-3">
            <span className="text-2xl font-bold text-[#0A0A0A] tabular-nums">
              {formatZAR(activeUnitPrice)}
            </span>
            {product.bulkPrice < product.price &&
              (isBulkTier ? (
                <span className="text-xs font-semibold text-emerald-700">
                  Bulk Institutional Rate Applied ({product.bulkMinQty}+ units)
                </span>
              ) : (
                <span className="text-xs text-zinc-500 tabular-nums">
                  Bulk {product.bulkMinQty}+ units: {formatZAR(product.bulkPrice)} ea
                </span>
              ))}
          </div>

          <p className="mt-4 text-sm leading-relaxed text-zinc-600">{product.description}</p>
          <p className="mt-2 text-xs font-medium text-zinc-500">Fabric: {product.fabric}</p>

          {/* Colour Selector */}
          <div className="mt-6">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#0A0A0A]">
              <span>Colour / Trim</span>
              <span className="font-normal normal-case text-zinc-600">{selectedColor}</span>
            </div>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {product.colors.map((c) => (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => setSelectedColor(c.name)}
                  className={`flex items-center gap-2 border px-3 py-2 text-xs font-medium transition-colors cursor-pointer ${
                    selectedColor === c.name
                      ? 'border-[#0A0A0A] bg-zinc-50 text-[#0A0A0A]'
                      : 'border-zinc-200 text-zinc-600 hover:border-zinc-400'
                  }`}
                >
                  <span
                    className="h-3.5 w-3.5 rounded-full border border-zinc-300"
                    style={{ backgroundColor: c.hex }}
                  />
                  <span>{c.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Size Selector */}
          <div className="mt-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#0A0A0A]">
                Select Size
              </span>
              <button
                type="button"
                onClick={onOpenSizeGuide}
                className="inline-flex items-center gap-1 text-xs font-medium text-zinc-600 underline-offset-2 hover:text-[#0A0A0A] hover:underline cursor-pointer"
              >
                <Ruler className="h-3.5 w-3.5" />
                <span>SA Size Chart</span>
              </button>
            </div>

            <div className="mt-2.5 grid grid-cols-4 gap-2 sm:grid-cols-5">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  className={`border py-2.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    selectedSize === size
                      ? 'border-[#0A0A0A] bg-[#0A0A0A] text-white'
                      : 'border-zinc-200 bg-white text-[#0A0A0A] hover:border-zinc-400'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Embroidery Note */}
          {product.customizable && (
            <div className="mt-5">
              <label
                htmlFor="pdp-embroidery"
                className="block text-xs font-semibold uppercase tracking-wider text-[#0A0A0A]"
              >
                Custom School / Institution Embroidery (Optional)
              </label>
              <input
                id="pdp-embroidery"
                type="text"
                value={embroideryNote}
                onChange={(e) => setEmbroideryNote(e.target.value)}
                placeholder="e.g. Academy name, crest colours, or faculty sash trim"
                className="mt-2 w-full border border-zinc-300 px-3.5 py-2.5 text-sm focus:border-[#0A0A0A] focus:outline-none"
              />
            </div>
          )}

          {/* Quantity & Bulk Preset */}
          <div className="mt-5 flex items-center justify-between gap-4">
            <div>
              <span className="block text-xs font-semibold uppercase tracking-wider text-[#0A0A0A]">
                Quantity
              </span>
              <div className="mt-2 flex items-center border border-zinc-300">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="flex h-10 w-10 items-center justify-center text-zinc-700 hover:bg-zinc-100 cursor-pointer"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <input
                  type="number"
                  min={1}
                  max={1000}
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, Number(e.target.value) || 1))}
                  className="h-10 w-16 border-x border-zinc-300 text-center text-sm font-semibold tabular-nums focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="flex h-10 w-10 items-center justify-center text-zinc-700 hover:bg-zinc-100 cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {product.bulkPrice < product.price && quantity < product.bulkMinQty && (
              <button
                type="button"
                onClick={() => setQuantity(product.bulkMinQty)}
                className="mt-6 border border-[#0F2547] px-3.5 py-2.5 text-xs font-semibold text-[#0F2547] transition-colors hover:bg-[#0F2547] hover:text-white cursor-pointer whitespace-nowrap"
              >
                Apply Bulk ({product.bulkMinQty}+ pcs)
              </button>
            )}
          </div>

          {product.bulkPrice < product.price && isBulkTier && (
            <p className="mt-3 flex items-center gap-1.5 text-xs font-medium text-emerald-700">
              <Check className="h-4 w-4" />
              You save {formatZAR((product.price - product.bulkPrice) * quantity)} on this bulk order.
            </p>
          )}

          {/* Primary CTAs */}
          <div className="mt-6 space-y-2.5">
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 bg-[#0A0A0A] px-6 py-4 text-xs font-bold uppercase tracking-widest text-white transition-colors hover:bg-[#0F2547] cursor-pointer"
            >
              <span>Add to Bag</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{formatZAR(lineTotal)}</span>
            </button>

            <a
              href={whatsappDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 border border-[#075E54] bg-white px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[#075E54] transition-colors hover:bg-[#075E54] hover:text-white"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Ask About This Item on WhatsApp ({WHATSAPP_NUMBER_DISPLAY})</span>
            </a>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-2.5 border-t border-zinc-200 pt-4 text-xs text-zinc-600 sm:grid-cols-3">
            <div className="flex items-center gap-2">
              <Package className="h-4 w-4 text-[#0F2547] shrink-0" />
              <span>PAXI PEP Store ({formatZAR(PAXI_STANDARD_FEE)})</span>
            </div>
            <div className="flex items-center gap-2">
              <Truck className="h-4 w-4 text-[#0F2547] shrink-0" />
              <span>Free Courier Over R3,500</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-[#0F2547] shrink-0" />
              <span>JHB CBD Workshop Pickup</span>
            </div>
          </div>
        </form>
      </div>

      {/* Sticky Mobile Quick Add-to-Bag Dock (sits cleanly above MobileBottomNav) */}
      <div className="fixed bottom-[57px] inset-x-0 z-30 flex items-center justify-between gap-3 border-t border-zinc-200 bg-white/95 px-4 py-2.5 backdrop-blur-md lg:hidden shadow-[0_-4px_12px_rgba(0,0,0,0.06)]">
        <div className="min-w-0">
          <p className="truncate text-[11px] font-semibold text-zinc-500">
            Size {selectedSize} · {selectedColor}
          </p>
          <p className="text-sm font-extrabold text-[#0A0A0A] tabular-nums">
            {formatZAR(lineTotal)}
          </p>
        </div>
        <button
          type="button"
          onClick={() =>
            onAddToCart(
              product,
              selectedSize,
              selectedColor,
              quantity,
              embroideryNote.trim() || undefined
            )
          }
          className="shrink-0 bg-[#0A0A0A] px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-white active:bg-[#0F2547] cursor-pointer"
        >
          Add to Bag ({quantity})
        </button>
      </div>

      {/* Related Products Row */}
      {relatedProducts.length > 0 && (
        <section className="mt-16 border-t border-zinc-200 pt-12">
          <div className="flex items-end justify-between pb-6">
            <h2 className="font-display text-xl font-extrabold uppercase tracking-tight text-[#0A0A0A] sm:text-2xl">
              More in {product.categoryLabel}
            </h2>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'shop', category: product.category })}
              className="text-xs font-bold uppercase tracking-wider text-[#0A0A0A] hover:underline cursor-pointer"
            >
              View All
            </button>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {relatedProducts.map((rel) => (
              <ProductCard
                key={rel.id}
                product={rel}
                isSaved={wishlistIds.includes(rel.id)}
                onToggleSave={onToggleSave}
                onSelect={(p) => onNavigate({ page: 'product', productId: p.id })}
                onQuickAdd={(p, size, color) => onAddToCart(p, size, color, 1)}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
