import { motion } from 'motion/react';
import { ASSETS, PRODUCTS, Product } from '../data/layuniData';

interface WhyLayuniSectionOption2Props {
  onSelectBalm: (product: Product) => void;
}

export function WhyLayuniSectionOption2({
  onSelectBalm,
}: WhyLayuniSectionOption2Props) {
  const signatureBalm = PRODUCTS[0];

  return (
    <section
      id="why-layuni"
      className="bg-[#FAF7F5] border-b border-black/8 overflow-hidden"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 items-stretch min-h-[540px] lg:min-h-[600px]">
        {/* Left Panel: Clean Light Editorial Statement + Centered Layuni Product Thumbnail + Climate Copy */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="px-6 sm:px-10 md:px-14 py-10 md:py-14 flex flex-col items-center justify-between text-center gap-7"
        >
          {/* Top 4-Point Sparkle Icon + Mixed Editorial Headline */}
          <div className="max-w-md mx-auto">
            <div className="flex justify-center mb-4" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 1L14.6 9.4L23 12L14.6 14.6L12 23L9.4 14.6L1 12L9.4 9.4L12 1Z"
                  fill="#1A1A1A"
                />
              </svg>
            </div>

            <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.15] tracking-[-0.015em] font-medium text-[#1A1A1A]">
              Gentle lip care
              <br />
              for softer lips —{' '}
              <span className="font-editorial-italic font-normal">
                in 30 minutes!
              </span>
            </h2>
          </div>

          {/* Center Framed High-End Layuni Product Still Life */}
          <button
            type="button"
            onClick={() => onSelectBalm(signatureBalm)}
            aria-label="Inspect The Signature Balm"
            className="group relative w-40 sm:w-48 aspect-[4/5] rounded-2xl overflow-hidden shadow-[0_14px_34px_rgba(233,175,186,0.22)] cursor-pointer transition-transform duration-300 hover:-translate-y-1"
          >
            <img
              src={ASSETS.whyLayuniProductOption2}
              alt="Layuni signature blush-pink lip balm tube with daisy charm and gold clasp on soft pink fabric"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
            />
          </button>

          {/* Bottom Centered Middle East Climate Paragraph */}
          <p className="max-w-sm mx-auto text-[13px] sm:text-[13.5px] leading-relaxed text-[#52514F]">
            Living in the Middle East means intense heat, high humidity, dry air and constant sun exposure — all of which can be tough on our lips. Layuni was thoughtfully developed in Bahrain to provide everyday nourishment, protection and long-lasting comfort for the whole family.
          </p>
        </motion.div>

        {/* Right Panel: Full-Bleed Luminous Editorial Portrait */}
        <div className="relative min-h-[360px] sm:min-h-[440px] lg:min-h-[600px] overflow-hidden bg-[#EFECE7]">
          <motion.img
            src={ASSETS.editorialPortrait}
            alt="Mother gently applying Layuni lip balm to her daughter holding The Layuni Bear"
            referrerPolicy="no-referrer"
            animate={{ scale: [1.01, 1.05, 1.01] }}
            transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
            className="w-full h-full object-cover object-center will-change-transform"
          />
        </div>
      </div>
    </section>
  );
}
