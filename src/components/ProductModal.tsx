import { useState } from 'react';
import { X, Plus, Minus, Check } from 'lucide-react';
import { Product } from '../data/layuniData';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
}

export function ProductModal({
  product,
  onClose,
  onAddToCart,
}: ProductModalProps) {
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  const handleAdd = () => {
    onAddToCart(product, quantity);
    setQuantity(1);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
    >
      <div className="bg-white rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-2 relative">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/90 text-[#1A1A1A] flex items-center justify-center shadow-xs hover:bg-[#1A1A1A] hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left Product Image */}
        <div className="bg-[#F3F1ED] aspect-square md:aspect-auto flex items-center justify-center">
          <img
            src={product.image}
            alt={product.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right Purchase Module */}
        <div className="p-7 md:p-9 flex flex-col justify-between">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#666563]">
              {product.category}
            </p>
            <h3 className="mt-2 text-[24px] md:text-[28px] font-semibold text-[#1A1A1A] leading-tight">
              {product.name}
            </h3>
            <p className="mt-2 text-[18px] font-semibold tabular-nums text-[#1A1A1A]">
              BHD {product.priceBHD.toFixed(3)}
            </p>

            <p className="mt-4 text-[14px] leading-relaxed text-[#52514F]">
              {product.description}
            </p>

            <ul className="mt-6 space-y-2.5 border-t border-black/8 pt-5">
              {product.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-[13px] text-[#42413F]"
                >
                  <Check
                    className="w-4 h-4 text-[#1A1A1A] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 pt-6 border-t border-black/8 flex items-center gap-3">
            <div className="inline-flex items-center border border-black/15 rounded-full px-2 py-1">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-black/5 cursor-pointer"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="w-8 text-center text-[13px] font-semibold tabular-nums">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
                className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-black/5 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className="flex-1 bg-[#1A1A1A] text-white rounded-full py-3 px-6 text-[12px] font-semibold tracking-[0.14em] uppercase hover:bg-black/85 transition-colors cursor-pointer whitespace-nowrap"
            >
              Add to Bag · BHD {(product.priceBHD * quantity).toFixed(3)}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
