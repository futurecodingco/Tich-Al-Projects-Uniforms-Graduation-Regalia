import { ChevronRight, Clock, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { useState } from 'react';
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

interface ContactPageProps {
  onNavigate: (next: PageRoute) => void;
}

export function ContactPage({ onNavigate }: ContactPageProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('Summer Wear & School Uniforms');
  const [message, setMessage] = useState('');

  const whatsappHref = buildWhatsAppUrl(
    `Hello Tich & Al Projects!\nName: ${name || 'Website Visitor'}\nPhone: ${
      phone || 'Not provided'
    }\nTopic: ${topic}\n\nMessage: ${message || 'I would like to speak with your team.'}`
  );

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
        <span className="font-semibold text-[#0A0A0A]">Contact &amp; WhatsApp Desk</span>
      </nav>

      <div className="mt-5 border-b border-zinc-200 pb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0F2547]">
          Direct Communication · Johannesburg CBD
        </p>
        <h1 className="mt-2 font-display text-3xl font-extrabold uppercase tracking-tight text-[#0A0A0A] sm:text-4xl">
          Speak With Tich &amp; Al Projects
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-zinc-600 sm:text-base">
          Message us directly on WhatsApp for fast quotes, graduation gown fittings, bulk order timelines, or custom school crest embroidery.
        </p>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left: Direct Contact Details */}
        <div className="space-y-6 lg:col-span-5">
          <div className="border border-zinc-200 bg-zinc-50 p-6 space-y-5">
            <div className="flex items-start gap-3">
              <MessageCircle className="mt-0.5 h-5 w-5 text-[#075E54] shrink-0" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                  WhatsApp Business Line
                </p>
                <a
                  href={buildWhatsAppUrl('Hello Tich & Al Projects!')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 block text-lg font-bold text-[#075E54] tabular-nums hover:underline"
                >
                  {WHATSAPP_NUMBER_DISPLAY}
                </a>
                <p className="mt-1 text-xs text-zinc-600">
                  Tap to open a live WhatsApp conversation with our desk.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 border-t border-zinc-200 pt-4">
              <Phone className="mt-0.5 h-5 w-5 text-[#0F2547] shrink-0" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                  Telephone Lines
                </p>
                <p className="mt-1 text-sm font-semibold text-[#0A0A0A] tabular-nums">
                  <a href="tel:+27764731677" className="hover:underline">
                    {WHATSAPP_NUMBER_DISPLAY}
                  </a>{' '}
                  /{' '}
                  <a href="tel:+27691463376" className="hover:underline">
                    {ALT_PHONE_DISPLAY}
                  </a>
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 border-t border-zinc-200 pt-4">
              <Mail className="mt-0.5 h-5 w-5 text-[#0F2547] shrink-0" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                  Email Address
                </p>
                <a
                  href={`mailto:${COMPANY_EMAIL}`}
                  className="mt-1 block text-sm font-semibold text-[#0A0A0A] hover:underline"
                >
                  {COMPANY_EMAIL}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3 border-t border-zinc-200 pt-4">
              <MapPin className="mt-0.5 h-5 w-5 text-[#0F2547] shrink-0" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                  Workshop &amp; Collection Address
                </p>
                <p className="mt-1 text-sm font-semibold text-[#0A0A0A]">
                  President Street, Johannesburg CBD, Gauteng
                </p>
                <p className="mt-0.5 text-xs text-zinc-600">
                  PAXI PEP Store Pickup (From R60) · SA Courier · Supply to Zimbabwe, Namibia &amp; Botswana (at client&apos;s cost) · Reg. {COMPANY_REG}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 border-t border-zinc-200 pt-4">
              <Clock className="mt-0.5 h-5 w-5 text-[#0F2547] shrink-0" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                  Trading Hours &amp; Social Media
                </p>
                <p className="mt-1 text-xs text-zinc-700">
                  Mon – Fri: 08:00 – 17:00 · Sat: 08:30 – 13:30
                </p>
                <div className="mt-2.5 flex flex-wrap gap-3 text-xs font-semibold text-[#0F2547]">
                  <a
                    href={SOCIAL_FACEBOOK_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-2 hover:text-[#0A0A0A]"
                  >
                    Facebook: Tich &amp; Al Graduation Regalia
                  </a>
                  <a
                    href={SOCIAL_INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-2 hover:text-[#0A0A0A]"
                  >
                    Instagram: @TICHALPROJECTS
                  </a>
                  <a
                    href={SOCIAL_TIKTOK_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-2 hover:text-[#0A0A0A]"
                  >
                    TikTok: @tich..al.projects
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Interactive WhatsApp Message Composer */}
        <div className="lg:col-span-7">
          <div className="border border-zinc-200 bg-white p-6 sm:p-8 space-y-5">
            <div className="flex items-center gap-3 border-b border-zinc-200 pb-4">
              <div className="flex h-10 w-10 items-center justify-center bg-[#075E54] text-white">
                <MessageCircle className="h-5 w-5 text-[#25D366]" />
              </div>
              <div>
                <h2 className="font-display text-xl font-bold text-[#0A0A0A]">
                  Start a WhatsApp Conversation Now
                </h2>
                <p className="text-xs text-zinc-500">
                  Write your message below and send straight to {WHATSAPP_NUMBER_DISPLAY}.
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-700">
                  Your Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Nomsa Dlamini"
                  className="mt-1.5 w-full border border-zinc-300 px-3.5 py-2.5 text-sm focus:border-[#075E54] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-700">
                  Your Phone Number
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+27 ..."
                  className="mt-1.5 w-full border border-zinc-300 px-3.5 py-2.5 text-sm focus:border-[#075E54] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-700">
                Inquiry Topic
              </label>
              <select
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="mt-1.5 w-full border border-zinc-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#075E54] focus:outline-none"
              >
                <option>Summer Wear &amp; School Uniforms</option>
                <option>Winter Wear Tracksuits (2PC R330 / 4PC R400)</option>
                <option>Pre-School Catalog (Mattresses R120/R150, Tables &amp; Chairs)</option>
                <option>Graduation Regalia (Degree / Junior ECD)</option>
                <option>Cross-Border Supply (Zimbabwe, Namibia &amp; Botswana)</option>
                <option>Corporate &amp; Medical Scrubs</option>
                <option>Hi-Vis Workwear &amp; Conti Suits</option>
                <option>Church &amp; Clergy Vestments</option>
                <option>PAXI Delivery / Workshop Fitting</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-700">
                Your Message
              </label>
              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us what garments, quantities, sizes, or graduation date you need..."
                className="mt-1.5 w-full border border-zinc-300 px-3.5 py-2.5 text-sm focus:border-[#075E54] focus:outline-none"
              />
            </div>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 bg-[#25D366] py-4 text-xs font-bold uppercase tracking-widest text-[#0A0A0A] transition-colors hover:bg-[#1ebe5d]"
            >
              <Send className="h-4 w-4" />
              <span>Open WhatsApp Chat ({WHATSAPP_NUMBER_DISPLAY})</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
