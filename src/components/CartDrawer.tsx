import { ArrowRight, MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { CartItem } from '../types';
import { FREE_DELIVERY_THRESHOLD, buildWhatsAppUrl, formatZAR, PAXI_STANDARD_FEE } from '../utils/format';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (cartItemId: string, delta: number) => void;
  onRemoveItem: (cartItemId: string) => void;
  onCheckout: () => void;
}

export function getEffectiveUnitPrice(item: CartItem): number {
  return item.quantity >= item.product.bulkMinQty
    ? item.product.bulkPrice
    : item.product.price;
}

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onCheckout,
}: CartDrawerProps) {
  if (!open) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + getEffectiveUnitPrice(item) * item.quantity,
    0
  );
  const totalUnits = items.reduce((sum, item) => sum + item.quantity, 0);
  const remainingForFreeShipping = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
  const progressPct = Math.min(100, (subtotal / FREE_DELIVERY_THRESHOLD) * 100);

  const whatsappSummary = items
    .map(
      (i) =>
        `• ${i.quantity}x ${i.product.name} (${i.selectedSize}, ${i.selectedColor})${
          i.embroideryNote ? ` [Embroidery: ${i.embroideryNote}]` : ''
        } — ${formatZAR(getEffectiveUnitPrice(i) * i.quantity)}`
    )
    .join('\n');

  const whatsappLink = buildWhatsAppUrl(
    `Hello Tich & Al Projects! I would like to place an order / confirm availability:\n\n${whatsappSummary}\n\nEstimated Subtotal: ${formatZAR(
      subtotal
    )}`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
    >
      <div
        className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-zinc-200 px-6 py-4">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-4.5 w-4.5 text-[#0A0A0A]" />
            <h2 className="font-display text-base font-bold uppercase tracking-wide text-[#0A0A0A]">
              Your Bag <span className="tabular-nums text-zinc-500">({totalUnits})</span>
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="p-1.5 text-zinc-500 transition-colors hover:text-[#0A0A0A] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Free Courier Threshold Strip */}
        <div className="border-b border-zinc-200 bg-zinc-50 px-6 py-3">
          <p className="text-xs font-medium text-zinc-700">
            {remainingForFreeShipping === 0 && subtotal > 0 ? (
              <span className="font-semibold text-emerald-700">
                Unlocked: Free Nationwide SA Courier or PAXI PEP Store Delivery
              </span>
            ) : (
              <span>
                Add <strong className="tabular-nums">{formatZAR(remainingForFreeShipping)}</strong> for
                free SA delivery (PAXI from {formatZAR(PAXI_STANDARD_FEE)} or collect free in JHB CBD)
              </span>
            )}
          </p>
          <div className="mt-2 h-1.5 w-full overflow-hidden bg-zinc-200">
            <div
              className="h-full bg-[#0F2547] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Itemized List */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <ShoppingBag className="h-10 w-10 text-zinc-300" />
              <p className="mt-3 font-display text-base font-semibold text-[#0A0A0A]">
                Your bag is empty
              </p>
              <p className="mt-1 max-w-xs text-xs text-zinc-500">
                Explore Summer Wear, Winter Polar Fleece Tracksuits, Pre-School mattresses &amp; furniture, school uniforms, and graduation regalia.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-5 bg-[#0A0A0A] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#0F2547] cursor-pointer"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-zinc-200">
              {items.map((item) => {
                const unitPrice = getEffectiveUnitPrice(item);
                const isBulk = item.quantity >= item.product.bulkMinQty;
                return (
                  <li key={item.cartItemId} className="flex gap-4 py-4">
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      referrerPolicy="no-referrer"
                      className="h-24 w-20 shrink-0 bg-[#F5F5F7] object-cover"
                    />
                    <div className="flex flex-1 flex-col justify-between min-w-0">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-sm font-semibold text-[#0A0A0A] leading-snug">
                            {item.product.name}
                          </h3>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.cartItemId)}
                            aria-label={`Remove ${item.product.name}`}
                            className="text-zinc-400 hover:text-red-600 cursor-pointer shrink-0"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        <p className="mt-1 text-xs text-zinc-500">
                          Size: {item.selectedSize} · {item.selectedColor}
                        </p>
                        {item.embroideryNote && (
                          <p className="mt-0.5 truncate text-xs text-[#0F2547]">
                            Embroidery: {item.embroideryNote}
                          </p>
                        )}
                        {isBulk && (
                          <p className="mt-0.5 text-[11px] font-semibold text-emerald-700">
                            Bulk rate applied ({formatZAR(unitPrice)} ea)
                          </p>
                        )}
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="flex items-center border border-zinc-300">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.cartItemId, -1)}
                            aria-label="Decrease quantity"
                            className="flex h-7 w-7 items-center justify-center text-zinc-700 hover:bg-zinc-100 cursor-pointer"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-8 text-center text-xs font-semibold tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.cartItemId, 1)}
                            aria-label="Increase quantity"
                            className="flex h-7 w-7 items-center justify-center text-zinc-700 hover:bg-zinc-100 cursor-pointer"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        <p className="text-sm font-bold text-[#0A0A0A] tabular-nums">
                          {formatZAR(unitPrice * item.quantity)}
                        </p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Footer Actions */}
        {items.length > 0 && (
          <div className="border-t border-zinc-200 bg-zinc-50 px-6 py-5">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium text-zinc-600">Subtotal</span>
              <span className="text-lg font-bold text-[#0A0A0A] tabular-nums">
                {formatZAR(subtotal)}
              </span>
            </div>
            <p className="mt-1 text-[11px] text-zinc-500">
              PAXI PEP Store (from R 60), Courier (R 120), Free JHB CBD Collection, or supply to Zimbabwe, Namibia &amp; Botswana (at client&apos;s cost).
            </p>

            <div className="mt-4 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={onCheckout}
                className="flex w-full items-center justify-center gap-2 bg-[#0A0A0A] py-3.5 text-xs font-bold uppercase tracking-widest text-white transition-colors hover:bg-[#0F2547] cursor-pointer"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 border border-zinc-300 bg-white py-3 text-xs font-semibold uppercase tracking-wider text-[#0A0A0A] transition-colors hover:border-[#0A0A0A]"
              >
                <MessageCircle className="h-4 w-4 text-emerald-700" />
                <span>Order Directly via WhatsApp</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
