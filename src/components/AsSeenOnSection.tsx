import { motion } from 'motion/react';

function GoldLaurelWreath({ className = 'w-[94px] h-[66px]' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 84"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      {/* Left Laurel Branch */}
      <g fill="#C69755">
        <path d="M36 74 C20 66, 12 49, 14 28 C16 18, 22 10, 30 5 C24 14, 21 24, 21 36 C21 52, 27 65, 39 73 Z" opacity="0.25" />
        <ellipse cx="28" cy="70" rx="6.5" ry="2.8" transform="rotate(-24 28 70)" />
        <ellipse cx="21" cy="61" rx="6.5" ry="2.8" transform="rotate(-38 21 61)" />
        <ellipse cx="16" cy="50" rx="6.5" ry="2.8" transform="rotate(-54 16 50)" />
        <ellipse cx="14" cy="39" rx="6.5" ry="2.8" transform="rotate(-70 14 39)" />
        <ellipse cx="16" cy="28" rx="6.2" ry="2.7" transform="rotate(-84 16 28)" />
        <ellipse cx="20" cy="18" rx="5.8" ry="2.5" transform="rotate(-105 20 18)" />
        <ellipse cx="27" cy="10" rx="5.2" ry="2.3" transform="rotate(-122 27 10)" />
        <ellipse cx="25" cy="56" rx="5.5" ry="2.4" transform="rotate(-18 25 56)" />
        <ellipse cx="21" cy="45" rx="5.5" ry="2.4" transform="rotate(-34 21 45)" />
        <ellipse cx="20" cy="34" rx="5.5" ry="2.4" transform="rotate(-52 20 34)" />
        <ellipse cx="23" cy="23" rx="5.2" ry="2.2" transform="rotate(-72 23 23)" />
      </g>

      {/* Right Laurel Branch */}
      <g fill="#C69755">
        <path d="M84 74 C100 66, 108 49, 106 28 C104 18, 98 10, 90 5 C96 14, 99 24, 99 36 C99 52, 93 65, 81 73 Z" opacity="0.25" />
        <ellipse cx="92" cy="70" rx="6.5" ry="2.8" transform="rotate(24 92 70)" />
        <ellipse cx="99" cy="61" rx="6.5" ry="2.8" transform="rotate(38 99 61)" />
        <ellipse cx="104" cy="50" rx="6.5" ry="2.8" transform="rotate(54 104 50)" />
        <ellipse cx="106" cy="39" rx="6.5" ry="2.8" transform="rotate(70 106 39)" />
        <ellipse cx="104" cy="28" rx="6.2" ry="2.7" transform="rotate(84 104 28)" />
        <ellipse cx="100" cy="18" rx="5.8" ry="2.5" transform="rotate(105 100 18)" />
        <ellipse cx="93" cy="10" rx="5.2" ry="2.3" transform="rotate(122 93 10)" />
        <ellipse cx="95" cy="56" rx="5.5" ry="2.4" transform="rotate(18 95 56)" />
        <ellipse cx="99" cy="45" rx="5.5" ry="2.4" transform="rotate(34 99 45)" />
        <ellipse cx="100" cy="34" rx="5.5" ry="2.4" transform="rotate(52 100 34)" />
        <ellipse cx="97" cy="23" rx="5.2" ry="2.2" transform="rotate(72 97 23)" />
      </g>

      {/* Center WOTY WINNER Text */}
      <text
        x="60"
        y="40"
        textAnchor="middle"
        fill="#B6833E"
        fontSize="14.5"
        fontWeight="700"
        letterSpacing="1.2"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        WOTY
      </text>
      <text
        x="60"
        y="55"
        textAnchor="middle"
        fill="#B6833E"
        fontSize="10.5"
        fontWeight="600"
        letterSpacing="1.1"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        WINNER
      </text>
    </svg>
  );
}

export function AsSeenOnSection() {
  return (
    <section
      id="as-seen-in"
      aria-label="As Seen In and Awards"
      className="bg-[#FAF0F2] border-b border-[#E9AFBA]/45"
    >
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-[1220px] mx-auto px-5 sm:px-6 md:px-10 py-6 md:py-8"
      >
        {/* Mobile Layout: All press & award logos fully visible without horizontal scrolling */}
        <div className="md:hidden space-y-5">
          <div className="flex items-center justify-center gap-3">
            <span className="h-px flex-1 bg-[#E9AFBA]/60" aria-hidden="true" />
            <p className="font-editorial-italic text-[18px] text-[#9F4D60] whitespace-nowrap">
              As Seen In
            </p>
            <span className="h-px flex-1 bg-[#E9AFBA]/60" aria-hidden="true" />
          </div>

          <div className="grid grid-cols-2 gap-4 items-center">
            {/* 1. FACT BAHRAIN */}
            <div className="flex flex-col items-center text-center">
              <span
                className="text-[26px] leading-[0.88] font-normal tracking-[-0.03em] text-[#2A2928] uppercase inline-block origin-center scale-x-[0.76]"
                style={{ fontFamily: 'var(--font-serif-editorial)' }}
              >
                FACT
              </span>
              <span className="mt-1.5 text-[9px] font-semibold tracking-[0.24em] uppercase text-[#2A2928]">
                BAHRAIN
              </span>
            </div>

            {/* 2. OHLALA! WELLNESS AWARDS */}
            <div className="flex flex-col items-center text-center">
              <span
                className="text-[26px] leading-[0.88] font-normal tracking-[-0.02em] text-[#2A2928] uppercase inline-block origin-center scale-x-[0.72]"
                style={{ fontFamily: 'var(--font-serif-editorial)' }}
              >
                OHLALA!
              </span>
              <span className="mt-1.5 text-[9px] font-semibold tracking-[0.16em] uppercase text-[#2A2928]">
                WELLNESS AWARDS
              </span>
            </div>
          </div>

          {/* 3. WOTY WINNER Laurel + Title */}
          <div className="pt-4 border-t border-[#E9AFBA]/45 flex items-center justify-center gap-3">
            <GoldLaurelWreath className="w-[78px] h-[55px]" />
            <div className="leading-snug">
              <p className="text-[12px] font-semibold text-[#C36A7D]">
                Winner
              </p>
              <p className="text-[12px] font-medium text-[#2A2928]">
                Women of the Year
              </p>
              <p className="text-[12px] font-medium text-[#2A2928]">
                (WOTY) Award
              </p>
            </div>
          </div>
        </div>

        {/* Tablet & Desktop Layout: Single-Row Editorial Strip */}
        <div className="hidden md:flex md:items-center md:justify-between gap-8">
          <p className="font-editorial-italic text-[22px] text-[#9F4D60] whitespace-nowrap shrink-0">
            As Seen In
          </p>

          <span className="h-10 w-px bg-black/15 shrink-0" aria-hidden="true" />

          {/* 1. FACT BAHRAIN */}
          <div className="flex flex-col items-center shrink-0">
            <span
              className="text-[36px] leading-[0.88] font-normal tracking-[-0.03em] text-[#2A2928] uppercase inline-block origin-center scale-x-[0.76]"
              style={{ fontFamily: 'var(--font-serif-editorial)' }}
            >
              FACT
            </span>
            <span className="mt-1.5 text-[10px] font-semibold tracking-[0.26em] uppercase text-[#2A2928]">
              BAHRAIN
            </span>
          </div>

          {/* 2. OHLALA! WELLNESS AWARDS */}
          <div className="flex flex-col items-center shrink-0">
            <span
              className="text-[36px] leading-[0.88] font-normal tracking-[-0.02em] text-[#2A2928] uppercase inline-block origin-center scale-x-[0.72]"
              style={{ fontFamily: 'var(--font-serif-editorial)' }}
            >
              OHLALA!
            </span>
            <span className="mt-1.5 text-[10px] font-semibold tracking-[0.18em] uppercase text-[#2A2928]">
              WELLNESS AWARDS
            </span>
          </div>

          <span className="h-10 w-px bg-black/15 shrink-0" aria-hidden="true" />

          {/* 3. WOTY WINNER Laurel + Title */}
          <div className="flex items-center gap-3.5 shrink-0">
            <GoldLaurelWreath />
            <div className="leading-snug">
              <p className="text-[13px] font-semibold text-[#C36A7D]">
                Winner
              </p>
              <p className="text-[13px] font-medium text-[#2A2928] whitespace-nowrap">
                Women of the Year
              </p>
              <p className="text-[13px] font-medium text-[#2A2928] whitespace-nowrap">
                (WOTY) Award
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
