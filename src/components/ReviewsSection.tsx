import { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { GOOGLE_REVIEWS, TESTIMONIALS } from '../data/layuniData';

function GoogleGLogo({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
    >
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

const AVATAR_TONES = [
  'bg-[#E9AFBA] text-[#1A1A1A]',
  'bg-[#E8F0FE] text-[#1A73E8]',
  'bg-[#E6F4EA] text-[#137333]',
];

export function ReviewsSection() {
  const [activeTestimonialIdx, setActiveTestimonialIdx] = useState(0);
  const [showAllGoogle, setShowAllGoogle] = useState(false);

  const visibleGoogle = showAllGoogle ? GOOGLE_REVIEWS : GOOGLE_REVIEWS.slice(0, 2);

  const handlePrev = () => {
    setActiveTestimonialIdx((prev) =>
      prev === 0 ? TESTIMONIALS.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveTestimonialIdx((prev) =>
      prev === TESTIMONIALS.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section id="reviews" className="bg-[#1C1C1C] text-white py-14 md:py-28 overflow-hidden">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-6 md:px-10">
        {/* Centered Header matching TrueKind "clean JOURNAL" dark section */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-xl mx-auto mb-10 md:mb-14"
        >
          <h2 className="text-[clamp(2rem,4vw,3.4rem)] leading-[1.02] tracking-[-0.02em] text-white">
            <span className="font-editorial-italic font-normal block text-[#E9AFBA]">
              what people
            </span>
            <span className="font-semibold uppercase tracking-[0.04em]">
              SAY
            </span>
          </h2>
          <p className="mt-3 md:mt-4 text-[13px] text-white/75 tracking-wide">
            4.9 / 5.0 average rating · Verified Google Reviews &amp; customer testimonials across Bahrain
          </p>
        </motion.div>

        {/* Asymmetric 2-column Grid matching TrueKind Featured Left + Stacked Cards Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* LEFT FEATURED CARD: Authentic Google Reviews Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 bg-white text-[#1A1A1A] rounded-2xl p-5 sm:p-7 md:p-9 flex flex-col justify-between"
          >
            <div>
              {/* Authentic Google Header */}
              <div className="flex flex-wrap items-center justify-between gap-4 pb-5 sm:pb-6 border-b border-black/10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#F8F9FA] border border-black/8 flex items-center justify-center shrink-0">
                    <GoogleGLogo className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[14px] sm:text-[15px] font-semibold text-[#1A1A1A]">
                        Google Reviews
                      </span>
                      <CheckCircle2
                        className="w-4 h-4 text-[#1A73E8] shrink-0"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="text-[11.5px] sm:text-[12px] text-[#666563]">
                      Layuni Lip Care · Manama, Bahrain
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 bg-[#F8F9FA] border border-black/6 rounded-xl px-3 sm:px-3.5 py-1.5 sm:py-2">
                  <span className="text-[20px] sm:text-[22px] font-bold tabular-nums leading-none text-[#1A1A1A]">
                    4.9
                  </span>
                  <div>
                    <div
                      className="flex items-center gap-0.5 text-[#FBBC04]"
                      aria-label="4.9 out of 5 stars on Google"
                    >
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                      ))}
                    </div>
                    <p className="text-[11px] text-[#666563] tabular-nums mt-0.5">
                      184 reviews
                    </p>
                  </div>
                </div>
              </div>

              {/* Individual Authentic Google Review Entries */}
              <div className="divide-y divide-black/8 mt-2">
                {visibleGoogle.map((review, index) => {
                  const initials = review.reviewer
                    .split(' ')
                    .map((p) => p[0])
                    .slice(0, 2)
                    .join('');
                  return (
                    <article key={review.id} className="py-4 sm:py-5">
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <span
                            className={`w-9 h-9 rounded-full text-[12px] font-semibold flex items-center justify-center shrink-0 ${
                              AVATAR_TONES[index % AVATAR_TONES.length]
                            }`}
                            aria-hidden="true"
                          >
                            {initials}
                          </span>
                          <div>
                            <p className="text-[14px] font-semibold text-[#1A1A1A] leading-tight">
                              {review.reviewer}
                            </p>
                            <div className="mt-1 flex items-center gap-1.5">
                              <div className="flex items-center gap-0.5 text-[#FBBC04]">
                                {Array.from({ length: review.rating }).map((_, idx) => (
                                  <Star
                                    key={idx}
                                    className="w-3 h-3 fill-current"
                                    aria-hidden="true"
                                  />
                                ))}
                              </div>
                              <span className="text-[11px] text-[#666563]">
                                · {review.timeAgo}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="inline-flex items-center gap-1.5 text-[11px] text-[#5F6368] shrink-0">
                          <GoogleGLogo className="w-3.5 h-3.5" />
                          <span className="hidden sm:inline">Posted on Google</span>
                        </div>
                      </div>

                      <p className="mt-3 text-[13.5px] sm:text-[14px] leading-relaxed text-[#3C4043]">
                        &ldquo;{review.text}&rdquo;
                      </p>
                    </article>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 border-t border-black/10 flex flex-wrap items-center justify-between gap-3">
              <span className="text-[12px] text-[#666563] tabular-nums">
                Showing {visibleGoogle.length} of {GOOGLE_REVIEWS.length} Google reviews
              </span>
              <button
                type="button"
                onClick={() => setShowAllGoogle((prev) => !prev)}
                className="text-[12px] font-semibold underline underline-offset-4 text-[#1A1A1A] hover:text-[#9F4D60] transition-colors cursor-pointer"
              >
                {showAllGoogle ? 'Show fewer' : 'Read all Google reviews'}
              </button>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Client "What People Say" Testimonials (Horizontal scroller on mobile) */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-5 sm:gap-6">
            {/* Mobile Horizontal Snap Scroller across all testimonials */}
            <div className="flex sm:hidden overflow-x-auto no-scrollbar snap-x snap-mandatory gap-4 -mx-5 px-5 pb-1">
              {TESTIMONIALS.map((item) => (
                <article
                  key={item.id}
                  className="w-[82vw] max-w-[330px] shrink-0 snap-center bg-[#FAF0F2] text-[#1A1A1A] rounded-2xl p-6 flex flex-col justify-between border border-[#E9AFBA]/50"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className="flex items-center gap-0.5 text-[#9F4D60]">
                        {Array.from({ length: item.rating }).map((_, sIdx) => (
                          <Star
                            key={sIdx}
                            className="w-3.5 h-3.5 fill-current"
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                      <span className="text-[10px] font-semibold tracking-[0.14em] uppercase text-[#9F4D60]">
                        Verified Buyer
                      </span>
                    </div>
                    <p className="font-editorial-italic text-[18px] leading-snug text-[#1A1A1A]">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>

                  <div className="mt-6 pt-3.5 border-t border-[#E9AFBA]/45 flex items-center justify-between text-[12px]">
                    <span className="font-semibold text-[#1A1A1A]">
                      — {item.author}
                    </span>
                    <span className="text-[#52514F]">{item.context}</span>
                  </div>
                </article>
              ))}
            </div>

            {/* Tablet & Desktop Interactive 2-Up Testimonial Switcher */}
            <div className="hidden sm:block flex-1">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTestimonialIdx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="grid grid-cols-2 gap-6 h-full"
                >
                  {TESTIMONIALS.slice(0, 2).map((item, idx) => {
                    const displayItem =
                      TESTIMONIALS[(activeTestimonialIdx + idx) % TESTIMONIALS.length];
                    return (
                      <article
                        key={`${displayItem.id}-${idx}`}
                        className="bg-[#FAF0F2] text-[#1A1A1A] rounded-2xl p-7 flex flex-col justify-between border border-[#E9AFBA]/50"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-5">
                            <div className="flex items-center gap-0.5 text-[#9F4D60]">
                              {Array.from({ length: displayItem.rating }).map((_, sIdx) => (
                                <Star
                                  key={sIdx}
                                  className="w-3.5 h-3.5 fill-current"
                                  aria-hidden="true"
                                />
                              ))}
                            </div>
                            <span className="text-[10px] font-semibold tracking-[0.14em] uppercase text-[#9F4D60]">
                              Verified Buyer
                            </span>
                          </div>
                          <p className="font-editorial-italic text-[20px] leading-snug text-[#1A1A1A]">
                            &ldquo;{displayItem.quote}&rdquo;
                          </p>
                        </div>

                        <div className="mt-8 pt-4 border-t border-[#E9AFBA]/45 flex items-center justify-between text-[12px]">
                          <span className="font-semibold text-[#1A1A1A]">
                            — {displayItem.author}
                          </span>
                          <span className="text-[#52514F]">{displayItem.context}</span>
                        </div>
                      </article>
                    );
                  })}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom Controls + Featured 3rd Quote Strip matching TrueKind SEE ALL CTA */}
            <div className="bg-white/6 border border-[#E9AFBA]/30 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-5">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#E9AFBA]">
                  Customer Testimonials
                </p>
                <p className="mt-1.5 text-[13.5px] sm:text-[14px] text-white/95">
                  &ldquo;{TESTIMONIALS[(activeTestimonialIdx + 2) % TESTIMONIALS.length].quote}&rdquo;{' '}
                  <span className="text-[#E9AFBA] font-medium">
                    — {TESTIMONIALS[(activeTestimonialIdx + 2) % TESTIMONIALS.length].author}
                  </span>
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <div className="hidden sm:flex items-center gap-3">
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
                </div>
                <a
                  href="#collection"
                  aria-label="Shop customer favorites"
                  className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.14em] uppercase text-white/90 hover:text-[#E9AFBA] whitespace-nowrap transition-colors"
                >
                  <span>Shop Favorites</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
