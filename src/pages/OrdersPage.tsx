import { ChevronRight, MessageCircle, PackageCheck, Printer } from 'lucide-react';
import { getEffectiveUnitPrice } from '../components/CartDrawer';
import { ConfirmedOrder, PageRoute } from '../types';
import { buildWhatsAppUrl, formatDeliverySummary, formatZAR, WHATSAPP_NUMBER_DISPLAY } from '../utils/format';

interface OrdersPageProps {
  orders: ConfirmedOrder[];
  onNavigate: (next: PageRoute) => void;
}

export function OrdersPage({ orders, onNavigate }: OrdersPageProps) {
  return (
    <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-10 lg:py-12">
      <nav className="flex items-center gap-1.5 text-xs text-zinc-500">
        <button
          type="button"
          onClick={() => onNavigate({ page: 'home' })}
          className="hover:text-[#0A0A0A] cursor-pointer"
        >
          Home
        </button>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="font-semibold text-[#0A0A0A]">My Orders</span>
      </nav>

      <div className="mt-5 border-b border-zinc-200 pb-6">
        <h1 className="font-display text-3xl font-extrabold uppercase tracking-tight text-[#0A0A0A]">
          Order History &amp; Tracking
        </h1>
        <p className="mt-1.5 text-sm text-zinc-600">
          Review orders placed on this device or follow up directly with our Johannesburg CBD dispatch desk on WhatsApp ({WHATSAPP_NUMBER_DISPLAY}).
        </p>
      </div>

      {orders.length === 0 ? (
        <div className="my-12 border border-zinc-200 bg-zinc-50 py-16 text-center">
          <PackageCheck className="mx-auto h-10 w-10 text-zinc-300" />
          <p className="mt-3 font-display text-xl font-bold text-[#0A0A0A]">
            No recorded orders on this device yet
          </p>
          <p className="mt-1 text-sm text-zinc-500">
            Completed checkouts appear here with their reference number, receipt, and WhatsApp tracking link.
          </p>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'shop', category: 'all' })}
            className="mt-5 bg-[#0A0A0A] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white cursor-pointer"
          >
            Shop Uniforms &amp; Regalia
          </button>
        </div>
      ) : (
        <div className="mt-8 space-y-6">
          {orders.map((order) => (
            <article
              key={order.orderNumber}
              className="border border-zinc-200 bg-white p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-200 pb-4">
                <div>
                  <p className="font-mono text-xs font-bold text-[#0F2547]">
                    {order.orderNumber}
                  </p>
                  <p className="mt-0.5 text-xs text-zinc-500">
                    Placed {order.createdAt} · {order.customer.fullName}
                  </p>
                  <p className="mt-1 text-xs font-medium text-zinc-700">
                    Delivery: {formatDeliverySummary(order.customer)}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="text-base font-bold text-[#0A0A0A] tabular-nums">
                    {formatZAR(order.total)}
                  </span>
                  <a
                    href={buildWhatsAppUrl(
                      `Hello Tich & Al Projects! Following up on Order ${order.orderNumber} (${formatZAR(
                        order.total
                      )}).`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 bg-[#075E54] px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-white"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-[#25D366]" />
                    <span>Track on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-1.5 border border-zinc-300 px-3.5 py-2 text-xs font-semibold text-[#0A0A0A] cursor-pointer"
                  >
                    <Printer className="h-3.5 w-3.5" />
                    <span>Print</span>
                  </button>
                </div>
              </div>

              <ul className="mt-4 divide-y divide-zinc-100 text-xs">
                {order.items.map((item) => (
                  <li key={item.cartItemId} className="flex justify-between py-2">
                    <span className="text-zinc-700">
                      {item.quantity} × {item.product.name} ({item.selectedSize}, {item.selectedColor})
                    </span>
                    <span className="font-semibold text-[#0A0A0A] tabular-nums">
                      {formatZAR(getEffectiveUnitPrice(item) * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
