import { useState, useEffect, useRef } from 'react';
import { Search, X, ArrowUpRight, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PRODUCTS, FAQ_ITEMS, Product } from '../data/layuniData';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
}

export function SearchModal({
  open,
  onClose,
  onSelectProduct,
}: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    const timer = window.setTimeout(() => inputRef.current?.focus(), 60);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const normalized = query.trim().toLowerCase();

  const matchedProducts = normalized
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(normalized) ||
          p.category.toLowerCase().includes(normalized) ||
          p.tagline.toLowerCase().includes(normalized) ||
          p.description.toLowerCase().includes(normalized)
      )
    : PRODUCTS;

  const matchedFaqs = normalized
    ? FAQ_ITEMS.filter(
        (f) =>
          f.question.toLowerCase().includes(normalized) ||
          f.answer.toLowerCase().includes(normalized)
      )
    : [];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-start justify-center p-4 sm:pt-20 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Search Layuni store"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: -14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-[#E9AFBA]/50 overflow-hidden mt-8 sm:mt-0"
          >
            {/* Search Input Header */}
            <div className="flex items-center gap-3 px-5 py-4 border-b border-black/8 bg-[#FAF0F2]/60">
              <Search className="w-4 h-4 text-[#9F4D60] shrink-0" aria-hidden="true" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search balms, gift boxes, bears, or care questions..."
                className="w-full bg-transparent text-[14px] sm:text-[15px] text-[#1A1A1A] placeholder:text-[#666563] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="w-8 h-8 rounded-full hover:bg-black/5 flex items-center justify-center shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4 text-[#1A1A1A]" />
              </button>
            </div>

            {/* Search Results Body */}
            <div className="p-5 sm:p-6 max-h-[70vh] overflow-y-auto space-y-6">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#666563] mb-3">
                  {normalized ? `Matching Products (${matchedProducts.length})` : 'Popular Layuni Favorites'}
                </p>

                {matchedProducts.length === 0 ? (
                  <p className="text-[14px] text-[#52514F] py-3">
                    No products matched &ldquo;{query}&rdquo;. Try searching for Balm, Box, Mini Bag, or Bear.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {matchedProducts.map((product) => (
                      <button
                        key={product.id}
                        type="button"
                        onClick={() => {
                          onClose();
                          onSelectProduct(product);
                        }}
                        className="group flex items-center gap-3.5 p-3 rounded-xl bg-[#F3F1ED] hover:bg-[#FAF0F2] border border-transparent hover:border-[#E9AFBA]/60 transition-colors text-left cursor-pointer"
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          referrerPolicy="no-referrer"
                          className="w-14 h-14 rounded-lg object-cover shrink-0 bg-white"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="text-[14px] font-semibold text-[#1A1A1A] truncate">
                            {product.name}
                          </p>
                          <p className="text-[12px] text-[#666563] tabular-nums">
                            BHD {product.priceBHD.toFixed(3)}
                          </p>
                        </div>
                        <ArrowUpRight
                          className="w-4 h-4 text-[#1A1A1A]/60 group-hover:text-[#9F4D60] shrink-0"
                          aria-hidden="true"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {matchedFaqs.length > 0 && (
                <div className="pt-4 border-t border-black/8">
                  <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#666563] mb-3">
                    Questions &amp; Answers
                  </p>
                  <div className="space-y-2">
                    {matchedFaqs.map((faq) => (
                      <a
                        key={faq.id}
                        href="#faq"
                        onClick={onClose}
                        className="flex items-start gap-2.5 p-3 rounded-xl hover:bg-[#FAF0F2] transition-colors text-[13px] text-[#1A1A1A]"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-[#9F4D60] mt-0.5 shrink-0" aria-hidden="true" />
                        <span>{faq.question}</span>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
