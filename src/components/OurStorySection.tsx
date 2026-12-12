import { useState } from 'react';
import { ArrowUpRight, HeartHandshake, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ASSETS } from '../data/layuniData';

export function OurStorySection() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section
      id="our-story"
      className="bg-white py-14 md:py-28 border-b border-black/8 overflow-hidden"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-6 md:px-10">
        {/* Clean unboxed kicker + Monumental TrueKind stacked headline */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-[1160px] mx-auto"
        >
          <div className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#666563] mb-3 md:mb-4">
            <span>Our Story</span>
            <span aria-hidden="true">·</span>
            <span>Made in Bahrain</span>
          </div>

          <h2 className="text-[clamp(2rem,5.6vw,4.9rem)] leading-[1.02] tracking-[-0.025em] font-semibold uppercase text-[#1A1A1A]">
            CREATED BY A DENTIST.
            <br />
            <span className="inline-flex items-center gap-3 sm:gap-5 align-middle">
              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                className="group inline-flex items-center gap-3 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1A1A] rounded-full pr-1 sm:pr-2"
                aria-expanded={expanded}
              >
                <span className="w-9 h-9 sm:w-10 sm:h-10 md:w-11 md:h-11 rounded-full bg-[#1A1A1A] group-hover:bg-[#E9AFBA] text-white group-hover:text-[#1A1A1A] flex items-center justify-center shrink-0 transition-all duration-200 group-hover:scale-105">
                  {expanded ? (
                    <ChevronDown className="w-4 h-4 rotate-180 transition-transform" aria-hidden="true" />
                  ) : (
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  )}
                </span>
                <span className="text-[11px] font-semibold tracking-[0.16em] uppercase underline underline-offset-4 text-[#1A1A1A] hidden sm:inline">
                  Read Our Story
                </span>
              </button>
              <span className="font-editorial-italic font-normal">INSPIRED</span>
            </span>{' '}
            <span className="block sm:inline">BY A MOTHER.</span>
          </h2>
        </motion.div>

        {/* Lower Split: Animated Layuni Lip Balm Tube Left + Narrative & Founder Quote Right */}
        <div className="max-w-[1160px] mx-auto mt-10 md:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left: Smoothly animated Layuni Signature Lip Balm Tube */}
          <div className="lg:col-span-6 flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-[300px] sm:max-w-[380px] lg:max-w-[420px] aspect-square rounded-[24px] md:rounded-[28px] overflow-hidden bg-[#F3F1ED] border border-[#E9AFBA]/45 shadow-[0_24px_48px_rgba(233,175,186,0.2)]"
            >
              <motion.img
                src={ASSETS.productBalm}
                alt="Layuni Signature Lip Balm matte blush tube beside its matching Layuni box"
                referrerPolicy="no-referrer"
                animate={{
                  y: [0, -10, 0],
                  rotate: [-0.8, 0.8, -0.8],
                  scale: [1.02, 1.06, 1.02],
                }}
                transition={{
                  duration: 6.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="w-full h-full object-cover will-change-transform"
              />
            </motion.div>
          </div>

          {/* Right: 2-Row Editorial Values & Founder Quote matching TrueKind */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-8 md:space-y-10"
          >
            <div className="flex items-start gap-5">
              <div className="w-10 h-10 rounded-full border border-[#E9AFBA] bg-[#FAF0F2] flex items-center justify-center shrink-0 text-[#9F4D60]">
                <HeartHandshake className="w-4 h-4" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-[14px] font-semibold tracking-wide text-[#1A1A1A]">
                  Born in Bahrain, Made for Every Smile
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#52514F]">
                  Layuni was born from a mother&apos;s care and a dentist&apos;s expertise — a simple idea to make lip care safe, effective and enjoyable for the whole family. Proudly made in Bahrain, for our region&apos;s unique climate, and for every generation of smile.
                </p>
              </div>
            </div>

            <div className="pt-8 border-t border-black/8 flex items-start gap-4 sm:gap-5">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full border-2 border-[#E9AFBA] bg-[#FAF0F2] overflow-hidden shrink-0 shadow-xs">
                <img
                  src={ASSETS.founderDoctor}
                  alt="Dr. Dalia Saker, Layuni Founder and Dentist"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div>
                <blockquote className="font-editorial-italic text-[18px] md:text-[20px] leading-relaxed text-[#1A1A1A]">
                  &ldquo;The culture is pushing kids toward aspirational skincare before they&apos;ve built the habits that matter most. We saw an opportunity to make self care feel engaging, age appropriate, and empowering first.&rdquo;
                </blockquote>
                <p className="mt-4 text-[13px] font-semibold text-[#1A1A1A]">
                  Dr. Dalia Saker
                </p>
                <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#666563]">
                  Layuni Founder &amp; CEO
                </p>
              </div>
            </div>

            <AnimatePresence>
              {expanded && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <div className="pt-6 border-t border-black/8 text-[14px] leading-relaxed text-[#52514F]">
                    <p>
                      As both a practicing dentist and a mother in Bahrain, Dr. Dalia noticed how hard it was to find lip care that kids genuinely enjoyed using without exposing them to harsh fragrances, heavy waxes, or adult active trends. Each Layuni tube pairs gentle, climate-tested hydration with playful charms and giftable keepsakes that turn everyday protection into a lasting habit.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
