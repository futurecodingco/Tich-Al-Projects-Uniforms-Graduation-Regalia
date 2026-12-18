import { CheckCircle2, ChevronRight, MessageCircle } from 'lucide-react';
import { useState } from 'react';
import { PRODUCTS } from '../data/products';
import { PageRoute } from '../types';
import { buildWhatsAppUrl, COMPANY_EMAIL, formatZAR, WHATSAPP_NUMBER_DISPLAY } from '../utils/format';

interface BulkOrdersPageProps {
  onNavigate: (next: PageRoute) => void;
}

const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Understand',
    desc: 'Confirm the institution’s colours, crest artwork, fabric weights, and learner/staff sizing.',
  },
  {
    num: '02',
    title: 'Tailor',
    desc: 'Develop patterns and embroidered samples directly in our Johannesburg CBD studio.',
  },
  {
    num: '03',
    title: 'Supply',
    desc: 'Coordinate bulk production across school, ECD, church, corporate, and site lines.',
  },
  {
    num: '04',
    title: 'Check',
    desc: 'Quality-inspect stitching, buttoning, and crest alignment before packing.',
  },
  {
    num: '05',
    title: 'Deliver',
    desc: 'Arrange PAXI & door-to-door courier across all 9 SA provinces, plus supply to Zimbabwe, Namibia & Botswana (at client’s cost).',
  },
];

export function BulkOrdersPage({ onNavigate }: BulkOrdersPageProps) {
  const [institution, setInstitution] = useState('');
  const [contactName, setContactName] = useState('');
  const [phone, setPhone] = useState('');
  const [category, setCategory] = useState('School & ECD Uniforms');
  const [quantity, setQuantity] = useState('50');
  const [details, setDetails] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const bulkSampleProducts = PRODUCTS.slice(0, 8);

  const whatsappUrl = buildWhatsAppUrl(
    `Bulk Institutional Quote Request\nInstitution: ${institution}\nContact: ${contactName} (${phone})\nCategory: ${category}\nEstimated Quantity: ${quantity} units\nRequirements: ${details}`
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-10 lg:py-12">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-xs text-zinc-500">
        <button
          type="button"
          onClick={() => onNavigate({ page: 'home' })}
          className="hover:text-[#0A0A0A] cursor-pointer"
        >
          Home
        </button>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="font-semibold text-[#0A0A0A]">Bulk Orders &amp; Custom Embroidery</span>
      </nav>

      {/* Header */}
      <div className="mt-5 border-b border-zinc-200 pb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0F2547]">
          Institutional Supply · SA, Zimbabwe, Namibia &amp; Botswana
        </p>
        <h1 className="mt-2 font-display text-3xl font-extrabold uppercase tracking-tight text-[#0A0A0A] sm:text-4xl text-balance">
          Bulk Orders &amp; Custom Uniform Solutions
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-600 sm:text-base">
          Fully equipped to manufacture and supply bulk orders for ECD centres, primary and high schools, universities, churches, hospitals, and corporate teams across South Africa — plus Zimbabwe, Namibia &amp; Botswana (transport at the client&apos;s cost).
        </p>
      </div>

      {/* Main 2-Column Layout: Process + Bulk Pricing Table left, Quote Form right */}
      <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="space-y-10 lg:col-span-7">
          {/* 5-Step Quality Process */}
          <div>
            <h2 className="font-display text-xl font-bold uppercase tracking-tight text-[#0A0A0A]">
              Quality &amp; Supply Approach
            </h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {PROCESS_STEPS.map((s) => (
                <div key={s.num} className="border border-zinc-200 bg-zinc-50 p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#0A0A0A]">
                    <span className="mr-1.5 font-mono text-[#0F2547]">{s.num}.</span>
                    {s.title}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Bulk Pricing Table */}
          <div>
            <h2 className="font-display text-xl font-bold uppercase tracking-tight text-[#0A0A0A]">
              Institutional Bulk Rate Guide
            </h2>
            <div className="mt-4 overflow-x-auto border border-zinc-200">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-zinc-200 bg-zinc-50 uppercase tracking-wider text-zinc-500">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Item</th>
                    <th className="px-4 py-3 font-semibold">Min. Bulk</th>
                    <th className="px-4 py-3 font-semibold">Single Unit</th>
                    <th className="px-4 py-3 font-semibold">Bulk Unit</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 bg-white">
                  {bulkSampleProducts.map((p) => (
                    <tr
                      key={p.id}
                      onClick={() => onNavigate({ page: 'product', productId: p.id })}
                      className="hover:bg-zinc-50 cursor-pointer"
                    >
                      <td className="px-4 py-3 font-semibold text-[#0A0A0A]">{p.name}</td>
                      <td className="px-4 py-3 tabular-nums text-zinc-600">{p.bulkMinQty}+ pcs</td>
                      <td className="px-4 py-3 tabular-nums text-zinc-600">{formatZAR(p.price)}</td>
                      <td className="px-4 py-3 font-bold tabular-nums text-[#0F2547]">
                        {formatZAR(p.bulkPrice)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right: Interactive Bulk Quote Form */}
        <div className="lg:col-span-5">
          <div className="border border-zinc-200 bg-[#F7F7F8] p-6 sm:p-8">
            {submitted ? (
              <div className="py-4">
                <CheckCircle2 className="h-9 w-9 text-emerald-700" />
                <h3 className="mt-3 font-display text-2xl font-bold text-[#0A0A0A]">
                  Quote Specification Ready
                </h3>
                <p className="mt-2 text-sm text-zinc-600">
                  Click below to send your specification directly to our Johannesburg CBD production desk on WhatsApp ({WHATSAPP_NUMBER_DISPLAY}) or email {COMPANY_EMAIL}.
                </p>
                <div className="mt-6 flex flex-col gap-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 bg-[#075E54] py-3.5 text-xs font-bold uppercase tracking-widest text-white hover:bg-[#064e46]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#25D366]" />
                    <span>Send Quote on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="border border-zinc-300 bg-white py-3 text-xs font-semibold uppercase tracking-wider text-[#0A0A0A] cursor-pointer"
                  >
                    Edit Request
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h2 className="font-display text-xl font-bold uppercase tracking-tight text-[#0A0A0A]">
                  Request Pro-Forma Quote
                </h2>
                <p className="text-xs text-zinc-600">
                  Submit your institutional details to receive a custom quotation via WhatsApp or email.
                </p>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-700">
                    School / Organisation Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={institution}
                    onChange={(e) => setInstitution(e.target.value)}
                    placeholder="e.g. Gud Hope Academy"
                    className="mt-1.5 w-full border border-zinc-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#0A0A0A] focus:outline-none"
                  />
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-700">
                      Contact Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Your name"
                      className="mt-1.5 w-full border border-zinc-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#0A0A0A] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-700">
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+27 76 ..."
                      className="mt-1.5 w-full border border-zinc-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#0A0A0A] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-700">
                      Uniform Line
                    </label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="mt-1.5 w-full border border-zinc-300 bg-white px-3 py-2.5 text-sm focus:border-[#0A0A0A] focus:outline-none"
                    >
                      <option>School &amp; ECD Uniforms</option>
                      <option>Summer Wear Uniform Sets (R280–R330)</option>
                      <option>Winter Wear Tracksuits (2PC R330 / 4PC R400)</option>
                      <option>Pre-School Mattresses (R120/R150), Tables &amp; Chairs</option>
                      <option>Graduation Regalia</option>
                      <option>Corporate &amp; Medical Scrubs</option>
                      <option>Hi-Vis &amp; Workwear</option>
                      <option>Church &amp; Faith Uniforms</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-700">
                      Quantity
                    </label>
                    <input
                      type="number"
                      min={5}
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                      className="mt-1.5 w-full border border-zinc-300 bg-white px-3.5 py-2.5 text-sm tabular-nums focus:border-[#0A0A0A] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-700">
                    Embroidery, Colours &amp; Delivery Date
                  </label>
                  <textarea
                    rows={3}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Share garment colours, logo details, sizes, and delivery province..."
                    className="mt-1.5 w-full border border-zinc-300 bg-white px-3.5 py-2 text-sm focus:border-[#0A0A0A] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#0A0A0A] py-3.5 text-xs font-bold uppercase tracking-widest text-white transition-colors hover:bg-[#0F2547] cursor-pointer"
                >
                  Prepare Bulk Quote
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
