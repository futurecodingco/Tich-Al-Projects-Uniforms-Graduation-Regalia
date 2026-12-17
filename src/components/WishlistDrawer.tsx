import { Heart, MessageCircle, ShoppingBag, Trash2, X } from 'lucide-react';
import { Product } from '../types';
import { buildWhatsAppUrl, formatZAR } from '../utils/format';

interface WishlistDrawerProps {
  open: boolean;
  items: Product[];
  onClose: () => void;
  onRemove: (productId: string) => void;
  onMoveToBag: (product: Product) => void;
  onSelectProduct: (productId: string) => void;
}

export function WishlistDrawer({
  open,
  items,
  onClose,
  onRemove,
  onMoveToBag,
  onSelectProduct,
}: WishlistDrawerProps) {
  if (!open) return null;

  const whatsappShortlist = items
    .map((p) => `• ${p.name} (${p.sku}) — ${formatZAR(p.price)}`)
    .join('\n');

  const whatsappHref = buildWhatsAppUrl(
    `Hello Tich & Al Projects! Here is my saved uniform shortlist:\n\n${whatsappShortlist}`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Saved Items"
    >
      <div
        className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-zinc-200 px-6 py-4">
          <div className="flex items-center gap-2">
            <Heart className="h-4.5 w-4.5 text-[#0A0A0A]" />
            <h2 className="font-display text-base font-bold uppercase tracking-wide text-[#0A0A0A]">
              Saved Items <span className="tabular-nums text-zinc-500">({items.length})</span>
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close saved items"
            className="p-1.5 text-zinc-500 hover:text-[#0A0A0A] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <Heart className="h-10 w-10 text-zinc-300" />
              <p className="mt-3 font-display text-base font-semibold text-[#0A0A0A]">
                No saved uniforms yet
              </p>
              <p className="mt-1 max-w-xs text-xs text-zinc-500">
                Tap the heart icon on any uniform or graduation set to save a shortlist for your school or family.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-zinc-200">
              {items.map((product) => (
                <li key={product.id} className="flex gap-4 py-4">
                  <button
                    type="button"
                    onClick={() => {
                      onSelectProduct(product.id);
                      onClose();
                    }}
                    className="h-24 w-20 shrink-0 bg-[#F5F5F7] overflow-hidden cursor-pointer"
                  >
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  </button>

                  <div className="flex flex-1 flex-col justify-between min-w-0">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            onSelectProduct(product.id);
                            onClose();
                          }}
                          className="text-left text-sm font-semibold text-[#0A0A0A] hover:underline cursor-pointer"
                        >
                          {product.name}
                        </button>
                        <button
                          type="button"
                          onClick={() => onRemove(product.id)}
                          aria-label={`Remove ${product.name}`}
                          className="text-zinc-400 hover:text-red-600 cursor-pointer shrink-0"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <p className="mt-1 text-xs text-zinc-500">{product.categoryLabel}</p>
                      <p className="mt-1 text-sm font-bold text-[#0A0A0A] tabular-nums">
                        {formatZAR(product.price)}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        onMoveToBag(product);
                        onRemove(product.id);
                      }}
                      className="mt-2 inline-flex items-center justify-center gap-1.5 bg-[#0A0A0A] px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-white hover:bg-[#0F2547] cursor-pointer"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" />
                      <span>Move to Bag</span>
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-zinc-200 bg-zinc-50 px-6 py-4">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 border border-[#075E54] bg-white py-3 text-xs font-bold uppercase tracking-wider text-[#075E54] hover:bg-[#075E54] hover:text-white"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Share Shortlist on WhatsApp</span>
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
