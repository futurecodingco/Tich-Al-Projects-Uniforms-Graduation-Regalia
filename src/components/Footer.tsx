import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { PageRoute } from '../types';
import {
  ALT_PHONE_DISPLAY,
  buildWhatsAppUrl,
  COMPANY_EMAIL,
  COMPANY_REG,
  SOCIAL_FACEBOOK_URL,
  SOCIAL_INSTAGRAM_URL,
  SOCIAL_TIKTOK_URL,
  WHATSAPP_NUMBER_DISPLAY,
} from '../utils/format';

interface FooterProps {
  onNavigate: (next: PageRoute) => void;
  onOpenSizeGuide: () => void;
}

export function Footer({ onNavigate, onOpenSizeGuide }: FooterProps) {
  return (
    <footer className="bg-[#0A0A0A] text-white">
      <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-10">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <img
                src="/assets/aistudio/WhatsApp_Image_2026-12-14_at_12.55.51_PM_70458c74.jpeg"
                alt="Tich & Al Projects Emblem"
                referrerPolicy="no-referrer"
                className="h-12 w-12 rounded bg-white object-contain p-0.5"
              />
              <div>
                <p className="font-display text-lg font-extrabold tracking-tight">
                  TICH &amp; AL PROJECTS (PTY) LTD
                </p>
                <p className="text-xs text-zinc-400">Building a Brighter Future Together</p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-zinc-400">
              Registered South African uniform &amp; graduation regalia manufacturer (Reg. {COMPANY_REG}). Nationwide PAXI &amp; courier delivery across SA, plus export supply to Zimbabwe, Namibia &amp; Botswana (at client&apos;s cost).
            </p>
          </div>

          {/* Shop Collections */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-300">
              Collections
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs text-zinc-400">
              {[
                { cat: 'summer' as const, label: 'Summer Wear Uniforms' },
                { cat: 'winter' as const, label: 'Winter Wear (Tracksuits)' },
                { cat: 'preschool' as const, label: 'Pre-School Mattresses & Furniture' },
                { cat: 'graduation' as const, label: 'Graduation Regalia' },
                { cat: 'school' as const, label: 'School Blazers & Knitwear' },
                { cat: 'ecd' as const, label: 'ECD & Pre-School Sets' },
                { cat: 'corporate' as const, label: 'Corporate & Medical Scrubs' },
                { cat: 'workwear' as const, label: 'Hi-Vis & Workwear' },
                { cat: 'church' as const, label: 'Church & Faith Uniforms' },
              ].map((link) => (
                <li key={link.cat}>
                  <button
                    type="button"
                    onClick={() => onNavigate({ page: 'shop', category: link.cat })}
                    className="transition-colors hover:text-white cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Pages */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-300">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs text-zinc-400">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'home' })}
                  className="transition-colors hover:text-white cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'shop', category: 'all' })}
                  className="transition-colors hover:text-white cursor-pointer"
                >
                  Shop Catalog
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'magazine' })}
                  className="transition-colors hover:text-white cursor-pointer"
                >
                  2026 Lookbook Magazine
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'bulk' })}
                  className="transition-colors hover:text-white cursor-pointer"
                >
                  Bulk Institutional Orders
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'about' })}
                  className="transition-colors hover:text-white cursor-pointer"
                >
                  About &amp; Workshop
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'orders' })}
                  className="transition-colors hover:text-white cursor-pointer"
                >
                  Order Tracking
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenSizeGuide}
                  className="transition-colors hover:text-white cursor-pointer"
                >
                  SA Size Guide
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'contact' })}
                  className="transition-colors hover:text-white cursor-pointer"
                >
                  Contact &amp; WhatsApp
                </button>
              </li>
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-300">
              Contact Johannesburg CBD
            </h3>
            <ul className="mt-4 space-y-3 text-xs text-zinc-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E5C158]" />
                <span>President Street, JHB CBD · PAXI PEP, SA Courier &amp; Zim/Nam/Botswana (Client&apos;s Cost)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#E5C158]" />
                <a
                  href="tel:+27764731677"
                  className="tabular-nums transition-colors hover:text-white"
                >
                  {WHATSAPP_NUMBER_DISPLAY} / {ALT_PHONE_DISPLAY}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#E5C158]" />
                <a
                  href={`mailto:${COMPANY_EMAIL}`}
                  className="transition-colors hover:text-white"
                >
                  {COMPANY_EMAIL}
                </a>
              </li>
              <li className="pt-1 flex flex-wrap gap-3 text-xs text-zinc-300">
                <a
                  href={SOCIAL_FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-2 hover:text-[#E5C158]"
                >
                  Facebook
                </a>
                <a
                  href={SOCIAL_INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-2 hover:text-[#E5C158]"
                >
                  Instagram (@TICHALPROJECTS)
                </a>
                <a
                  href={SOCIAL_TIKTOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-2 hover:text-[#E5C158]"
                >
                  TikTok (@tich..al.projects)
                </a>
              </li>
              <li className="pt-1">
                <a
                  href={buildWhatsAppUrl(
                    'Hello Tich & Al Projects, I would like to enquire about uniforms or graduation regalia.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-zinc-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-white hover:bg-white hover:text-[#0A0A0A]"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-[#25D366]" />
                  <span>Speak on WhatsApp</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-zinc-800 pt-6 text-[11px] text-zinc-500 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} Tich &amp; Al Projects (Pty) Ltd · Reg. {COMPANY_REG} · Supplying South Africa, Zimbabwe, Namibia &amp; Botswana
          </p>
          <p>Crafting Excellence. Dressing Success.</p>
        </div>
      </div>
    </footer>
  );
}
