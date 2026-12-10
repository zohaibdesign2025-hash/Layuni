import { useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { ASSETS, Product, PRODUCTS } from '../data/layuniData';

interface BeforeAfterSectionProps {
  onShopBalm: (product: Product) => void;
}

export function BeforeAfterSection({ onShopBalm }: BeforeAfterSectionProps) {
  const [sliderPos, setSliderPos] = useState(54);
  const [dragging, setDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const signatureBalm = PRODUCTS[0];

  const updateFromClientX = (clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0) return;
    const rawPct = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.min(95, Math.max(5, Math.round(rawPct)));
    setSliderPos(clamped);
  };

  return (
    <section
      id="before-after"
      className="bg-white border-b border-black/8 overflow-hidden"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 items-stretch">
        {/* Left Column: Minimalist Quality Claim + Curved Line matching TrueKind */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="px-5 sm:px-6 md:px-14 lg:px-20 py-12 md:py-24 flex flex-col justify-between bg-white relative"
        >
          <div className="max-w-sm">
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#666563] mb-3 md:mb-4">
              Visible Results · 30 Minutes
            </p>
            <h2 className="text-[26px] sm:text-[28px] md:text-[34px] leading-[1.15] font-medium text-[#1A1A1A]">
              Before &amp; After
              <span className="block font-editorial-italic font-normal">
                Our Collection
              </span>
            </h2>
          </div>

          {/* Decorative minimalist curved hairline & clinical hydration readout */}
          <div className="my-8 md:my-12 relative">
            <svg
              viewBox="0 0 420 110"
              fill="none"
              aria-hidden="true"
              className="w-full max-w-[380px] h-auto"
            >
              <motion.path
                d="M0 95 C 140 85, 290 50, 415 5"
                stroke="#E9AFBA"
                strokeOpacity="0.9"
                strokeWidth="1.5"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
              />
            </svg>
            <div className="mt-4 grid grid-cols-2 gap-4 sm:gap-6 max-w-sm pt-5 border-t border-black/8">
              <div>
                <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#666563]">
                  Before
                </p>
                <p className="mt-1 text-[18px] sm:text-[22px] font-semibold tabular-nums text-[#1A1A1A]">
                  Dry &amp; Tight
                </p>
                <p className="text-[12px] text-[#666563]">Sun &amp; AC exposure</p>
              </div>
              <div>
                <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#666563]">
                  After 30 Minutes
                </p>
                <p className="mt-1 text-[18px] sm:text-[22px] font-semibold tabular-nums text-[#1A1A1A]">
                  +92% Softness
                </p>
                <p className="text-[12px] text-[#666563]">Barrier-locked comfort</p>
              </div>
            </div>
          </div>

          <p className="max-w-sm text-[14px] leading-relaxed text-[#52514F]">
            Only proven, gentle nourishment — delivering noticeably softer, smoother, and calmer lips in just 30 minutes without sticky residue.
          </p>
        </motion.div>

        {/* Right Column: Interactive Before / After 30 Minutes Comparison matching TrueKind Promo Card in Layuni Blush */}
        <div className="bg-[#E9AFBA]/35 px-5 sm:px-6 md:px-14 lg:px-16 py-12 md:py-24 flex flex-col justify-between">
          <div className="flex items-start justify-between gap-4 mb-8 md:mb-10">
            <div>
              <h3 className="text-[24px] sm:text-[28px] md:text-[34px] leading-[1.08] font-semibold uppercase text-[#1A1A1A]">
                SOFTER LIPS
                <span className="block font-editorial-italic font-normal lowercase">
                  in 30 minutes
                </span>
              </h3>
              <p className="mt-2 text-[13px] text-[#42413F] max-w-xs">
                Drag across the lips or tap Before / After to inspect the 30-minute lip hydration transformation.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onShopBalm(signatureBalm)}
              className="group flex flex-col items-center gap-1.5 shrink-0 cursor-pointer"
            >
              <span className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#1A1A1A] text-white flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </span>
              <span className="text-[10px] font-semibold tracking-[0.16em] uppercase text-[#1A1A1A] whitespace-nowrap">
                Shop Now
              </span>
            </button>
          </div>

          {/* Interactive Before / After Real Lip Photography Comparison */}
          <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm border border-[#E9AFBA]/50">
            <div
              ref={containerRef}
              onPointerDown={(e) => {
                setDragging(true);
                e.currentTarget.setPointerCapture(e.pointerId);
                updateFromClientX(e.clientX);
              }}
              onPointerMove={(e) => {
                if (!dragging) return;
                updateFromClientX(e.clientX);
              }}
              onPointerUp={() => setDragging(false)}
              onPointerCancel={() => setDragging(false)}
              className="relative aspect-[16/10] sm:aspect-[16/9] w-full rounded-xl overflow-hidden select-none touch-pan-y cursor-ew-resize bg-[#FAF0F2]"
            >
              {/* AFTER LAYER (Full width underneath) */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <img
                  src={ASSETS.lipsAfter}
                  alt="Smooth, nourished, hydrated lips 30 minutes after applying Layuni Signature Balm"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center scale-[1.38]"
                />
                <span className="absolute bottom-2.5 right-2.5 sm:bottom-3 sm:right-3 px-2.5 sm:px-3 py-1 rounded-full bg-[#E9AFBA] text-[10px] sm:text-[11px] font-semibold tracking-wider uppercase text-[#1A1A1A] shadow-xs">
                  After 30m
                </span>
              </div>

              {/* BEFORE LAYER (Clipped by sliderPos) */}
              <div
                className="absolute inset-0 overflow-hidden pointer-events-none"
                style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
              >
                <img
                  src={ASSETS.lipsBefore}
                  alt="Dry, chapped lips before applying Layuni Signature Balm"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
                <span className="absolute bottom-2.5 left-2.5 sm:bottom-3 sm:left-3 px-2.5 sm:px-3 py-1 rounded-full bg-[#1A1A1A]/85 text-[10px] sm:text-[11px] font-semibold tracking-wider uppercase text-white">
                  Before
                </span>
              </div>

              {/* Vertical Divider Handle */}
              <div
                className="absolute top-0 bottom-0 w-0.5 bg-white shadow-[0_0_8px_rgba(0,0,0,0.25)] pointer-events-none"
                style={{ left: `${sliderPos}%` }}
                aria-hidden="true"
              >
                <div className="w-7 h-7 rounded-full bg-white text-[#1A1A1A] shadow-md flex items-center justify-center absolute top-1/2 -translate-y-1/2 -translate-x-1/2 text-[11px] font-bold">
                  ↔
                </div>
              </div>
            </div>

            {/* Accessible Slider + Quick State Toggle */}
            <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSliderPos(85)}
                  className={`px-3 py-1.5 rounded-full text-[11px] font-semibold uppercase tracking-wider cursor-pointer transition-colors ${
                    sliderPos > 60
                      ? 'bg-[#1A1A1A] text-white'
                      : 'bg-[#FAF0F2] text-[#52514F] hover:text-[#1A1A1A]'
                  }`}
                >
                  View Before
                </button>
                <button
                  type="button"
                  onClick={() => setSliderPos(15)}
                  className={`px-3 py-1.5 rounded-full text-[11px] font-semibold uppercase tracking-wider cursor-pointer transition-colors ${
                    sliderPos < 40
                      ? 'bg-[#E9AFBA] text-[#1A1A1A]'
                      : 'bg-[#FAF0F2] text-[#52514F] hover:text-[#1A1A1A]'
                  }`}
                >
                  View After 30m
                </button>
              </div>
              <label className="flex items-center gap-3 text-[12px] text-[#666563] flex-1 sm:max-w-[240px]">
                <span className="sr-only">Compare before and after 30 minutes</span>
                <input
                  type="range"
                  min={5}
                  max={95}
                  value={sliderPos}
                  onChange={(e) => setSliderPos(Number(e.target.value))}
                  className="w-full accent-[#9F4D60] cursor-pointer"
                />
              </label>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
