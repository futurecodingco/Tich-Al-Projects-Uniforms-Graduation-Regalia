import { Check, Eye, Heart, Plus } from 'lucide-react';
import { useState } from 'react';
import { Product } from '../types';
import { formatZAR } from '../utils/format';

interface ProductCardProps {
  product: Product;
  isSaved?: boolean;
  onToggleSave?: (productId: string) => void;
  onSelect: (product: Product) => void;
  onQuickAdd: (product: Product, size: string, color: string) => void;
}

export function ProductCard({
  product,
  isSaved = false,
  onToggleSave,
  onSelect,
  onQuickAdd,
}: ProductCardProps) {
  const [imgError, setImgError] = useState(false);
  const [addedSize, setAddedSize] = useState<string | null>(null);
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);

  const primaryImage = product.images[0];
  const secondaryImage = product.images[1] ?? product.images[0];
  const activeColor = product.colors[selectedColorIdx]?.name ?? product.colors[0]?.name ?? 'Standard';

  const handleQuickSize = (e: React.MouseEvent, size: string) => {
    e.stopPropagation();
    onQuickAdd(product, size, activeColor);
    setAddedSize(size);
    window.setTimeout(() => setAddedSize(null), 1200);
  };

  return (
    <article className="group flex flex-col bg-white">
      <div
        onClick={() => onSelect(product)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect(product);
          }
        }}
        className="relative aspect-[3/4] w-full overflow-hidden bg-[#F5F5F7] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0A0A0A]"
      >
        {!imgError ? (
          <>
            <img
              src={primaryImage}
              alt={product.name}
              referrerPolicy="no-referrer"
              loading="lazy"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03]"
            />
            {secondaryImage !== primaryImage && (
              <img
                src={secondaryImage}
                alt={`${product.name} alternate view`}
                referrerPolicy="no-referrer"
                loading="lazy"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100"
              />
            )}
          </>
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-zinc-100 to-zinc-200 p-6 text-center">
            <span className="font-display text-lg font-bold text-[#0F2547]">TICH &amp; AL</span>
            <span className="mt-1 text-xs text-zinc-500">{product.name}</span>
          </div>
        )}

        {/* Top-Left Wishlist Heart (always visible on mobile touch, hover-reveal on desktop) */}
        {onToggleSave && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleSave(product.id);
            }}
            aria-label={isSaved ? `Remove ${product.name} from saved` : `Save ${product.name}`}
            className={`absolute left-2 top-2 sm:left-2.5 sm:top-2.5 flex h-8 w-8 items-center justify-center backdrop-blur-sm transition-colors cursor-pointer ${
              isSaved
                ? 'bg-[#0A0A0A] text-white opacity-100'
                : 'bg-white/90 text-[#0A0A0A] opacity-100 sm:opacity-0 sm:group-hover:opacity-100 hover:bg-[#0A0A0A] hover:text-white'
            }`}
          >
            <Heart className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
          </button>
        )}

        {/* Top-Right Quick-View */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onSelect(product);
          }}
          aria-label={`View ${product.name}`}
          className="absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center bg-white/90 text-[#0A0A0A] opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100 hover:bg-[#0A0A0A] hover:text-white cursor-pointer"
        >
          <Eye className="h-4 w-4" />
        </button>

        {/* Hover Quick-Add Size Bar */}
        <div
          onClick={(e) => e.stopPropagation()}
          className="absolute inset-x-2 bottom-2 translate-y-2 bg-white/95 p-2 opacity-0 backdrop-blur-sm transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100 hidden sm:block"
        >
          <div className="mb-1.5 flex items-center justify-between text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
            <span>Quick Add Size</span>
            {addedSize && (
              <span className="inline-flex items-center gap-0.5 text-emerald-700">
                <Check className="h-3 w-3" /> Added {addedSize}
              </span>
            )}
          </div>
          <div className="flex flex-wrap gap-1">
            {product.sizes.slice(0, 6).map((size) => (
              <button
                key={size}
                type="button"
                onClick={(e) => handleQuickSize(e, size)}
                className="min-w-[32px] flex-1 border border-zinc-200 bg-white px-1.5 py-1 text-[11px] font-semibold text-[#0A0A0A] transition-colors hover:border-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white cursor-pointer whitespace-nowrap"
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Metadata */}
      <div className="flex flex-1 flex-col pt-3">
        <div className="flex items-center justify-between gap-2 text-[11px] font-medium uppercase tracking-wider text-zinc-500">
          <span className="truncate">{product.categoryLabel}</span>
          {product.tag && (
            <span className="shrink-0 font-semibold text-[#0F2547]">{product.tag}</span>
          )}
        </div>

        <button
          type="button"
          onClick={() => onSelect(product)}
          className="mt-1 text-left font-display text-[15px] font-semibold leading-snug text-[#0A0A0A] transition-colors hover:text-[#0F2547] line-clamp-2 cursor-pointer"
        >
          {product.name}
        </button>

        {/* Color Swatches */}
        <div className="mt-2 flex items-center gap-1.5">
          {product.colors.map((color, idx) => (
            <button
              key={color.name}
              type="button"
              onClick={() => setSelectedColorIdx(idx)}
              title={color.name}
              aria-label={`Select colour ${color.name}`}
              className={`h-3.5 w-3.5 rounded-full border transition-transform cursor-pointer ${
                selectedColorIdx === idx
                  ? 'border-[#0A0A0A] ring-1 ring-[#0A0A0A] ring-offset-1 scale-110'
                  : 'border-zinc-300 hover:scale-105'
              }`}
              style={{ backgroundColor: color.hex }}
            />
          ))}
          <span className="ml-1 truncate text-[11px] text-zinc-500">{activeColor}</span>
        </div>

        {/* Price Row */}
        <div className="mt-auto flex items-end justify-between gap-2 pt-2.5">
          <div>
            <p className="text-[15px] font-bold text-[#0A0A0A] tabular-nums">
              {formatZAR(product.price)}
            </p>
            {product.bulkPrice < product.price && (
              <p className="text-[11px] text-zinc-500 tabular-nums">
                {product.bulkMinQty}+ units: {formatZAR(product.bulkPrice)} ea
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={(e) => handleQuickSize(e, product.sizes[0])}
            className="inline-flex sm:hidden min-h-[34px] items-center gap-1 border border-[#0A0A0A] bg-[#0A0A0A] px-2.5 py-1.5 text-[11px] font-bold uppercase tracking-wide text-white active:bg-[#0F2547] cursor-pointer whitespace-nowrap shrink-0"
          >
            <Plus className="h-3 w-3" /> Add
          </button>
        </div>
      </div>
    </article>
  );
}
