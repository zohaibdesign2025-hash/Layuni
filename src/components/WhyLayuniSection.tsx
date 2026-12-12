import { ArrowRight, Droplets, Sun, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { ASSETS } from '../data/layuniData';

interface WhyLayuniSectionProps {
  onDiscoverClick: () => void;
}

const FEATURE_CARDS = [
  {
    id: 'softer',
    icon: Droplets,
    title: 'Softer Lips in 30 Minutes',
    description:
      'Rich moisture-locking nourishment designed to restore suppleness and calm dry lips within half an hour.',
  },
  {
    id: 'climate',
    icon: Sun,
    title: 'Middle East Climate Defense',
    description:
      'Created in Bahrain to withstand outdoor sun, humidity, and continuous indoor air conditioning.',
  },
  {
    id: 'family',
    icon: ShieldCheck,
    title: 'Family-Safe Formula',
    description:
      'Dentist-crafted with clean, gentle ingredients so parents and little ones can share the same daily ritual.',
  },
];

export function WhyLayuniSection({ onDiscoverClick }: WhyLayuniSectionProps) {
  return (
    <section
      id="why-layuni"
      className="relative bg-white pt-14 md:pt-24 pb-14 md:pb-24 overflow-hidden border-b border-black/10"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-6 md:px-10">
        {/* Top Row: Editorial SEO Headline + Curved Arc SVG matching TrueKind */}
        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative z-10"
          >
            <h2 className="text-[clamp(1.9rem,3.7vw,3.4rem)] leading-[1.08] tracking-[-0.02em] font-semibold uppercase text-[#1A1A1A]">
              WHY LAYUNI?
              <br />
              MIDDLE EAST{' '}
              <span className="font-editorial-italic font-normal lowercase tracking-normal">
                lip care.
              </span>
            </h2>
            <p className="mt-4 md:mt-5 max-w-md text-[14px] md:text-[15px] leading-relaxed text-[#52514F]">
              Living in the Middle East means intense heat, high humidity, dry air and constant sun exposure — all of which can be tough on our lips. Layuni was thoughtfully developed to meet these unique needs, providing everyday nourishment, protection and long-lasting comfort for the whole family.
            </p>
            <div className="mt-6">
              <button
                type="button"
                onClick={onDiscoverClick}
                className="group inline-flex items-center gap-3 px-5 py-2.5 rounded-full border border-[#1A1A1A] text-[12px] font-semibold tracking-[0.12em] uppercase text-[#1A1A1A] hover:bg-[#E9AFBA] hover:border-[#E9AFBA] hover:text-[#1A1A1A] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Discover More</span>
                <ArrowRight
                  className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
            </div>
          </motion.div>

          {/* Decorative curved hairline arc matching TrueKind upper-right geometry */}
          <div className="hidden lg:block lg:col-span-6 relative h-44 pointer-events-none" aria-hidden="true">
            <svg
              viewBox="0 0 520 220"
              fill="none"
              className="w-full h-full overflow-visible"
            >
              <motion.path
                d="M10 10 C 190 -15, 360 45, 420 205"
                stroke="#E9AFBA"
                strokeOpacity="0.85"
                strokeWidth="1.5"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              />
            </svg>
          </div>
        </div>

        {/* Mobile Layout: Compact Portrait + Horizontal Snap Scroller */}
        <div className="mt-10 md:hidden">
          <div className="max-w-[320px] mx-auto">
            <div className="relative aspect-[5/4] rounded-[42%_58%_48%_52%/44%_40%_60%_56%] overflow-hidden bg-[#FAF0F2] ring-4 ring-[#E9AFBA]/35 shadow-sm">
              <motion.img
                src={ASSETS.whyLayuniProduct}
                alt="Layuni signature pink lip balm collection with collectible gold charms displayed on soft blush fabric"
                referrerPolicy="no-referrer"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
                className="w-full h-full object-cover object-center will-change-transform"
              />
            </div>
          </div>

          <div className="mt-8 flex overflow-x-auto no-scrollbar snap-x snap-mandatory gap-4 -mx-5 px-5 pb-2">
            {FEATURE_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <article
                  key={card.id}
                  className="w-[78vw] max-w-[300px] shrink-0 snap-center bg-white border border-[#E9AFBA]/50 rounded-2xl p-5 shadow-[0_10px_26px_rgba(233,175,186,0.12)]"
                >
                  <div className="w-9 h-9 rounded-full bg-[#FAF0F2] border border-[#E9AFBA]/60 flex items-center justify-center mb-3.5 text-[#9F4D60]">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <h3 className="text-[15px] font-semibold text-[#1A1A1A]">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-[#666563]">
                    {card.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>

        {/* Tablet & Desktop Floating Editorial Frame Composition */}
        <div className="hidden md:block relative mt-6 max-w-[1040px] mx-auto">
          <div className="grid grid-cols-12 gap-6 items-center">
            {/* Left floating feature cards */}
            <div className="col-span-4 space-y-5 -mr-10 relative z-10">
              <motion.div
                initial={{ opacity: 0, x: -18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -3 }}
                className="bg-white/95 backdrop-blur-sm border border-[#E9AFBA]/45 rounded-2xl p-6 shadow-[0_12px_32px_rgba(233,175,186,0.12)] translate-x-4"
              >
                <div className="w-9 h-9 rounded-full bg-[#FAF0F2] border border-[#E9AFBA]/60 flex items-center justify-center mb-4 text-[#9F4D60]">
                  <Droplets className="w-4 h-4" aria-hidden="true" />
                </div>
                <h3 className="text-[15px] font-semibold text-[#1A1A1A]">
                  {FEATURE_CARDS[0].title}
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-[#666563]">
                  {FEATURE_CARDS[0].description}
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -3 }}
                className="bg-white/95 backdrop-blur-sm border border-[#E9AFBA]/45 rounded-2xl p-6 shadow-[0_12px_32px_rgba(233,175,186,0.12)] -translate-x-4"
              >
                <div className="w-9 h-9 rounded-full bg-[#FAF0F2] border border-[#E9AFBA]/60 flex items-center justify-center mb-4 text-[#9F4D60]">
                  <Sun className="w-4 h-4" aria-hidden="true" />
                </div>
                <h3 className="text-[15px] font-semibold text-[#1A1A1A]">
                  {FEATURE_CARDS[1].title}
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-[#666563]">
                  {FEATURE_CARDS[1].description}
                </p>
              </motion.div>
            </div>

            {/* Central Organic Rounded Portrait */}
            <div className="col-span-5">
              <div className="relative aspect-[6/5] rounded-[42%_58%_48%_52%/44%_40%_60%_56%] overflow-hidden bg-[#FAF0F2] ring-4 ring-[#E9AFBA]/35 shadow-sm">
                <motion.img
                  src={ASSETS.whyLayuniProduct}
                  alt="Layuni signature pink lip balm collection with collectible gold charms displayed on soft blush fabric"
                  referrerPolicy="no-referrer"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
                  className="w-full h-full object-cover object-center will-change-transform"
                />
              </div>
            </div>

            {/* Right floating feature card */}
            <div className="col-span-3 -ml-8 relative z-10 self-end pb-8">
              <motion.div
                initial={{ opacity: 0, x: 18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -3 }}
                className="bg-white/95 backdrop-blur-sm border border-[#E9AFBA]/45 rounded-2xl p-6 shadow-[0_12px_32px_rgba(233,175,186,0.12)]"
              >
                <div className="w-9 h-9 rounded-full bg-[#FAF0F2] border border-[#E9AFBA]/60 flex items-center justify-center mb-4 text-[#9F4D60]">
                  <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                </div>
                <h3 className="text-[15px] font-semibold text-[#1A1A1A]">
                  {FEATURE_CARDS[2].title}
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-[#666563]">
                  {FEATURE_CARDS[2].description}
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
