import { MessageCircle, Phone, Send, X } from 'lucide-react';
import { useState } from 'react';
import { buildWhatsAppUrl, WHATSAPP_NUMBER_DISPLAY } from '../utils/format';

interface WhatsAppWidgetProps {
  externalOpen?: boolean;
  onToggleExternal?: (open: boolean) => void;
  prefillTopic?: string;
}

const QUICK_TOPICS = [
  'Graduation Regalia (Buy / Hire)',
  'School & ECD Uniform Bulk Quote',
  'Corporate / Medical Scrubs',
  'Hi-Vis Workwear & Conti Suits',
  'Church & Clergy Uniforms',
];

export function WhatsAppWidget({
  externalOpen,
  onToggleExternal,
  prefillTopic,
}: WhatsAppWidgetProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState(prefillTopic || QUICK_TOPICS[0]);
  const [message, setMessage] = useState('');

  const isOpen = externalOpen !== undefined ? externalOpen : internalOpen;
  const setOpen = (val: boolean) => {
    if (onToggleExternal) onToggleExternal(val);
    setInternalOpen(val);
  };

  const whatsappUrl = buildWhatsAppUrl(
    message.trim()
      ? `Hello Tich & Al Projects! (${selectedTopic})\n\n${message.trim()}`
      : `Hello Tich & Al Projects! I would like to speak with your team regarding: ${selectedTopic}.`
  );

  return (
    <div className="fixed bottom-20 right-3.5 z-50 lg:bottom-5 lg:right-5">
      {isOpen && (
        <div className="mb-3 w-[calc(100vw-28px)] max-w-[360px] border border-zinc-200 bg-white shadow-2xl">
          {/* Header */}
          <div className="flex items-center justify-between bg-[#075E54] px-4 py-3.5 text-white">
            <div className="flex items-center gap-2.5">
              <img
                src="/assets/aistudio/WhatsApp_Image_2026-12-14_at_12.55.51_PM_70458c74.jpeg"
                alt="Tich & Al Projects"
                referrerPolicy="no-referrer"
                className="h-9 w-9 rounded-full bg-white object-contain p-0.5"
              />
              <div>
                <p className="text-xs font-bold tracking-wide">Tich &amp; Al Projects</p>
                <p className="text-[11px] text-emerald-100 tabular-nums">
                  WhatsApp · {WHATSAPP_NUMBER_DISPLAY}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close WhatsApp chat"
              className="p-1 text-white/80 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Body */}
          <div className="p-4 space-y-3 bg-[#F6F6F7]">
            <div className="bg-white p-3 text-xs leading-relaxed text-zinc-700 border border-zinc-200">
              Hello! Speak directly with our Johannesburg CBD team on WhatsApp for pricing, sizing, or custom embroidery.
            </div>

            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                Select Topic
              </label>
              <select
                value={selectedTopic}
                onChange={(e) => setSelectedTopic(e.target.value)}
                className="mt-1 w-full border border-zinc-300 bg-white px-2.5 py-2 text-xs text-[#0A0A0A] focus:border-[#075E54] focus:outline-none"
              >
                {QUICK_TOPICS.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                Your Message
              </label>
              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type your question, quantities, sizes, or school name..."
                className="mt-1 w-full border border-zinc-300 bg-white px-3 py-2 text-xs text-[#0A0A0A] placeholder:text-zinc-400 focus:border-[#075E54] focus:outline-none"
              />
            </div>

            <div className="flex gap-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-1 items-center justify-center gap-2 bg-[#25D366] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#0A0A0A] transition-colors hover:bg-[#1ebe5d]"
              >
                <Send className="h-3.5 w-3.5" />
                <span>Speak on WhatsApp</span>
              </a>
              <a
                href="tel:+27764731677"
                title="Call +27 76 473 1677"
                className="flex items-center justify-center border border-zinc-300 bg-white px-3 py-2.5 text-zinc-800 hover:border-[#0A0A0A]"
              >
                <Phone className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Launcher Button (Desktop/Tablet floating pill; mobile uses MobileBottomNav WhatsApp action) */}
      <button
        type="button"
        onClick={() => setOpen(!isOpen)}
        aria-label="Speak with us on WhatsApp"
        className="hidden lg:inline-flex items-center gap-2.5 bg-[#075E54] px-4 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-xl transition-transform hover:scale-[1.02] hover:bg-[#064e46] cursor-pointer"
      >
        <MessageCircle className="h-4.5 w-4.5 text-[#25D366]" />
        <span className="whitespace-nowrap">Chat on WhatsApp</span>
      </button>
    </div>
  );
}
