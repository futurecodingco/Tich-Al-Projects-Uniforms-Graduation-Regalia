import {
  ArrowRight,
  Award,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Plus,
  Ruler,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { CATALOGUE_CHAPTERS, CataloguePageData } from '../data/cataloguePages';
import { PRODUCTS } from '../data/products';
import { PageRoute, Product } from '../types';
import {
  ALT_PHONE_DISPLAY,
  buildWhatsAppUrl,
  COMPANY_EMAIL,
  COMPANY_REG,
  formatZAR,
  SOCIAL_FACEBOOK_URL,
  SOCIAL_INSTAGRAM_URL,
  SOCIAL_TIKTOK_URL,
  WHATSAPP_NUMBER_DISPLAY,
} from '../utils/format';

interface MagazinePageRendererProps {
  page: CataloguePageData;
  side: 'left' | 'right' | 'single';
  onJumpToPage: (pageNumber: number) => void;
  onNavigate: (next: PageRoute) => void;
  onQuickAdd: (product: Product, size: string, color: string) => void;
  onOpenSizeGuide: () => void;
}

function getProductsByIds(ids?: string[]): Product[] {
  if (!ids) return [];
  return ids
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p));
}

export function MagazinePageRenderer({
  page,
  side,
  onJumpToPage,
  onNavigate,
  onQuickAdd,
  onOpenSizeGuide,
}: MagazinePageRendererProps) {
  const stopDrag = (e: React.SyntheticEvent) => {
    e.stopPropagation();
  };

  const pageProducts = getProductsByIds(page.productIds);

  const bgClass =
    page.theme === 'dark-cover'
      ? 'bg-[#09111F] text-white'
      : page.theme === 'ivory'
      ? 'bg-[#FAF8F4] text-[#0A0A0A]'
      : page.theme === 'slate'
      ? 'bg-[#F3F4F6] text-[#0A0A0A]'
      : 'bg-white text-[#0A0A0A]';

  // Spine depth shadow (gives realistic open-book crease near center bind)
  const spineShadow =
    side === 'left'
      ? 'bg-gradient-to-l from-black/[0.11] via-black/[0.025] to-transparent right-0 w-9'
      : side === 'right'
      ? 'bg-gradient-to-r from-black/[0.11] via-black/[0.025] to-transparent left-0 w-9'
      : '';

  const isCoverOrBack = page.layout === 'cover' || page.layout === 'back-cover';

  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden select-none ${bgClass} ${
        isCoverOrBack ? 'p-5 sm:p-7' : 'px-4 py-4 sm:px-6 sm:py-5'
      }`}
    >
      {/* Realistic Spine Ambient Occlusion Gradient */}
      {spineShadow && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-0 z-20 ${spineShadow}`}
        />
      )}

      {/* Subtle Paper Grain / Sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-br from-white/[0.06] via-transparent to-black/[0.03]"
      />

      {/* Running Magazine Header (Pages 2–15) */}
      {!isCoverOrBack && (
        <div className="relative z-10 flex items-center justify-between border-b border-zinc-200/80 pb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-500">
          <span className="truncate">{page.sectionLabel}</span>
          <span className="font-mono text-[10px] text-zinc-400">
            TICH &amp; AL · 2026
          </span>
        </div>
      )}

      {/* Main Content Area */}
      <div className="relative z-10 flex-1 overflow-hidden py-2.5 flex flex-col justify-between">
        {/* === PAGE 1: FRONT COVER === */}
        {page.layout === 'cover' && (
          <div className="flex h-full flex-col justify-between">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <img
                  src="/assets/aistudio/WhatsApp_Image_2026-12-14_at_12.55.51_PM_70458c74.jpeg"
                  alt="Tich & Al Projects Crest"
                  className="h-10 w-10 rounded bg-white object-contain p-0.5 shadow"
                />
                <div>
                  <p className="font-display text-xs font-extrabold uppercase tracking-[0.2em] text-[#E5C158]">
                    Lookbook Magazine
                  </p>
                  <p className="text-[10px] text-zinc-300">2026 Collection Edition</p>
                </div>
              </div>
              <span className="border border-[#E5C158]/50 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-[#E5C158]">
                SA &amp; SADC
              </span>
            </div>

            <div className="my-2 grid grid-cols-12 gap-2.5 flex-1 min-h-0">
              <div className="col-span-7 relative overflow-hidden bg-zinc-900">
                <img
                  src="/assets/catalog/school-prep-blazer-set.jpg"
                  alt="Tailored School & Corporate Blazers"
                  className="h-full w-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <p className="absolute bottom-2.5 left-2.5 right-2.5 text-[10px] font-bold uppercase tracking-wider text-white">
                  Tailored School &amp; Summer Wear
                </p>
              </div>
              <div className="col-span-5 grid grid-rows-2 gap-2.5">
                <div className="relative overflow-hidden bg-zinc-900">
                  <img
                    src="/assets/catalog/grad-gown-maroon-flat.jpg"
                    alt="Graduation Regalia"
                    className="h-full w-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <p className="absolute bottom-2 left-2 text-[9px] font-bold uppercase tracking-wider text-[#E5C158]">
                    Graduation
                  </p>
                </div>
                <div className="relative overflow-hidden bg-zinc-900">
                  <img
                    src="/assets/catalog/winter-4pc-navy-red.jpg"
                    alt="Winter Polar Fleece Tracksuits"
                    className="h-full w-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <p className="absolute bottom-2 left-2 text-[9px] font-bold uppercase tracking-wider text-white">
                    Winter Tracksuits
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight leading-none text-white">
                Tich &amp; Al Projects
              </h1>
              <p className="mt-1.5 text-[11px] font-medium tracking-wide text-zinc-300">
                {page.subtitle}
              </p>

              <div className="mt-3 flex items-center justify-between gap-2 border-t border-white/15 pt-3">
                <span className="text-[10px] font-semibold uppercase tracking-widest text-[#E5C158]">
                  Crafting Excellence. Dressing Success.
                </span>
                <button
                  type="button"
                  onPointerDown={stopDrag}
                  onClick={(e) => {
                    e.stopPropagation();
                    onJumpToPage(2);
                  }}
                  className="inline-flex items-center gap-1.5 bg-[#E5C158] px-3.5 py-2 text-[10px] font-bold uppercase tracking-widest text-[#0A0A0A] hover:bg-white transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Open Magazine</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* === PAGE 2: TABLE OF CONTENTS === */}
        {page.layout === 'toc' && (
          <div className="flex h-full flex-col justify-between">
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-extrabold uppercase tracking-tight text-[#0F2547]">
                {page.title}
              </h2>
              <p className="mt-1 text-[11px] text-zinc-600">{page.subtitle}</p>
            </div>

            <div className="my-2 divide-y divide-zinc-200/90 border-y border-zinc-200/90">
              {CATALOGUE_CHAPTERS.map((chap) => (
                <button
                  key={chap.number}
                  type="button"
                  onPointerDown={stopDrag}
                  onClick={(e) => {
                    e.stopPropagation();
                    onJumpToPage(chap.pageNumber);
                  }}
                  className="group flex w-full items-center justify-between gap-3 py-2 text-left transition-colors hover:bg-white/80 px-1.5 cursor-pointer"
                >
                  <div className="flex items-baseline gap-2.5 min-w-0">
                    <span className="font-mono text-xs font-bold text-[#0F2547] shrink-0">
                      {chap.number}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate font-display text-xs font-bold text-[#0A0A0A] group-hover:text-[#0F2547] group-hover:underline">
                        {chap.title}
                      </p>
                      <p className="truncate text-[10px] text-zinc-500">{chap.subtitle}</p>
                    </div>
                  </div>
                  <span className="font-mono text-[10px] font-semibold text-zinc-500 tabular-nums shrink-0">
                    P.{String(chap.pageNumber).padStart(2, '0')}
                  </span>
                </button>
              ))}
            </div>

            <div className="flex items-center justify-between gap-3 bg-[#0F2547] px-3.5 py-2.5 text-white">
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#E5C158]">
                  {page.calloutTitle}
                </p>
                <p className="truncate text-[10px] text-zinc-200">{page.calloutBody}</p>
              </div>
              <button
                type="button"
                onPointerDown={stopDrag}
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigate({ page: 'shop', category: 'all' });
                }}
                className="shrink-0 border border-white/40 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider hover:bg-white hover:text-[#0A0A0A] cursor-pointer"
              >
                Full Store
              </button>
            </div>
          </div>
        )}

        {/* === PAGE 3: BENEFITS & PHILOSOPHY === */}
        {page.layout === 'benefits' && (
          <div className="flex h-full flex-col justify-between gap-2">
            <div>
              <h2 className="font-display text-lg sm:text-xl font-extrabold uppercase tracking-tight text-[#0A0A0A]">
                {page.title}
              </h2>
              <p className="mt-0.5 text-[11px] text-zinc-500">{page.subtitle}</p>
            </div>

            <div className="grid grid-cols-12 gap-3 flex-1 min-h-0">
              <div className="col-span-5 relative overflow-hidden bg-zinc-100">
                <img
                  src="/assets/catalog/workshop-studio.jpg"
                  alt="Tich & Al Projects Sewing Studio Johannesburg CBD"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-black/75 p-2 text-white">
                  <p className="text-[9px] font-bold uppercase tracking-widest text-[#E5C158]">
                    President St, JHB CBD
                  </p>
                  <p className="text-[10px]">Direct Factory Tailoring</p>
                </div>
              </div>

              <div className="col-span-7 flex flex-col justify-between gap-1.5">
                {[
                  {
                    icon: Award,
                    title: 'Team Unity & Pride',
                    desc: 'Coordinated colour stories foster belonging across learners, staff & congregations.',
                  },
                  {
                    icon: ShieldCheck,
                    title: 'Easy-Care Durability',
                    desc: 'Trevira, brushed fleece & D59 drill engineered for everyday wash & wear.',
                  },
                  {
                    icon: Sparkles,
                    title: 'In-House Crest Embroidery',
                    desc: 'School badges, ECD logos & corporate crests archived for repeat continuity.',
                  },
                  {
                    icon: CheckCircle2,
                    title: 'Direct Manufacturer Rates',
                    desc: 'Factory pricing with transparent institutional tiers from 10+ to 500+ units.',
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="border border-zinc-200 bg-zinc-50/70 p-2"
                  >
                    <div className="flex items-center gap-1.5">
                      <item.icon className="h-3.5 w-3.5 text-[#0F2547] shrink-0" />
                      <p className="font-display text-[11px] font-bold text-[#0A0A0A]">
                        {item.title}
                      </p>
                    </div>
                    <p className="mt-0.5 text-[10px] leading-snug text-zinc-600">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {page.swatches && (
              <div className="flex items-center justify-between border-t border-zinc-200 pt-2">
                <span className="text-[9px] font-bold uppercase tracking-widest text-zinc-500">
                  Core Palette
                </span>
                <div className="flex items-center gap-2.5">
                  {page.swatches.map((sw) => (
                    <div key={sw.name} className="flex items-center gap-1">
                      <span
                        className="h-3 w-3 rounded-full border border-zinc-300"
                        style={{ backgroundColor: sw.hex }}
                      />
                      <span className="text-[9px] font-medium text-zinc-600 hidden sm:inline">
                        {sw.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* === SHOWCASE 2 HERO GARMENTS === */}
        {page.layout === 'showcase-2' && (
          <div className="flex h-full flex-col justify-between gap-2">
            <div>
              <h2 className="font-display text-lg sm:text-xl font-extrabold uppercase tracking-tight text-[#0A0A0A]">
                {page.title}
              </h2>
              <p className="mt-0.5 text-[11px] text-zinc-500 line-clamp-2">{page.subtitle}</p>
            </div>

            <div className="grid grid-cols-2 gap-3 flex-1 min-h-0">
              {pageProducts.slice(0, 2).map((product) => (
                <div
                  key={product.id}
                  className="flex flex-col justify-between border border-zinc-200 bg-white p-2"
                >
                  <div
                    onPointerDown={stopDrag}
                    onClick={(e) => {
                      e.stopPropagation();
                      onNavigate({ page: 'product', productId: product.id });
                    }}
                    className="relative flex-1 min-h-0 overflow-hidden bg-[#F5F5F7] cursor-pointer group"
                  >
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.04]"
                    />
                    {product.tag && (
                      <span className="absolute left-1.5 top-1.5 bg-[#0A0A0A] px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white">
                        {product.tag}
                      </span>
                    )}
                  </div>

                  <div className="pt-2">
                    <p className="font-mono text-[9px] text-zinc-400">{product.sku}</p>
                    <p className="truncate font-display text-xs font-bold text-[#0A0A0A]">
                      {product.name}
                    </p>
                    <div className="mt-1 flex items-center justify-between">
                      <span className="text-xs font-extrabold text-[#0F2547] tabular-nums">
                        {formatZAR(product.price)}
                      </span>
                      {product.bulkPrice < product.price && (
                        <span className="text-[9px] text-zinc-500 tabular-nums">
                          Bulk {formatZAR(product.bulkPrice)}
                        </span>
                      )}
                    </div>
                    <div className="mt-2 grid grid-cols-2 gap-1.5">
                      <button
                        type="button"
                        onPointerDown={stopDrag}
                        onClick={(e) => {
                          e.stopPropagation();
                          onNavigate({ page: 'product', productId: product.id });
                        }}
                        className="border border-zinc-300 py-1 text-[10px] font-bold uppercase tracking-wider text-[#0A0A0A] hover:border-[#0A0A0A] cursor-pointer"
                      >
                        Details
                      </button>
                      <button
                        type="button"
                        onPointerDown={stopDrag}
                        onClick={(e) => {
                          e.stopPropagation();
                          onQuickAdd(
                            product,
                            product.sizes[0] ?? 'M',
                            product.colors[0]?.name ?? 'Standard'
                          );
                        }}
                        className="inline-flex items-center justify-center gap-1 bg-[#0A0A0A] py-1 text-[10px] font-bold uppercase tracking-wider text-white hover:bg-[#0F2547] cursor-pointer"
                      >
                        <Plus className="h-3 w-3" />
                        <span>Bag</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {(page.swatches || page.calloutTitle) && (
              <div className="flex items-center justify-between gap-2 border-t border-zinc-200 pt-2">
                {page.swatches ? (
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] font-bold uppercase tracking-wider text-zinc-500">
                      Palette:
                    </span>
                    {page.swatches.map((s) => (
                      <span
                        key={s.name}
                        title={s.name}
                        className="h-3.5 w-3.5 rounded-full border border-zinc-300"
                        style={{ backgroundColor: s.hex }}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="min-w-0">
                    <span className="text-[10px] font-bold text-[#0F2547]">
                      {page.calloutTitle}:{' '}
                    </span>
                    <span className="text-[10px] text-zinc-600">{page.calloutBody}</span>
                  </div>
                )}
                {page.swatches && page.calloutTitle && (
                  <span className="hidden sm:inline truncate text-[10px] font-medium text-zinc-600">
                    {page.calloutTitle}
                  </span>
                )}
              </div>
            )}
          </div>
        )}

        {/* === SHOWCASE 3 PRODUCTS === */}
        {page.layout === 'showcase-3' && (
          <div className="flex h-full flex-col justify-between gap-2">
            <div>
              <h2 className="font-display text-lg sm:text-xl font-extrabold uppercase tracking-tight text-[#0A0A0A]">
                {page.title}
              </h2>
              <p className="mt-0.5 text-[11px] text-zinc-500 line-clamp-2">{page.subtitle}</p>
            </div>

            <div className="grid grid-cols-3 gap-2.5 flex-1 min-h-0">
              {pageProducts.slice(0, 3).map((product) => (
                <div
                  key={product.id}
                  className="flex flex-col justify-between border border-zinc-200 bg-white p-1.5"
                >
                  <div
                    onPointerDown={stopDrag}
                    onClick={(e) => {
                      e.stopPropagation();
                      onNavigate({ page: 'product', productId: product.id });
                    }}
                    className="relative flex-1 min-h-0 overflow-hidden bg-[#F5F5F7] cursor-pointer group"
                  >
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="pt-1.5">
                    <p className="truncate font-display text-[11px] font-bold text-[#0A0A0A]">
                      {product.name}
                    </p>
                    <p className="text-[11px] font-extrabold text-[#0F2547] tabular-nums">
                      {formatZAR(product.price)}
                    </p>
                    <div className="mt-1.5 flex gap-1">
                      <button
                        type="button"
                        onPointerDown={stopDrag}
                        onClick={(e) => {
                          e.stopPropagation();
                          onNavigate({ page: 'product', productId: product.id });
                        }}
                        className="flex-1 border border-zinc-300 py-1 text-[9px] font-bold uppercase text-[#0A0A0A] hover:border-[#0A0A0A] cursor-pointer"
                      >
                        View
                      </button>
                      <button
                        type="button"
                        onPointerDown={stopDrag}
                        onClick={(e) => {
                          e.stopPropagation();
                          onQuickAdd(
                            product,
                            product.sizes[0] ?? 'M',
                            product.colors[0]?.name ?? 'Standard'
                          );
                        }}
                        className="bg-[#0A0A0A] px-2 py-1 text-[9px] font-bold uppercase text-white hover:bg-[#0F2547] cursor-pointer"
                        title="Quick Add to Bag"
                      >
                        +Bag
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between gap-2 border-t border-zinc-200 pt-2">
              {page.swatches ? (
                <div className="flex items-center gap-1.5">
                  <span className="text-[9px] font-bold uppercase tracking-wider text-zinc-500">
                    Colour Story:
                  </span>
                  {page.swatches.map((s) => (
                    <span
                      key={s.name}
                      title={s.name}
                      className="h-3 w-3 rounded-full border border-zinc-300"
                      style={{ backgroundColor: s.hex }}
                    />
                  ))}
                </div>
              ) : (
                <p className="truncate text-[10px] text-zinc-600">
                  <strong className="text-[#0F2547]">{page.calloutTitle}:</strong>{' '}
                  {page.calloutBody}
                </p>
              )}
              <button
                type="button"
                onPointerDown={stopDrag}
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigate({
                    page: 'shop',
                    category: pageProducts[0]?.category ?? 'all',
                  });
                }}
                className="shrink-0 text-[10px] font-bold uppercase tracking-wider text-[#0F2547] hover:underline cursor-pointer"
              >
                Shop All →
              </button>
            </div>
          </div>
        )}

        {/* === EDITORIAL 4-GRID & MIX-MATCH === */}
        {(page.layout === 'editorial-4' || page.layout === 'mix-match') && (
          <div className="flex h-full flex-col justify-between gap-2">
            <div>
              <h2 className="font-display text-lg sm:text-xl font-extrabold uppercase tracking-tight text-[#0A0A0A]">
                {page.title}
              </h2>
              <p className="mt-0.5 text-[11px] text-zinc-500 line-clamp-2">{page.subtitle}</p>
            </div>

            <div className="grid grid-cols-2 grid-rows-2 gap-2.5 flex-1 min-h-0">
              {pageProducts.slice(0, 4).map((product, idx) => (
                <div
                  key={product.id}
                  className="flex gap-2 border border-zinc-200 bg-white p-1.5 min-h-0"
                >
                  <div
                    onPointerDown={stopDrag}
                    onClick={(e) => {
                      e.stopPropagation();
                      onNavigate({ page: 'product', productId: product.id });
                    }}
                    className="relative w-2/5 h-full shrink-0 overflow-hidden bg-[#F5F5F7] cursor-pointer"
                  >
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="h-full w-full object-cover object-top"
                    />
                    {page.layout === 'mix-match' && (
                      <span className="absolute left-1 top-1 bg-[#0F2547] px-1 py-0.5 font-mono text-[8px] font-bold text-white">
                        0{idx + 1}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col justify-between min-w-0 py-0.5">
                    <div>
                      <p className="font-mono text-[9px] text-zinc-400">{product.styleTag}</p>
                      <p className="line-clamp-2 font-display text-[11px] font-bold leading-tight text-[#0A0A0A]">
                        {product.name}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-extrabold text-[#0F2547] tabular-nums">
                        {formatZAR(product.price)}
                      </p>
                      <div className="mt-1 flex gap-1">
                        <button
                          type="button"
                          onPointerDown={stopDrag}
                          onClick={(e) => {
                            e.stopPropagation();
                            onNavigate({ page: 'product', productId: product.id });
                          }}
                          className="border border-zinc-300 px-1.5 py-0.5 text-[9px] font-bold uppercase text-[#0A0A0A] hover:border-[#0A0A0A] cursor-pointer"
                        >
                          View
                        </button>
                        <button
                          type="button"
                          onPointerDown={stopDrag}
                          onClick={(e) => {
                            e.stopPropagation();
                            onQuickAdd(
                              product,
                              product.sizes[0] ?? 'M',
                              product.colors[0]?.name ?? 'Standard'
                            );
                          }}
                          className="bg-[#0A0A0A] px-2 py-0.5 text-[9px] font-bold uppercase text-white hover:bg-[#0F2547] cursor-pointer"
                        >
                          +Bag
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between gap-2 border-t border-zinc-200 pt-1.5">
              {page.swatches ? (
                <div className="flex items-center gap-1.5">
                  <span className="text-[9px] font-bold uppercase tracking-wider text-zinc-500">
                    Swatches:
                  </span>
                  {page.swatches.map((s) => (
                    <span
                      key={s.name}
                      title={s.name}
                      className="h-3 w-3 rounded-full border border-zinc-300"
                      style={{ backgroundColor: s.hex }}
                    />
                  ))}
                </div>
              ) : (
                <p className="truncate text-[10px] text-zinc-600">
                  <strong className="text-[#0F2547]">{page.calloutTitle}:</strong>{' '}
                  {page.calloutBody}
                </p>
              )}
              <button
                type="button"
                onPointerDown={stopDrag}
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigate({ page: 'bulk' });
                }}
                className="shrink-0 text-[10px] font-bold uppercase tracking-wider text-[#0F2547] hover:underline cursor-pointer"
              >
                Bulk Quote →
              </button>
            </div>
          </div>
        )}

        {/* === PAGE 11: OUTERWEAR & FIT GUIDE === */}
        {page.layout === 'fit-guide' && (
          <div className="flex h-full flex-col justify-between gap-2">
            <div>
              <h2 className="font-display text-lg sm:text-xl font-extrabold uppercase tracking-tight text-[#0A0A0A]">
                {page.title}
              </h2>
              <p className="mt-0.5 text-[11px] text-zinc-500">{page.subtitle}</p>
            </div>

            <div className="grid grid-cols-3 gap-2 flex-1 min-h-0">
              {pageProducts.slice(0, 3).map((product) => (
                <div
                  key={product.id}
                  className="flex flex-col justify-between border border-zinc-200 bg-white p-1.5"
                >
                  <div
                    onPointerDown={stopDrag}
                    onClick={(e) => {
                      e.stopPropagation();
                      onNavigate({ page: 'product', productId: product.id });
                    }}
                    className="flex-1 min-h-0 overflow-hidden bg-[#F5F5F7] cursor-pointer"
                  >
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div className="pt-1.5">
                    <p className="truncate font-display text-[10px] font-bold text-[#0A0A0A]">
                      {product.name}
                    </p>
                    <div className="mt-1 flex items-center justify-between">
                      <span className="text-[11px] font-extrabold text-[#0F2547] tabular-nums">
                        {formatZAR(product.price)}
                      </span>
                      <button
                        type="button"
                        onPointerDown={stopDrag}
                        onClick={(e) => {
                          e.stopPropagation();
                          onQuickAdd(
                            product,
                            product.sizes[0] ?? 'M',
                            product.colors[0]?.name ?? 'Standard'
                          );
                        }}
                        className="bg-[#0A0A0A] px-1.5 py-0.5 text-[9px] font-bold uppercase text-white cursor-pointer"
                      >
                        +Bag
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Reference-inspired 3 Fit Categories Box */}
            <div className="grid grid-cols-3 gap-2 bg-white border border-zinc-200 p-2.5">
              {[
                {
                  fit: 'Fitted',
                  note: 'Contoured waist & shaped shoulder for blazers, dresses & formal tunics.',
                },
                {
                  fit: 'Regular Fit',
                  note: 'Balanced everyday silhouette for golf shirts, scrubs & school knitwear.',
                },
                {
                  fit: 'Relaxed Fit',
                  note: 'Generous ease over layering for puffers, parkas, hoodies & conti suits.',
                },
              ].map((f) => (
                <div key={f.fit}>
                  <p className="font-display text-[10px] font-extrabold uppercase tracking-wider text-[#0F2547]">
                    {f.fit}
                  </p>
                  <p className="mt-0.5 text-[9px] leading-snug text-zinc-600">{f.note}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* === PAGE 14: HOW TO ORDER (5-STEP WORKFLOW) === */}
        {page.layout === 'how-to-order' && (
          <div className="flex h-full flex-col justify-between gap-2">
            <div>
              <h2 className="font-display text-lg sm:text-xl font-extrabold uppercase tracking-tight text-[#0A0A0A]">
                {page.title}
              </h2>
              <p className="mt-0.5 text-[11px] text-zinc-500">{page.subtitle}</p>
            </div>

            <div className="space-y-2 flex-1 flex flex-col justify-center">
              {[
                {
                  step: '01',
                  title: 'Browse & Shortlist',
                  desc: 'Select individual styles or institutional packs from this lookbook or our online store.',
                },
                {
                  step: '02',
                  title: 'Share Logo & Quantities on WhatsApp',
                  desc: `Message ${WHATSAPP_NUMBER_DISPLAY} with crest artwork, garment colours & estimated headcount.`,
                },
                {
                  step: '03',
                  title: 'Sizing & Proforma Approval',
                  desc: 'Confirm learner or adult staff sizing sets at our President St studio or via SA Size Chart.',
                },
                {
                  step: '04',
                  title: 'Tailoring & Embroidery Run',
                  desc: 'Cut, stitched, pressed & quality-checked in our Johannesburg CBD production floor.',
                },
                {
                  step: '05',
                  title: 'SA Delivery or Zim, Nam & Botswana Export',
                  desc: 'PAXI PEP Store (from R60), SA Courier (free over R3,500), JHB CBD pickup, or export to Zimbabwe, Namibia & Botswana (at client’s cost).',
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="flex items-start gap-2.5 border border-zinc-200 bg-zinc-50/70 px-3 py-2"
                >
                  <span className="font-mono text-xs font-extrabold text-[#0F2547] shrink-0">
                    {item.step}
                  </span>
                  <div className="min-w-0">
                    <p className="font-display text-xs font-bold text-[#0A0A0A]">
                      {item.title}
                    </p>
                    <p className="text-[10px] leading-snug text-zinc-600">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between border-t border-zinc-200 pt-2">
              <span className="text-[10px] text-zinc-500">
                Fast EFT &amp; School/Corporate Proforma Invoices supported
              </span>
              <button
                type="button"
                onPointerDown={stopDrag}
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigate({ page: 'bulk' });
                }}
                className="bg-[#0F2547] px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white hover:bg-[#0A0A0A] cursor-pointer whitespace-nowrap"
              >
                Start Bulk Quote
              </button>
            </div>
          </div>
        )}

        {/* === PAGE 15: SA SIZE GUIDE TABLE === */}
        {page.layout === 'size-chart' && (
          <div className="flex h-full flex-col justify-between gap-2">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h2 className="font-display text-lg sm:text-xl font-extrabold uppercase tracking-tight text-[#0A0A0A]">
                  {page.title}
                </h2>
                <p className="mt-0.5 text-[11px] text-zinc-500">{page.subtitle}</p>
              </div>
              <button
                type="button"
                onPointerDown={stopDrag}
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenSizeGuide();
                }}
                className="inline-flex items-center gap-1 border border-zinc-300 bg-white px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-[#0A0A0A] hover:border-[#0A0A0A] cursor-pointer shrink-0"
              >
                <Ruler className="h-3 w-3" />
                <span>Full Chart</span>
              </button>
            </div>

            <div className="space-y-2.5 flex-1 min-h-0">
              <div className="border border-zinc-200 bg-white">
                <div className="bg-[#0F2547] px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-white">
                  ECD &amp; School Learner Sizing (cm)
                </div>
                <table className="w-full text-left text-[10px] tabular-nums">
                  <thead className="border-b border-zinc-200 bg-zinc-50 text-zinc-500">
                    <tr>
                      <th className="px-2 py-1 font-semibold">Age</th>
                      <th className="px-2 py-1 font-semibold">Chest</th>
                      <th className="px-2 py-1 font-semibold">Waist</th>
                      <th className="px-2 py-1 font-semibold">Height</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-100">
                    {[
                      ['2–3Y', '54–56', '51–53', '92–98'],
                      ['4–5Y', '58–60', '54–56', '104–110'],
                      ['6–7Y', '62–65', '57–59', '116–122'],
                      ['8–9Y', '66–70', '60–63', '128–134'],
                      ['10–11Y', '72–76', '64–67', '140–146'],
                      ['12–13Y', '78–83', '68–72', '152–158'],
                    ].map((row) => (
                      <tr key={row[0]}>
                        <td className="px-2 py-1 font-bold text-[#0A0A0A]">{row[0]}</td>
                        <td className="px-2 py-1 text-zinc-600">{row[1]}</td>
                        <td className="px-2 py-1 text-zinc-600">{row[2]}</td>
                        <td className="px-2 py-1 text-zinc-600">{row[3]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="border border-zinc-200 bg-white">
                <div className="bg-[#0A0A0A] px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-white">
                  Adult Corporate, Scrubs &amp; Regalia
                </div>
                <table className="w-full text-left text-[10px] tabular-nums">
                  <thead className="border-b border-zinc-200 bg-zinc-50 text-zinc-500">
                    <tr>
                      <th className="px-2 py-1 font-semibold">Size</th>
                      <th className="px-2 py-1 font-semibold">SA Numeric</th>
                      <th className="px-2 py-1 font-semibold">Chest (cm)</th>
                      <th className="px-2 py-1 font-semibold">Gown Height</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-100">
                    {[
                      ['S', '32–34', '88–94', '155–165 cm'],
                      ['M', '36–38', '96–102', '165–175 cm'],
                      ['L', '40–42', '104–110', '175–183 cm'],
                      ['XL–2XL', '44–48', '112–126', '183–195 cm'],
                    ].map((row) => (
                      <tr key={row[0]}>
                        <td className="px-2 py-1 font-bold text-[#0A0A0A]">{row[0]}</td>
                        <td className="px-2 py-1 text-zinc-600">{row[1]}</td>
                        <td className="px-2 py-1 text-zinc-600">{row[2]}</td>
                        <td className="px-2 py-1 text-zinc-600">{row[3]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <p className="text-[9px] text-zinc-500">
              Unsure about sizing? Speak with our JHB CBD fitting desk for sample try-on packs.
            </p>
          </div>
        )}

        {/* === PAGE 16: BACK COVER === */}
        {page.layout === 'back-cover' && (
          <div className="flex h-full flex-col justify-between">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <img
                  src="/assets/aistudio/WhatsApp_Image_2026-12-14_at_12.55.51_PM_70458c74.jpeg"
                  alt="Tich & Al Projects Crest"
                  className="h-10 w-10 rounded bg-white object-contain p-0.5"
                />
                <div>
                  <p className="font-display text-xs font-extrabold uppercase tracking-wider text-white">
                    Tich &amp; Al Projects (Pty) Ltd
                  </p>
                  <p className="font-mono text-[10px] text-[#E5C158]">Reg. {COMPANY_REG}</p>
                </div>
              </div>
            </div>

            <div className="my-3 grid grid-cols-2 gap-3 flex-1 min-h-0">
              <div className="overflow-hidden bg-zinc-900">
                <img
                  src="/assets/catalog/workshop-tailor.jpg"
                  alt="Master Tailor at Tich & Al Projects"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-col justify-center space-y-2.5">
                <h2 className="font-display text-xl font-extrabold uppercase leading-tight text-white">
                  Let&apos;s Dress Your Team
                </h2>
                <p className="text-[11px] leading-relaxed text-zinc-300">
                  Directed by Mr Tich Muchina &amp; Ms Allison Wicks. Supplying uniforms, tracksuits, Pre-School furniture &amp; regalia across South Africa, Zimbabwe, Namibia &amp; Botswana (at client&apos;s cost).
                </p>
                <div className="space-y-1.5 pt-1 text-[10px] text-zinc-300">
                  <p className="flex items-center gap-2">
                    <MapPin className="h-3.5 w-3.5 text-[#E5C158] shrink-0" />
                    <span>President Street, Johannesburg CBD</span>
                  </p>
                  <p className="flex items-center gap-2 tabular-nums">
                    <Phone className="h-3.5 w-3.5 text-[#E5C158] shrink-0" />
                    <span>
                      {WHATSAPP_NUMBER_DISPLAY} / {ALT_PHONE_DISPLAY}
                    </span>
                  </p>
                  <p className="flex items-center gap-2 truncate">
                    <Mail className="h-3.5 w-3.5 text-[#E5C158] shrink-0" />
                    <span className="truncate">{COMPANY_EMAIL}</span>
                  </p>
                </div>
                <div className="flex flex-wrap gap-2.5 pt-1 text-[10px] font-semibold text-[#E5C158]">
                  <a
                    href={SOCIAL_FACEBOOK_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onPointerDown={stopDrag}
                    onClick={(e) => e.stopPropagation()}
                    className="underline hover:text-white"
                  >
                    Facebook
                  </a>
                  <a
                    href={SOCIAL_INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onPointerDown={stopDrag}
                    onClick={(e) => e.stopPropagation()}
                    className="underline hover:text-white"
                  >
                    Instagram
                  </a>
                  <a
                    href={SOCIAL_TIKTOK_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onPointerDown={stopDrag}
                    onClick={(e) => e.stopPropagation()}
                    className="underline hover:text-white"
                  >
                    TikTok
                  </a>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/15 pt-3">
              <a
                href={buildWhatsAppUrl(
                  'Hello Tich & Al Projects! I just flipped through your 2026 Lookbook Magazine and would like to enquire.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                onPointerDown={stopDrag}
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1.5 bg-[#25D366] px-3.5 py-2 text-[10px] font-bold uppercase tracking-wider text-[#0A0A0A] hover:bg-white transition-colors"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>Speak on WhatsApp</span>
              </a>

              <button
                type="button"
                onPointerDown={stopDrag}
                onClick={(e) => {
                  e.stopPropagation();
                  onJumpToPage(1);
                }}
                className="border border-white/30 px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-white hover:bg-white hover:text-[#0A0A0A] transition-colors cursor-pointer"
              >
                Close Cover ↺
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Magazine Folio Footer (Pages 2–15) */}
      {!isCoverOrBack && (
        <div className="relative z-10 flex items-center justify-between border-t border-zinc-200/80 pt-1.5 text-[10px] text-zinc-400">
          {side === 'left' ? (
            <>
              <span className="font-mono font-bold text-[#0A0A0A] tabular-nums">
                {String(page.pageNumber).padStart(2, '0')}
              </span>
              <span className="truncate">Tich &amp; Al Projects · {WHATSAPP_NUMBER_DISPLAY}</span>
            </>
          ) : (
            <>
              <span className="truncate">Johannesburg CBD · Free SA Delivery R3,500+</span>
              <span className="font-mono font-bold text-[#0A0A0A] tabular-nums">
                {String(page.pageNumber).padStart(2, '0')}
              </span>
            </>
          )}
        </div>
      )}
    </div>
  );
}
