import { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { GOOGLE_REVIEWS, TESTIMONIALS } from '../data/layuniData';

function GoogleGLogo({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"
      />
    </svg>
  );
}

interface UnifiedReview {
  id: string;
  author: string;
  context: string;
  quote: string;
  rating: number;
  source: 'google' | 'verified';
}

const ALL_REVIEWS: UnifiedReview[] = [
  ...TESTIMONIALS.map((item) => ({
    id: item.id,
    author: item.author,
    context: item.context,
    quote: item.quote,
    rating: item.rating,
    source: 'verified' as const,
  })),
  ...GOOGLE_REVIEWS.map((item) => ({
    id: item.id,
    author: item.reviewer,
    context: item.timeAgo,
    quote: item.text,
    rating: item.rating,
    source: 'google' as const,
  })),
];

function TestimonialCard({ item }: { item: UnifiedReview }) {
  return (
    <article className="bg-[#FAF0F2] text-[#1A1A1A] rounded-2xl p-6 sm:p-7 flex flex-col justify-between border border-[#E9AFBA]/50 h-full min-h-[235px]">
      <div>
        <div className="flex items-center justify-between gap-2 mb-4 sm:mb-5">
          <div
            className={`flex items-center gap-0.5 ${
              item.source === 'google' ? 'text-[#FBBC04]' : 'text-[#9F4D60]'
            }`}
            aria-label={`${item.rating} out of 5 stars`}
          >
            {Array.from({ length: item.rating }).map((_, sIdx) => (
              <Star
                key={sIdx}
                className="w-3.5 h-3.5 fill-current"
                aria-hidden="true"
              />
            ))}
          </div>

          {item.source === 'google' ? (
            <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.12em] uppercase text-[#5F6368]">
              <GoogleGLogo className="w-3.5 h-3.5" />
              <span>Google Review</span>
            </span>
          ) : (
            <span className="text-[10px] font-semibold tracking-[0.14em] uppercase text-[#9F4D60]">
              Verified Buyer
            </span>
          )}
        </div>

        <p className="font-editorial-italic text-[18px] sm:text-[19px] leading-snug text-[#1A1A1A]">
          &ldquo;{item.quote}&rdquo;
        </p>
      </div>

      <div className="mt-6 pt-4 border-t border-[#E9AFBA]/45 flex items-center justify-between gap-2 text-[12px]">
        <span className="font-semibold text-[#1A1A1A] whitespace-nowrap">
          — {item.author}
        </span>
        <span className="text-[#52514F] truncate">{item.context}</span>
      </div>
    </article>
  );
}

export function ReviewsSection() {
  const [activeIdx, setActiveIdx] = useState(0);

  const handlePrev = () => {
    setActiveIdx((prev) => (prev === 0 ? ALL_REVIEWS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIdx((prev) => (prev === ALL_REVIEWS.length - 1 ? 0 : prev + 1));
  };

  const visibleRow = [0, 1, 2].map(
    (offset) => ALL_REVIEWS[(activeIdx + offset) % ALL_REVIEWS.length]
  );

  return (
    <section id="reviews" className="bg-[#1C1C1C] text-white py-14 md:py-24 overflow-hidden">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-6 md:px-10">
        {/* Top Header + Top-Right Google Reviews Badge */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 md:mb-12"
        >
          <div>
            <h2 className="text-[clamp(2rem,4vw,3.4rem)] leading-[1.02] tracking-[-0.02em] text-white">
              <span className="font-editorial-italic font-normal block text-[#E9AFBA]">
                what people
              </span>
              <span className="font-semibold uppercase tracking-[0.04em]">
                SAY
              </span>
            </h2>
            <p className="mt-3 text-[13px] text-white/75 tracking-wide max-w-md">
              Verified stories from mothers and families across Bahrain &amp; the GCC.
            </p>
          </div>

          {/* Google Reviews Badge in Top-Right Corner */}
          <div className="self-start sm:self-end bg-white text-[#1A1A1A] rounded-2xl px-4 sm:px-5 py-3 shadow-xl border border-white/20 flex items-center gap-3.5 shrink-0">
            <div className="w-10 h-10 rounded-full bg-[#F8F9FA] border border-black/8 flex items-center justify-center shrink-0">
              <GoogleGLogo className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-[12.5px] font-semibold tracking-wide text-[#1A1A1A]">
                  Google Reviews
                </span>
                <CheckCircle2
                  className="w-3.5 h-3.5 text-[#1A73E8] shrink-0"
                  aria-hidden="true"
                />
              </div>
              <div className="mt-0.5 flex items-center gap-2">
                <span className="text-[16px] font-bold tabular-nums leading-none text-[#1A1A1A]">
                  4.9
                </span>
                <div
                  className="flex items-center gap-0.5 text-[#FBBC04]"
                  aria-label="4.9 out of 5 stars on Google"
                >
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <span className="text-[11px] text-[#666563] tabular-nums whitespace-nowrap">
                  (184)
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Mobile: Single Horizontal Snap Row Scrolling One-by-One */}
        <div className="flex md:hidden overflow-x-auto no-scrollbar snap-x snap-mandatory gap-4 -mx-5 px-5 pb-2">
          {ALL_REVIEWS.map((item) => (
            <div
              key={item.id}
              className="w-[84vw] max-w-[340px] shrink-0 snap-center"
            >
              <TestimonialCard item={item} />
            </div>
          ))}
        </div>

        {/* Tablet & Desktop: Single Row Stepping One by One */}
        <div className="hidden md:block">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIdx}
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -18 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-3 gap-6 items-stretch"
            >
              {visibleRow.map((item) => (
                <TestimonialCard key={item.id} item={item} />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Single-Row Navigation Controls + Progress Dots */}
        <div className="mt-7 md:mt-9 flex flex-wrap items-center justify-between gap-4">
          <div className="hidden md:flex items-center gap-2.5">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="w-10 h-10 rounded-full border border-white/25 text-white flex items-center justify-center hover:bg-[#E9AFBA] hover:border-[#E9AFBA] hover:text-[#1A1A1A] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="w-10 h-10 rounded-full bg-[#E9AFBA] text-[#1A1A1A] flex items-center justify-center hover:bg-white transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <span className="ml-2 text-[12px] text-white/60 tabular-nums">
              {activeIdx + 1} / {ALL_REVIEWS.length}
            </span>
          </div>

          <div
            className="hidden md:flex items-center gap-2"
            role="tablist"
            aria-label="Choose testimonial"
          >
            {ALL_REVIEWS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIdx}
                aria-label={`Show testimonial ${idx + 1} by ${item.author}`}
                onClick={() => setActiveIdx(idx)}
                className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                  idx === activeIdx
                    ? 'w-6 bg-[#E9AFBA]'
                    : 'w-2 bg-white/30 hover:bg-white/60'
                }`}
              />
            ))}
          </div>

          <a
            href="#collection"
            aria-label="Shop customer favorites"
            className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.14em] uppercase text-white/90 hover:text-[#E9AFBA] whitespace-nowrap transition-colors ml-auto md:ml-0"
          >
            <span>Shop Favorites</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
