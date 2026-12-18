import { CheckCircle2, ChevronLeft, ChevronRight, Globe, Lock, MapPin, MessageCircle, Package, Printer, ShoppingBag, Truck, Zap } from 'lucide-react';
import { useState } from 'react';
import { getEffectiveUnitPrice } from '../components/CartDrawer';
import { CartItem, CheckoutFormData, ConfirmedOrder, PageRoute } from '../types';
import {
  buildWhatsAppUrl,
  COMPANY_EMAIL,
  COURIER_FEE,
  formatDeliverySummary,
  formatZAR,
  FREE_DELIVERY_THRESHOLD,
  getShippingFee,
  PAXI_EXPRESS_FEE,
  PAXI_STANDARD_FEE,
  SADC_COUNTRIES,
  WHATSAPP_NUMBER_DISPLAY,
} from '../utils/format';

interface CheckoutPageProps {
  items: CartItem[];
  onNavigate: (next: PageRoute) => void;
  onOrderComplete: (order: ConfirmedOrder) => void;
}

const SA_PROVINCES = [
  'Gauteng',
  'Western Cape',
  'KwaZulu-Natal',
  'Eastern Cape',
  'Limpopo',
  'Mpumalanga',
  'North West',
  'Free State',
  'Northern Cape',
];

export function CheckoutPage({ items, onNavigate, onOrderComplete }: CheckoutPageProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrder | null>(null);
  const [error, setError] = useState('');

  const [form, setForm] = useState<CheckoutFormData>({
    fullName: '',
    institutionName: '',
    phone: '',
    email: '',
    deliveryMethod: 'paxi_standard',
    exportCountry: 'Zimbabwe',
    paxiStoreName: '',
    paxiPointCode: '',
    address: '',
    suburb: '',
    city: 'Johannesburg',
    province: 'Gauteng',
    postalCode: '',
    paymentMethod: 'eft',
    notes: '',
  });

  const subtotal = items.reduce(
    (sum, item) => sum + getEffectiveUnitPrice(item) * item.quantity,
    0
  );
  const isPaxiMethod =
    form.deliveryMethod === 'paxi_standard' || form.deliveryMethod === 'paxi_express';
  const shippingFee = getShippingFee(form.deliveryMethod, subtotal);
  const total = subtotal + shippingFee;

  const handleStep1Next = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.phone.trim() || !form.email.trim()) {
      setError('Please enter your full name, phone number, and email address.');
      return;
    }
    setError('');
    setStep(2);
  };

  const handleStep2Next = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      form.deliveryMethod === 'courier' &&
      (!form.address.trim() || !form.city.trim() || !form.postalCode.trim())
    ) {
      setError('Please complete your street address, city, and postal code.');
      return;
    }
    if (isPaxiMethod && (!form.paxiStoreName?.trim() || !form.city.trim())) {
      setError('Please enter your nearest PEP Store / PAXI Point name and town or city.');
      return;
    }
    if (form.deliveryMethod === 'sadc_export' && !form.city.trim()) {
      setError('Please enter your destination city or town in Zimbabwe, Namibia, or Botswana.');
      return;
    }
    setError('');
    setStep(3);
  };

  const handleConfirmOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const orderNumber = `TA-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const order: ConfirmedOrder = {
      orderNumber,
      createdAt: new Date().toLocaleString('en-ZA'),
      items: [...items],
      subtotal,
      shippingFee,
      total,
      customer: { ...form },
    };
    setConfirmedOrder(order);
    onOrderComplete(order);
  };

  const buildOrderWhatsApp = (order: ConfirmedOrder) => {
    const lines = order.items
      .map(
        (i) =>
          `• ${i.quantity}x ${i.product.name} (${i.selectedSize}, ${i.selectedColor})${
            i.embroideryNote ? ` [Embroidery: ${i.embroideryNote}]` : ''
          }`
      )
      .join('\n');

    return buildWhatsAppUrl(
      `New Order Confirmation ${order.orderNumber}\nName: ${order.customer.fullName}${
        order.customer.institutionName ? `\nInstitution: ${order.customer.institutionName}` : ''
      }\nPhone: ${order.customer.phone}\nDelivery: ${formatDeliverySummary(
        order.customer
      )}\nPayment: ${order.customer.paymentMethod.toUpperCase()}\n\nItems:\n${lines}\n\nDelivery Fee: ${
        order.customer.deliveryMethod === 'sadc_export'
          ? 'Cross-border freight at client’s cost'
          : order.shippingFee === 0
            ? 'FREE'
            : formatZAR(order.shippingFee)
      }\nTotal: ${formatZAR(order.total)}`
    );
  };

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
        <button
          type="button"
          onClick={() => onNavigate({ page: 'shop', category: 'all' })}
          className="hover:text-[#0A0A0A] cursor-pointer"
        >
          Shop
        </button>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="font-semibold text-[#0A0A0A]">Checkout</span>
      </nav>

      <div className="mt-5 flex items-center gap-2.5 border-b border-zinc-200 pb-6">
        <Lock className="h-5 w-5 text-[#0F2547]" />
        <h1 className="font-display text-2xl font-extrabold uppercase tracking-tight text-[#0A0A0A] sm:text-3xl">
          {confirmedOrder ? `Order Confirmed — ${confirmedOrder.orderNumber}` : 'Secure Checkout'}
        </h1>
      </div>

      {confirmedOrder ? (
        <div className="mx-auto mt-10 max-w-2xl border border-zinc-200 bg-white p-6 sm:p-10">
          <div className="flex items-center gap-3 text-emerald-700">
            <CheckCircle2 className="h-8 w-8 shrink-0" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider">
                Order Reference {confirmedOrder.orderNumber}
              </p>
              <h2 className="font-display text-2xl font-bold text-[#0A0A0A]">
                Thank you, {confirmedOrder.customer.fullName}
              </h2>
            </div>
          </div>

          <p className="mt-3 text-sm text-zinc-600">
            Send this order directly to our Johannesburg CBD desk on WhatsApp ({WHATSAPP_NUMBER_DISPLAY}) or email {COMPANY_EMAIL} to finalize dispatch or collection.
          </p>

          <div className="mt-6 border border-zinc-200 bg-zinc-50 p-5 text-xs">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <p className="font-semibold uppercase tracking-wider text-zinc-500">Customer</p>
                <p className="mt-1 font-semibold text-[#0A0A0A]">{confirmedOrder.customer.fullName}</p>
                {confirmedOrder.customer.institutionName && (
                  <p className="text-zinc-600">{confirmedOrder.customer.institutionName}</p>
                )}
                <p className="text-zinc-600">{confirmedOrder.customer.phone}</p>
              </div>
              <div>
                <p className="font-semibold uppercase tracking-wider text-zinc-500">Fulfilment</p>
                <p className="mt-1 font-semibold text-[#0A0A0A]">
                  {formatDeliverySummary(confirmedOrder.customer)}
                </p>
              </div>
            </div>

            <ul className="mt-4 space-y-2 border-t border-zinc-200 pt-4">
              {confirmedOrder.items.map((item) => (
                <li key={item.cartItemId} className="flex justify-between gap-4">
                  <span>
                    {item.quantity}x {item.product.name} ({item.selectedSize}, {item.selectedColor})
                  </span>
                  <span className="font-semibold tabular-nums">
                    {formatZAR(getEffectiveUnitPrice(item) * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex justify-between border-t border-zinc-200 pt-3 text-sm font-bold text-[#0A0A0A]">
              <span>Total Due</span>
              <span className="tabular-nums">{formatZAR(confirmedOrder.total)}</span>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={buildOrderWhatsApp(confirmedOrder)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 bg-[#075E54] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#064e46]"
            >
              <MessageCircle className="h-4 w-4 text-[#25D366]" />
              <span>Send Order on WhatsApp ({WHATSAPP_NUMBER_DISPLAY})</span>
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 border border-zinc-300 px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#0A0A0A] cursor-pointer"
            >
              <Printer className="h-4 w-4" />
              <span>Print</span>
            </button>
          </div>
        </div>
      ) : items.length === 0 ? (
        <div className="my-16 border border-zinc-200 bg-zinc-50 py-16 text-center">
          <ShoppingBag className="mx-auto h-10 w-10 text-zinc-300" />
          <p className="mt-3 font-display text-xl font-bold text-[#0A0A0A]">
            Your shopping bag is empty
          </p>
          <p className="mt-1 text-sm text-zinc-500">
            Add uniforms or graduation regalia before proceeding to checkout.
          </p>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'shop', category: 'all' })}
            className="mt-5 bg-[#0A0A0A] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white cursor-pointer"
          >
            Browse Uniform Catalog
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="mb-6 flex items-center gap-3 border-b border-zinc-200 pb-4 text-xs font-semibold uppercase tracking-wider">
              <span className={step === 1 ? 'text-[#0A0A0A]' : 'text-zinc-400'}>01. Contact</span>
              <span className="text-zinc-300">/</span>
              <span className={step === 2 ? 'text-[#0A0A0A]' : 'text-zinc-400'}>02. Delivery</span>
              <span className="text-zinc-300">/</span>
              <span className={step === 3 ? 'text-[#0A0A0A]' : 'text-zinc-400'}>03. Payment</span>
            </div>

            {error && (
              <div className="mb-4 border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-800">
                {error}
              </div>
            )}

            {step === 1 && (
              <form onSubmit={handleStep1Next} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-700">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    className="mt-1.5 w-full border border-zinc-300 px-3.5 py-2.5 text-sm focus:border-[#0A0A0A] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-700">
                    School / Institution / Company (Optional)
                  </label>
                  <input
                    type="text"
                    value={form.institutionName}
                    onChange={(e) => setForm({ ...form, institutionName: e.target.value })}
                    className="mt-1.5 w-full border border-zinc-300 px-3.5 py-2.5 text-sm focus:border-[#0A0A0A] focus:outline-none"
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-700">
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="mt-1.5 w-full border border-zinc-300 px-3.5 py-2.5 text-sm focus:border-[#0A0A0A] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-700">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="mt-1.5 w-full border border-zinc-300 px-3.5 py-2.5 text-sm focus:border-[#0A0A0A] focus:outline-none"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full bg-[#0A0A0A] py-3.5 text-xs font-bold uppercase tracking-widest text-white hover:bg-[#0F2547] cursor-pointer"
                >
                  Continue to Delivery
                </button>
              </form>
            )}

            {step === 2 && (
              <form onSubmit={handleStep2Next} className="space-y-4">
                <div className="grid gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => setForm({ ...form, deliveryMethod: 'paxi_standard' })}
                    className={`flex items-start gap-3 border p-4 text-left transition-colors cursor-pointer ${
                      form.deliveryMethod === 'paxi_standard'
                        ? 'border-[#0A0A0A] bg-zinc-50 ring-1 ring-[#0A0A0A]'
                        : 'border-zinc-200 hover:border-zinc-400'
                    }`}
                  >
                    <Package className="mt-0.5 h-4 w-4 text-[#0F2547] shrink-0" />
                    <div>
                      <p className="text-xs font-bold uppercase text-[#0A0A0A]">
                        PAXI PEP Store (7–9 Days)
                      </p>
                      <p className="mt-1 text-xs text-zinc-500">
                        {subtotal >= FREE_DELIVERY_THRESHOLD
                          ? 'FREE (Order over R3,500)'
                          : `${formatZAR(PAXI_STANDARD_FEE)} · Collect at 2,800+ PEP Points`}
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setForm({ ...form, deliveryMethod: 'paxi_express' })}
                    className={`flex items-start gap-3 border p-4 text-left transition-colors cursor-pointer ${
                      form.deliveryMethod === 'paxi_express'
                        ? 'border-[#0A0A0A] bg-zinc-50 ring-1 ring-[#0A0A0A]'
                        : 'border-zinc-200 hover:border-zinc-400'
                    }`}
                  >
                    <Zap className="mt-0.5 h-4 w-4 text-[#0F2547] shrink-0" />
                    <div>
                      <p className="text-xs font-bold uppercase text-[#0A0A0A]">
                        PAXI Express (3–5 Days)
                      </p>
                      <p className="mt-1 text-xs text-zinc-500">
                        {subtotal >= FREE_DELIVERY_THRESHOLD
                          ? 'FREE (Order over R3,500)'
                          : `${formatZAR(PAXI_EXPRESS_FEE)} · Priority PEP Collection`}
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setForm({ ...form, deliveryMethod: 'courier' })}
                    className={`flex items-start gap-3 border p-4 text-left transition-colors cursor-pointer ${
                      form.deliveryMethod === 'courier'
                        ? 'border-[#0A0A0A] bg-zinc-50 ring-1 ring-[#0A0A0A]'
                        : 'border-zinc-200 hover:border-zinc-400'
                    }`}
                  >
                    <Truck className="mt-0.5 h-4 w-4 text-[#0F2547] shrink-0" />
                    <div>
                      <p className="text-xs font-bold uppercase text-[#0A0A0A]">
                        Door-to-Door SA Courier
                      </p>
                      <p className="mt-1 text-xs text-zinc-500">
                        {subtotal >= FREE_DELIVERY_THRESHOLD
                          ? 'FREE (Order over R3,500)'
                          : `${formatZAR(COURIER_FEE)} flat nationwide`}
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setForm({ ...form, deliveryMethod: 'collection' })}
                    className={`flex items-start gap-3 border p-4 text-left transition-colors cursor-pointer ${
                      form.deliveryMethod === 'collection'
                        ? 'border-[#0A0A0A] bg-zinc-50 ring-1 ring-[#0A0A0A]'
                        : 'border-zinc-200 hover:border-zinc-400'
                    }`}
                  >
                    <MapPin className="mt-0.5 h-4 w-4 text-[#0F2547] shrink-0" />
                    <div>
                      <p className="text-xs font-bold uppercase text-[#0A0A0A]">
                        JHB CBD Collection
                      </p>
                      <p className="mt-1 text-xs text-zinc-500">President Street · FREE</p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setForm({
                        ...form,
                        deliveryMethod: 'sadc_export',
                        exportCountry: form.exportCountry ?? 'Zimbabwe',
                        city: form.city === 'Johannesburg' ? '' : form.city,
                      })
                    }
                    className={`sm:col-span-2 flex items-start gap-3 border p-4 text-left transition-colors cursor-pointer ${
                      form.deliveryMethod === 'sadc_export'
                        ? 'border-[#0A0A0A] bg-zinc-50 ring-1 ring-[#0A0A0A]'
                        : 'border-zinc-200 hover:border-zinc-400'
                    }`}
                  >
                    <Globe className="mt-0.5 h-4 w-4 text-[#0F2547] shrink-0" />
                    <div>
                      <p className="text-xs font-bold uppercase text-[#0A0A0A]">
                        Cross-Border Supply: Zimbabwe, Namibia &amp; Botswana
                      </p>
                      <p className="mt-1 text-xs text-zinc-500">
                        Export supply available · Transport &amp; border freight arranged at the client&apos;s cost
                      </p>
                    </div>
                  </button>
                </div>

                {isPaxiMethod && (
                  <div className="space-y-4 border border-zinc-200 bg-zinc-50 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#0F2547]">
                        PEP Store PAXI Collection Details
                      </p>
                      <a
                        href="https://www.paxi.co.za/points"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[11px] font-semibold text-[#0F2547] underline underline-offset-2"
                      >
                        Find a PAXI Point Code ↗
                      </a>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-600">
                          PEP Store / Mall Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={form.paxiStoreName ?? ''}
                          onChange={(e) => setForm({ ...form, paxiStoreName: e.target.value })}
                          placeholder="e.g. PEP Johannesburg Pritchard St / Soweto Maponya"
                          className="mt-1 w-full border border-zinc-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#0A0A0A] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-600">
                          PAXI Point Code (Optional)
                        </label>
                        <input
                          type="text"
                          value={form.paxiPointCode ?? ''}
                          onChange={(e) => setForm({ ...form, paxiPointCode: e.target.value })}
                          placeholder="e.g. P4382 (if known)"
                          className="mt-1 w-full border border-zinc-300 bg-white px-3.5 py-2.5 text-sm uppercase focus:border-[#0A0A0A] focus:outline-none"
                        />
                      </div>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <input
                        type="text"
                        required
                        value={form.city}
                        onChange={(e) => setForm({ ...form, city: e.target.value })}
                        placeholder="Town / City *"
                        className="border border-zinc-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#0A0A0A] focus:outline-none"
                      />
                      <select
                        value={form.province}
                        onChange={(e) => setForm({ ...form, province: e.target.value })}
                        className="border border-zinc-300 bg-white px-3 py-2.5 text-sm focus:border-[#0A0A0A] focus:outline-none"
                      >
                        {SA_PROVINCES.map((p) => (
                          <option key={p} value={p}>
                            {p}
                          </option>
                        ))}
                      </select>
                    </div>
                    <p className="text-[11px] text-zinc-500">
                      PEP sends an SMS with your collection PIN as soon as your uniforms arrive at your chosen PAXI counter.
                    </p>
                  </div>
                )}

                {form.deliveryMethod === 'courier' && (
                  <div className="space-y-4 pt-2">
                    <input
                      type="text"
                      required
                      value={form.address}
                      onChange={(e) => setForm({ ...form, address: e.target.value })}
                      placeholder="Street address *"
                      className="w-full border border-zinc-300 px-3.5 py-2.5 text-sm focus:border-[#0A0A0A] focus:outline-none"
                    />
                    <div className="grid gap-4 sm:grid-cols-3">
                      <input
                        type="text"
                        required
                        value={form.city}
                        onChange={(e) => setForm({ ...form, city: e.target.value })}
                        placeholder="City *"
                        className="border border-zinc-300 px-3.5 py-2.5 text-sm focus:border-[#0A0A0A] focus:outline-none"
                      />
                      <select
                        value={form.province}
                        onChange={(e) => setForm({ ...form, province: e.target.value })}
                        className="border border-zinc-300 bg-white px-3 py-2.5 text-sm focus:border-[#0A0A0A] focus:outline-none"
                      >
                        {SA_PROVINCES.map((p) => (
                          <option key={p} value={p}>
                            {p}
                          </option>
                        ))}
                      </select>
                      <input
                        type="text"
                        required
                        value={form.postalCode}
                        onChange={(e) => setForm({ ...form, postalCode: e.target.value })}
                        placeholder="Postal Code *"
                        className="border border-zinc-300 px-3.5 py-2.5 text-sm focus:border-[#0A0A0A] focus:outline-none"
                      />
                    </div>
                  </div>
                )}

                {form.deliveryMethod === 'sadc_export' && (
                  <div className="space-y-4 border border-zinc-200 bg-zinc-50 p-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#0F2547]">
                      Cross-Border Destination (Client Pays Freight)
                    </p>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-600">
                          Country *
                        </label>
                        <select
                          value={form.exportCountry ?? 'Zimbabwe'}
                          onChange={(e) =>
                            setForm({
                              ...form,
                              exportCountry: e.target.value as 'Zimbabwe' | 'Namibia' | 'Botswana',
                            })
                          }
                          className="mt-1 w-full border border-zinc-300 bg-white px-3 py-2.5 text-sm focus:border-[#0A0A0A] focus:outline-none"
                        >
                          {SADC_COUNTRIES.map((country) => (
                            <option key={country} value={country}>
                              {country}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-600">
                          Destination City / Town *
                        </label>
                        <input
                          type="text"
                          required
                          value={form.city}
                          onChange={(e) => setForm({ ...form, city: e.target.value })}
                          placeholder="e.g. Harare, Windhoek, Gaborone"
                          className="mt-1 w-full border border-zinc-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#0A0A0A] focus:outline-none"
                        />
                      </div>
                    </div>
                    <p className="text-[11px] text-zinc-600">
                      We manufacture and pack your full uniform order in Johannesburg CBD and hand over to your nominated cross-border courier or freight transporter at the client&apos;s cost.
                    </p>
                  </div>
                )}

                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="inline-flex items-center gap-1 border border-zinc-300 px-4 py-3.5 text-xs font-semibold uppercase cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" /> Back
                  </button>
                  <button
                    type="submit"
                    className="flex-1 bg-[#0A0A0A] py-3.5 text-xs font-bold uppercase tracking-widest text-white hover:bg-[#0F2547] cursor-pointer"
                  >
                    Continue to Payment
                  </button>
                </div>
              </form>
            )}

            {step === 3 && (
              <form onSubmit={handleConfirmOrder} className="space-y-4">
                {[
                  {
                    id: 'eft' as const,
                    title: 'EFT / Instant Bank Transfer',
                    desc: 'Receive banking details and order reference immediately.',
                  },
                  {
                    id: 'proforma_invoice' as const,
                    title: 'Pro-Forma Institutional Invoice',
                    desc: 'For schools, ECD centres, churches, and corporate procurement.',
                  },
                  {
                    id: 'collection_pay' as const,
                    title: 'Pay on Collection (JHB CBD)',
                    desc: 'Pay when collecting at our President Street workshop.',
                  },
                ].map((opt) => (
                  <label
                    key={opt.id}
                    className={`flex cursor-pointer items-start gap-3 border p-4 ${
                      form.paymentMethod === opt.id
                        ? 'border-[#0A0A0A] bg-zinc-50'
                        : 'border-zinc-200'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={form.paymentMethod === opt.id}
                      onChange={() => setForm({ ...form, paymentMethod: opt.id })}
                      className="mt-1 accent-[#0A0A0A]"
                    />
                    <div>
                      <p className="text-xs font-bold uppercase text-[#0A0A0A]">{opt.title}</p>
                      <p className="mt-0.5 text-xs text-zinc-500">{opt.desc}</p>
                    </div>
                  </label>
                ))}

                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="inline-flex items-center gap-1 border border-zinc-300 px-4 py-3.5 text-xs font-semibold uppercase cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" /> Back
                  </button>
                  <button
                    type="submit"
                    className="flex-1 bg-[#0F2547] py-3.5 text-xs font-bold uppercase tracking-widest text-white hover:bg-[#0A0A0A] cursor-pointer"
                  >
                    Place Order · {formatZAR(total)}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <aside className="border border-zinc-200 bg-zinc-50 p-6 lg:col-span-5 h-fit">
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-[#0A0A0A]">
              Order Summary
            </h2>
            <ul className="mt-4 divide-y divide-zinc-200">
              {items.map((item) => (
                <li key={item.cartItemId} className="flex items-center gap-3 py-3">
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    referrerPolicy="no-referrer"
                    className="h-14 w-11 shrink-0 bg-white object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-semibold text-[#0A0A0A]">
                      {item.product.name}
                    </p>
                    <p className="text-[11px] text-zinc-500">
                      {item.quantity} × {item.selectedSize} · {item.selectedColor}
                    </p>
                  </div>
                  <span className="text-xs font-bold tabular-nums">
                    {formatZAR(getEffectiveUnitPrice(item) * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-4 space-y-2 border-t border-zinc-200 pt-4 text-xs">
              <div className="flex justify-between text-zinc-600">
                <span>Subtotal</span>
                <span className="tabular-nums">{formatZAR(subtotal)}</span>
              </div>
              <div className="flex justify-between text-zinc-600">
                <span>Delivery</span>
                <span className="tabular-nums">
                  {form.deliveryMethod === 'sadc_export'
                    ? "At Client's Cost"
                    : shippingFee === 0
                      ? 'FREE'
                      : formatZAR(shippingFee)}
                </span>
              </div>
              <div className="flex justify-between border-t border-zinc-200 pt-3 text-base font-bold text-[#0A0A0A]">
                <span>Total</span>
                <span className="tabular-nums">{formatZAR(total)}</span>
              </div>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
