import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { FAQ_ITEMS } from '../data/layuniData';

export function FaqSection() {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  return (
    <section
      id="faq"
      className="bg-[#FAF0F2] py-14 md:py-28 border-b border-[#E9AFBA]/40"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Editorial Heading */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#9F4D60] mb-3 md:mb-4">
              Questions &amp; Care
            </p>
            <h2 className="text-[clamp(1.9rem,3.6vw,3.1rem)] leading-[1.06] tracking-[-0.02em] font-semibold uppercase text-[#1A1A1A]">
              FREQUENTLY
              <span className="block font-editorial-italic font-normal lowercase">
                asked questions
              </span>
            </h2>
            <p className="mt-4 md:mt-5 max-w-sm text-[14px] leading-relaxed text-[#52514F]">
              Everything you need to know about our Bahrain-made formula, family-safe ingredients, and 30-minute lip care ritual.
            </p>
          </motion.div>

          {/* Right Column: Clean Hairline Accordion */}
          <div className="lg:col-span-7 divide-y divide-[#E9AFBA]/50 border-t border-b border-[#E9AFBA]/50">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id} className="py-4 sm:py-5 md:py-6">
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? '' : item.id)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 sm:gap-6 text-left cursor-pointer group"
                  >
                    <span className="text-[15px] md:text-[17px] font-medium text-[#1A1A1A] group-hover:opacity-75 transition-opacity">
                      {item.question}
                    </span>
                    <span
                      className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                        isOpen
                          ? 'bg-[#E9AFBA] border-[#E9AFBA] text-[#1A1A1A]'
                          : 'border-[#E9AFBA] bg-white text-[#1A1A1A] group-hover:bg-[#E9AFBA]'
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="mt-3.5 pr-2 sm:pr-10 text-[14px] leading-relaxed text-[#52514F]">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
