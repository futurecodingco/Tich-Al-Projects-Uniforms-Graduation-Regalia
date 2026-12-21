import { ArrowRight, ArrowUpRight, BookOpen, MapPin, MessageCircle, Package, Truck } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { PRODUCTS } from '../data/products';
import { CategoryId, PageRoute, Product } from '../types';
import { buildWhatsAppUrl, COMPANY_REG, formatZAR, WHATSAPP_NUMBER_DISPLAY } from '../utils/format';

interface HomePageProps {
  wishlistIds: string[];
  onToggleSave: (productId: string) => void;
  onNavigate: (next: PageRoute) => void;
  onQuickAdd: (product: Product, size: string, color: string) => void;
}

const CATEGORY_SHOWCASE: {
  id: Exclude<CategoryId, 'all'>;
  title: string;
  startingPrice: number;
  image: string;
  subtitle: string;
}[] = [
  {
    id: 'summer',
    title: 'Summer Wear Uniforms',
    startingPrice: 280,
    image: '/assets/catalog/summer-navy-orange-skort.jpg',
    subtitle: '2PC Short / Girls Skort (R280) · 3PC + Hat (R330)',
  },
  {
    id: 'winter',
    title: 'Winter Wear (Tracksuits)',
    startingPrice: 330,
    image: '/assets/catalog/winter-4pc-navy-red.jpg',
    subtitle: '2PC Fleece Tracksuit (R330) · 4PC + Beanie & Scarf (R400)',
  },
  {
    id: 'preschool',
    title: 'Pre-School Catalog',
    startingPrice: 120,
    image: '/assets/catalog/preschool-mattress-stack.jpg',
    subtitle: 'PVC Mattresses (R120/R150), Tables & Chairs',
  },
  {
    id: 'graduation',
    title: 'Graduation Regalia',
    startingPrice: 100,
    image: '/assets/catalog/grad-degree-sky-grey-hood.jpg',
    subtitle: 'Diploma R450–R800 · Degree R550–R950 · Hats R100/R120',
  },
  {
    id: 'school',
    title: 'School Blazers & Knitwear',
    startingPrice: 195,
    image: '/assets/catalog/blazer-navy-gold-braid.jpg',
    subtitle: 'Blazers, Pinafores & Jerseys',
  },
  {
    id: 'ecd',
    title: 'ECD & Crèche Sets',
    startingPrice: 150,
    image: '/assets/catalog/ecd-polo-kids.jpg',
    subtitle: '2-Pc, 3-Pc & Tracksuit Crèche Sets',
  },
  {
    id: 'corporate',
    title: 'Corporate & Scrubs',
    startingPrice: 360,
    image: '/assets/catalog/corp-mandarin-black.jpg',
    subtitle: 'Medical Scrubs, Tunics & Hoodies',
  },
  {
    id: 'workwear',
    title: 'Hi-Vis & Workwear',
    startingPrice: 240,
    image: '/assets/catalog/workwear-orange-parka.jpg',
    subtitle: 'Reflective Jackets & Conti Suits',
  },
  {
    id: 'church',
    title: 'Church & Faith Uniforms',
    startingPrice: 250,
    image: '/assets/catalog/church-clergy-shirt-black.jpg',
    subtitle: 'Clergy Shirts (R250), Cassocks, Robes & Coats',
  },
];

export function HomePage({
  wishlistIds,
  onToggleSave,
  onNavigate,
  onQuickAdd,
}: HomePageProps) {
  const featuredProducts = [...PRODUCTS]
    .sort((a, b) => a.featuredOrder - b.featuredOrder)
    .slice(0, 8);

  return (
    <div>
      {/* Section 1: Editorial Multi-Panel Hero */}
      <section className="relative w-full overflow-hidden bg-[#0A0A0A]">
        <div className="grid min-h-[440px] sm:min-h-[500px] lg:min-h-[560px] lg:grid-cols-12">
          <div className="relative col-span-12 h-[440px] sm:h-[480px] lg:col-span-5 lg:h-full overflow-hidden">
            <img
              src="/assets/catalog/school-prep-blazer-set.jpg"
              alt="Tailored navy and crimson school blazer ensemble by Tich & Al Projects"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/55 to-black/30 lg:bg-gradient-to-r lg:from-black/55 lg:to-black/75" />
          </div>

          <div className="relative hidden lg:block lg:col-span-4 h-full overflow-hidden border-x border-white/10">
            <img
              src="/assets/catalog/grad-gown-maroon-flat.jpg"
              alt="Tich & Al graduation gown, gold-trimmed hood and mortarboard cap"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-black/50" />
          </div>

          <div className="relative hidden lg:block lg:col-span-3 h-full overflow-hidden">
            <img
              src="/assets/catalog/church-cassock-magenta.jpg"
              alt="Tailored liturgical clergy cassock by Tich & Al Projects"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-black/55" />
          </div>
        </div>

        <div className="absolute inset-0 flex items-center justify-center px-4 sm:px-8">
          <div className="max-w-3xl text-center">
            <p className="mb-2.5 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E5C158]">
              JHB CBD · PAXI PEP · SA Courier · Zimbabwe, Namibia &amp; Botswana
            </p>
            <h1 className="font-display text-2xl font-extrabold uppercase tracking-tight text-white sm:text-5xl lg:text-6xl text-balance leading-[1.06]">
              Crafting Excellence. Dressing Success.
            </h1>
            <p className="mx-auto mt-3 max-w-xl text-xs leading-relaxed text-zinc-200 sm:mt-4 sm:text-base">
              Direct-from-manufacturer Summer Wear (R280–R330), Winter Tracksuits (R330–R400), Pre-School mattresses &amp; furniture, school uniforms, and graduation regalia.
            </p>

            <div className="mt-6 flex flex-col sm:flex-row sm:flex-wrap items-center justify-center gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={() => onNavigate({ page: 'shop', category: 'all' })}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 bg-white px-7 py-3.5 text-xs font-bold uppercase tracking-widest text-[#0A0A0A] transition-colors hover:bg-[#E5C158] cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Shop New Collection</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'magazine' })}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 bg-[#E5C158] px-7 py-3.5 text-xs font-bold uppercase tracking-widest text-[#0A0A0A] transition-colors hover:bg-white cursor-pointer whitespace-nowrap shrink-0"
              >
                <BookOpen className="h-4 w-4" />
                <span>Flip 2026 Magazine</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'bulk' })}
                className="hidden sm:inline-flex items-center gap-2 border border-white/60 bg-black/45 px-7 py-3.5 text-xs font-bold uppercase tracking-widest text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-white/15 cursor-pointer whitespace-nowrap shrink-0"
              >
                Bulk Institutional Orders
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Fulfilment & Delivery Strip */}
      <div className="border-b border-zinc-200 bg-zinc-50">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 divide-y divide-zinc-200 px-4 text-xs sm:grid-cols-2 lg:grid-cols-4 sm:divide-x sm:divide-y-0 sm:px-6 lg:px-10">
          <div className="flex items-center justify-center gap-2.5 py-3 text-zinc-700">
            <Package className="h-4 w-4 text-[#0F2547] shrink-0" />
            <span>
              <strong className="text-[#0A0A0A]">PAXI PEP Pickup:</strong> From R60 nationwide
            </span>
          </div>
          <div className="flex items-center justify-center gap-2.5 py-3 text-zinc-700">
            <Truck className="h-4 w-4 text-[#0F2547] shrink-0" />
            <span>
              <strong className="text-[#0A0A0A]">Free SA Delivery:</strong> Orders over R3,500
            </span>
          </div>
          <div className="flex items-center justify-center gap-2.5 py-3 text-zinc-700">
            <MapPin className="h-4 w-4 text-[#0F2547] shrink-0" />
            <span>
              <strong className="text-[#0A0A0A]">JHB CBD Collection:</strong> President Street
            </span>
          </div>
          <div className="flex items-center justify-center gap-2.5 py-3 text-zinc-700">
            <Truck className="h-4 w-4 text-[#0F2547] shrink-0" />
            <span>
              <strong className="text-[#0A0A0A]">Zim, Nam &amp; Botswana:</strong> Supply at client&apos;s cost
            </span>
          </div>
        </div>
      </div>

      {/* Section 2: Shop By Category Showcase (Distinct Imagery) */}
      <section className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
        <div className="flex flex-col gap-2 border-b border-zinc-200 pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
              Browse Departments
            </p>
            <h2 className="mt-1 font-display text-2xl font-extrabold uppercase tracking-tight text-[#0A0A0A] sm:text-3xl">
              Shop By Category
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'shop', category: 'all' })}
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0A0A0A] hover:text-[#0F2547] cursor-pointer whitespace-nowrap"
          >
            <span>View Full Catalog ({PRODUCTS.length} Items)</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:gap-5">
          {CATEGORY_SHOWCASE.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => onNavigate({ page: 'shop', category: cat.id })}
              className="group flex flex-col text-left cursor-pointer"
            >
              <div className="aspect-[3/4] w-full overflow-hidden bg-[#F5F5F7]">
                <img
                  src={cat.image}
                  alt={cat.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.04]"
                />
              </div>
              <p className="mt-2.5 font-display text-sm font-bold text-[#0A0A0A] group-hover:text-[#0F2547]">
                {cat.title}
              </p>
              <p className="mt-0.5 text-[11px] text-zinc-500 line-clamp-1">{cat.subtitle}</p>
              <p className="mt-1 text-xs font-semibold text-[#0A0A0A] tabular-nums">
                From {formatZAR(cat.startingPrice)}
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* Section 3: New In & Best Sellers */}
      <section className="mx-auto max-w-[1440px] border-t border-zinc-200 px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
        <div className="flex flex-col gap-3 pb-7 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
              2026 Featured Styles
            </p>
            <h2 className="mt-1 font-display text-2xl font-extrabold uppercase tracking-tight text-[#0A0A0A] sm:text-3xl">
              New In &amp; Best Sellers
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'shop', category: 'all' })}
            className="inline-flex items-center gap-2 bg-[#0A0A0A] px-6 py-3 text-xs font-bold uppercase tracking-widest text-white transition-colors hover:bg-[#0F2547] cursor-pointer whitespace-nowrap self-start sm:self-auto"
          >
            <span>Shop All {PRODUCTS.length} Items</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-7 lg:gap-y-12">
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isSaved={wishlistIds.includes(product.id)}
              onToggleSave={onToggleSave}
              onSelect={(p) => onNavigate({ page: 'product', productId: p.id })}
              onQuickAdd={onQuickAdd}
            />
          ))}
        </div>
      </section>

      {/* Section 3.5: Interactive 2026 Lookbook Magazine Feature */}
      <section className="border-t border-zinc-200 bg-[#09111F] text-white py-14 lg:py-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E5C158]">
                Interactive Digital Edition · 20 Editorial Pages
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold uppercase tracking-tight text-white sm:text-4xl text-balance">
                Flip Through Our 2026 Lookbook Magazine
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-300 sm:text-base">
                Browse Summer Wear sets (R280–R330), Winter Polar Fleece Tracksuits (R330–R400), our Pre-School Mattresses &amp; Classroom Furniture catalog, and graduation regalia with realistic 3D page turns.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'magazine' })}
                  className="inline-flex items-center gap-2 bg-[#E5C158] px-7 py-3.5 text-xs font-bold uppercase tracking-widest text-[#0A0A0A] transition-colors hover:bg-white cursor-pointer"
                >
                  <BookOpen className="h-4 w-4" />
                  <span>Open Interactive Magazine</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'shop', category: 'all' })}
                  className="inline-flex items-center gap-2 border border-white/30 px-6 py-3.5 text-xs font-bold uppercase tracking-widest text-white transition-colors hover:border-white hover:bg-white/10 cursor-pointer"
                >
                  <span>Browse Grid Store</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Interactive Book Preview Card */}
            <div className="lg:col-span-6">
              <button
                type="button"
                onClick={() => onNavigate({ page: 'magazine' })}
                className="group relative mx-auto grid w-full max-w-xl grid-cols-2 overflow-hidden border border-white/15 bg-white text-left shadow-2xl transition-transform duration-300 hover:-translate-y-1 cursor-pointer"
              >
                <div className="border-r border-zinc-200 bg-[#FAF8F4] p-4 sm:p-5 flex flex-col justify-between">
                  <div>
                    <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#0F2547]">
                      Index · P.02
                    </p>
                    <p className="mt-1 font-display text-sm sm:text-base font-extrabold uppercase text-[#0A0A0A]">
                      2026 Collections
                    </p>
                    <ul className="mt-3 space-y-1.5 text-[11px] text-zinc-600">
                      <li className="flex justify-between border-b border-zinc-200 pb-1">
                        <span>02 Graduation Regalia</span>
                        <span className="font-mono">P.04</span>
                      </li>
                      <li className="flex justify-between border-b border-zinc-200 pb-1">
                        <span>04 Summer Wear Sets</span>
                        <span className="font-mono">P.08</span>
                      </li>
                      <li className="flex justify-between border-b border-zinc-200 pb-1">
                        <span>05 Winter Tracksuits</span>
                        <span className="font-mono">P.10</span>
                      </li>
                      <li className="flex justify-between">
                        <span>06 Pre-School Catalog</span>
                        <span className="font-mono">P.12</span>
                      </li>
                    </ul>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-[#0F2547] group-hover:underline">
                    <span>Click to Flip Pages</span>
                    <ArrowRight className="h-3 w-3" />
                  </span>
                </div>

                <div className="relative bg-white p-3 sm:p-4 flex flex-col justify-between">
                  <div className="aspect-[3/4] w-full overflow-hidden bg-[#F5F5F7]">
                    <img
                      src="/assets/catalog/grad-gown-maroon-flat.jpg"
                      alt="Tich & Al 2026 Lookbook Magazine Spread"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="mt-2 flex items-center justify-between text-[10px] font-bold text-[#0A0A0A]">
                    <span>Academic Excellence</span>
                    <span className="font-mono text-zinc-500">P.04</span>
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Johannesburg Workshop & Direct WhatsApp */}
      <section className="border-t border-zinc-200 bg-[#F7F7F8] py-14 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="grid grid-cols-2 gap-4 lg:col-span-6">
              <div className="aspect-[3/4] overflow-hidden bg-zinc-200">
                <img
                  src="/assets/catalog/workshop-studio.jpg"
                  alt="Tich & Al Projects Johannesburg CBD sewing studio"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="aspect-[3/4] overflow-hidden bg-zinc-200">
                <img
                  src="/assets/catalog/workshop-tailor.jpg"
                  alt="Master tailor assembling uniforms in Johannesburg CBD"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0F2547]">
                Reg. {COMPANY_REG} · President Street, Johannesburg CBD
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0A0A0A] sm:text-4xl text-balance">
                Custom Institutional Tailoring &amp; Direct WhatsApp Support
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-zinc-600 sm:text-base">
                Need school badge embroidery, Summer Wear, Winter Polar Fleece Tracksuits, Pre-School furniture, or graduation regalia? We supply institutions across South Africa as well as Zimbabwe, Namibia &amp; Botswana (cross-border transport at client&apos;s cost). Speak directly with Mr Tich Muchina and Ms Allison Wicks&apos; production team.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={buildWhatsAppUrl(
                    'Hello Tich & Al Projects! I would like to discuss uniform or graduation regalia requirements.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#075E54] px-6 py-3.5 text-xs font-bold uppercase tracking-widest text-white transition-colors hover:bg-[#064e46]"
                >
                  <MessageCircle className="h-4 w-4 text-[#25D366]" />
                  <span>Speak on WhatsApp ({WHATSAPP_NUMBER_DISPLAY})</span>
                </a>

                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'about' })}
                  className="inline-flex items-center gap-2 border border-zinc-300 bg-white px-6 py-3.5 text-xs font-bold uppercase tracking-widest text-[#0A0A0A] transition-colors hover:border-[#0A0A0A] cursor-pointer"
                >
                  <span>Our Company Profile</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
