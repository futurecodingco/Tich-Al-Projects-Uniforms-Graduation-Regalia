import { ArrowRight, ChevronRight, MessageCircle } from 'lucide-react';
import { PageRoute } from '../types';
import { buildWhatsAppUrl, COMPANY_REG, WHATSAPP_NUMBER_DISPLAY } from '../utils/format';

interface AboutPageProps {
  onNavigate: (next: PageRoute) => void;
}

const CORE_VALUES = [
  'Integrity',
  'Excellence',
  'Reliability',
  'Customer Satisfaction',
  'Professionalism',
  'Quality',
];

const TARGET_SECTORS = [
  'Early Childhood Development (ECD) Centres',
  'Primary & High Schools',
  'Churches & Faith-Based Organisations',
  'Corporate Organisations & Hospitality',
  'Healthcare Clinics & Medical Practices',
  'Government & Private Institutions',
];

export function AboutPage({ onNavigate }: AboutPageProps) {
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
        <span className="font-semibold text-[#0A0A0A]">About Us</span>
      </nav>

      {/* Hero Split */}
      <div className="mt-6 grid items-stretch gap-10 border-b border-zinc-200 pb-12 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col justify-center lg:col-span-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0F2547]">
            Company Profile · Reg. {COMPANY_REG}
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold uppercase tracking-tight text-[#0A0A0A] sm:text-4xl text-balance">
            Tich &amp; Al Projects (Pty) Ltd
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-zinc-600 sm:text-base">
            Tich &amp; Al Projects (Pty) Ltd is a registered South African company specialising in the manufacture and supply of school uniforms, Summer &amp; Winter Tracksuit wear, Pre-School mattresses &amp; classroom furniture, and graduation regalia. Based on President Street in the Johannesburg Central Business District (JHB CBD), we deliver across all nine South African provinces and also supply Zimbabwe, Namibia &amp; Botswana (at the client&apos;s cost).
          </p>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base">
            Our approach is simple: understand the client&apos;s requirements, provide a practical solution, maintain quality, and deliver professionally.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'shop', category: 'all' })}
              className="inline-flex items-center gap-2 bg-[#0A0A0A] px-6 py-3.5 text-xs font-bold uppercase tracking-widest text-white hover:bg-[#0F2547] cursor-pointer"
            >
              <span>Browse Uniform Catalog</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <a
              href={buildWhatsAppUrl('Hello Tich & Al Projects! I would like to learn more about your company.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-zinc-300 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[#0A0A0A] hover:border-[#0A0A0A]"
            >
              <MessageCircle className="h-4 w-4 text-[#075E54]" />
              <span>WhatsApp {WHATSAPP_NUMBER_DISPLAY}</span>
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 lg:col-span-6">
          <div className="aspect-[3/4] overflow-hidden bg-zinc-100">
            <img
              src="/assets/catalog/workshop-studio.jpg"
              alt="Johannesburg CBD production workshop"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="aspect-[3/4] overflow-hidden bg-zinc-100">
            <img
              src="/assets/catalog/workshop-tailor.jpg"
              alt="Garment assembly at Tich & Al Projects"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Vision, Mission & Leadership */}
      <div className="grid gap-8 border-b border-zinc-200 py-12 md:grid-cols-2">
        <div className="border border-zinc-200 bg-zinc-50 p-6 sm:p-8">
          <p className="text-xs font-bold uppercase tracking-widest text-[#0F2547]">
            Vision Statement
          </p>
          <p className="mt-3 text-sm leading-relaxed text-zinc-700 sm:text-base">
            To be a leading and trusted supplier of uniforms, Pre-School essentials, and graduation regalia across South Africa, Zimbabwe, Namibia &amp; Botswana, recognised for quality, reliability, and excellence in service delivery.
          </p>
        </div>

        <div className="border border-zinc-200 bg-zinc-50 p-6 sm:p-8">
          <p className="text-xs font-bold uppercase tracking-widest text-[#0F2547]">
            Mission Statement
          </p>
          <p className="mt-3 text-sm leading-relaxed text-zinc-700 sm:text-base">
            To provide affordable, high-quality, and professional uniform, Pre-School furniture, and graduation regalia solutions that meet the needs of institutions across South Africa and neighbouring SADC markets (export freight at client&apos;s cost), while building long-term relationships through integrity, efficiency, and customer satisfaction.
          </p>
        </div>
      </div>

      {/* Leadership & Sectors */}
      <div className="grid gap-10 py-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="font-display text-xl font-bold uppercase tracking-tight text-[#0A0A0A]">
            Management &amp; Directors
          </h2>
          <div className="mt-4 space-y-4">
            <div className="border border-zinc-200 p-5">
              <p className="font-display text-base font-bold text-[#0A0A0A]">Mr Tich Muchina</p>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#0F2547]">
                Director
              </p>
              <p className="mt-2 text-xs leading-relaxed text-zinc-600">
                Dedicated leadership focused on manufacturing quality, workshop capacity, and dependable institutional supply.
              </p>
            </div>
            <div className="border border-zinc-200 p-5">
              <p className="font-display text-base font-bold text-[#0A0A0A]">Ms Allison Wicks</p>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#0F2547]">
                Director
              </p>
              <p className="mt-2 text-xs leading-relaxed text-zinc-600">
                Committed to client service excellence, tailored institutional specifications, and timely nationwide fulfilment.
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:col-span-7">
          <div>
            <h2 className="font-display text-xl font-bold uppercase tracking-tight text-[#0A0A0A]">
              Core Values
            </h2>
            <ul className="mt-4 divide-y divide-zinc-200 border-y border-zinc-200">
              {CORE_VALUES.map((val, idx) => (
                <li key={val} className="flex items-center gap-3 py-3 text-sm font-medium text-[#0A0A0A]">
                  <span className="font-mono text-xs text-zinc-400">0{idx + 1}</span>
                  <span>{val}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold uppercase tracking-tight text-[#0A0A0A]">
              Who We Serve
            </h2>
            <ul className="mt-4 divide-y divide-zinc-200 border-y border-zinc-200">
              {TARGET_SECTORS.map((sec) => (
                <li key={sec} className="py-3 text-sm text-zinc-700">
                  {sec}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
