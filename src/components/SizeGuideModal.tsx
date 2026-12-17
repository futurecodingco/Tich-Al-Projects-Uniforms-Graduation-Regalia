import { Ruler, X } from 'lucide-react';
import { useState } from 'react';

interface SizeGuideModalProps {
  open: boolean;
  onClose: () => void;
}

type ChartTab = 'learners' | 'adults' | 'graduation';

export function SizeGuideModal({ open, onClose }: SizeGuideModalProps) {
  const [tab, setTab] = useState<ChartTab>('learners');

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="South African Uniform Size Guide"
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto bg-white p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close size guide"
          className="absolute right-4 top-4 p-1.5 text-zinc-500 hover:text-[#0A0A0A] cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#0F2547]">
          <Ruler className="h-4 w-4" />
          <span>South African Sizing Standards</span>
        </div>
        <h2 className="mt-1.5 font-display text-2xl font-extrabold text-[#0A0A0A]">
          Uniform &amp; Graduation Size Guide
        </h2>

        <div className="mt-5 flex gap-2 border-b border-zinc-200 pb-3">
          {[
            { id: 'learners' as const, label: 'ECD & School Learners' },
            { id: 'adults' as const, label: 'Adults, Scrubs & Workwear' },
            { id: 'graduation' as const, label: 'Graduation Gowns' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider cursor-pointer ${
                tab === t.id
                  ? 'bg-[#0A0A0A] text-white'
                  : 'border border-zinc-200 text-zinc-600 hover:border-[#0A0A0A]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="mt-5 overflow-x-auto">
          {tab === 'learners' && (
            <table className="w-full text-left text-xs border border-zinc-200">
              <thead className="bg-zinc-50 border-b border-zinc-200 uppercase text-zinc-500">
                <tr>
                  <th className="px-4 py-3">Age / Size</th>
                  <th className="px-4 py-3">Chest (cm)</th>
                  <th className="px-4 py-3">Waist (cm)</th>
                  <th className="px-4 py-3">Height (cm)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 tabular-nums">
                {[
                  ['1-2Y', '52 – 54', '49 – 51', '86 – 94'],
                  ['2-3Y', '54 – 56', '51 – 53', '95 – 102'],
                  ['4-5Y', '58 – 60', '54 – 56', '104 – 112'],
                  ['6-7Y', '62 – 64', '57 – 59', '116 – 124'],
                  ['8-9Y', '67 – 70', '60 – 63', '128 – 136'],
                  ['10-11Y', '73 – 76', '64 – 67', '140 – 148'],
                  ['12-13Y', '79 – 83', '68 – 72', '152 – 160'],
                  ['14-15Y', '86 – 90', '73 – 77', '162 – 170'],
                ].map((r) => (
                  <tr key={r[0]}>
                    <td className="px-4 py-2.5 font-bold text-[#0A0A0A]">{r[0]}</td>
                    <td className="px-4 py-2.5">{r[1]}</td>
                    <td className="px-4 py-2.5">{r[2]}</td>
                    <td className="px-4 py-2.5">{r[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {tab === 'adults' && (
            <table className="w-full text-left text-xs border border-zinc-200">
              <thead className="bg-zinc-50 border-b border-zinc-200 uppercase text-zinc-500">
                <tr>
                  <th className="px-4 py-3">Size</th>
                  <th className="px-4 py-3">SA Chest / Suit</th>
                  <th className="px-4 py-3">Chest (cm)</th>
                  <th className="px-4 py-3">Waist (cm)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 tabular-nums">
                {[
                  ['XS', '30 – 32', '81 – 86', '66 – 71'],
                  ['S', '34 – 36', '88 – 93', '73 – 78'],
                  ['M', '38', '96 – 100', '81 – 85'],
                  ['L', '40 – 42', '102 – 108', '88 – 93'],
                  ['XL', '44', '110 – 115', '96 – 102'],
                  ['2XL', '46 – 48', '118 – 124', '105 – 112'],
                  ['3XL', '50', '126 – 132', '114 – 120'],
                  ['4XL', '52', '134 – 140', '122 – 128'],
                ].map((r) => (
                  <tr key={r[0]}>
                    <td className="px-4 py-2.5 font-bold text-[#0A0A0A]">{r[0]}</td>
                    <td className="px-4 py-2.5">{r[1]}</td>
                    <td className="px-4 py-2.5">{r[2]}</td>
                    <td className="px-4 py-2.5">{r[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {tab === 'graduation' && (
            <table className="w-full text-left text-xs border border-zinc-200">
              <thead className="bg-zinc-50 border-b border-zinc-200 uppercase text-zinc-500">
                <tr>
                  <th className="px-4 py-3">Gown Size</th>
                  <th className="px-4 py-3">Graduate Height</th>
                  <th className="px-4 py-3">Gown Length</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 tabular-nums">
                {[
                  ['XS', '150 – 158 cm', '112 cm (Mid-Calf)'],
                  ['S', '159 – 166 cm', '118 cm (Mid-Calf)'],
                  ['M', '167 – 175 cm', '124 cm (Mid-Calf)'],
                  ['L', '176 – 183 cm', '130 cm (Mid-Calf)'],
                  ['XL', '184 – 191 cm', '136 cm (Mid-Calf)'],
                  ['2XL', '192 cm+', '142 cm (Full Plus Fit)'],
                ].map((r) => (
                  <tr key={r[0]}>
                    <td className="px-4 py-2.5 font-bold text-[#0A0A0A]">{r[0]}</td>
                    <td className="px-4 py-2.5">{r[1]}</td>
                    <td className="px-4 py-2.5">{r[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
