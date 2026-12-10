import { ArrowRight, ShoppingBag, CornerDownLeft } from 'lucide-react';
import { motion } from 'motion/react';
import { ASSETS, PRODUCTS, Product } from '../data/layuniData';

interface CollectionSectionProps {
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

function ProductCard({
  product,
  onSelect,
  onAdd,
}: {
  product: Product;
  onSelect: () => void;
  onAdd: () => void;
}) {
  return (
    <article className="group bg-[#F3F1ED] rounded-2xl p-5 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5">
      {/* Top Bar: Clean unboxed metadata + Bag button */}
      <div className="flex items-center justify-between gap-3">
        <span className="text-[10px] font-semibold tracking-[0.14em] uppercase text-[#9F4D60]">
          {product.category}
        </span>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onAdd();
          }}
          aria-label={`Add ${product.name} to bag`}
          className="w-8 h-8 rounded-full bg-white text-[#1A1A1A] flex items-center justify-center shadow-xs hover:bg-[#E9AFBA] hover:text-[#1A1A1A] transition-colors cursor-pointer shrink-0"
        >
          <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>

      {/* Product Cutout Image with subtle continuous breathing scale */}
      <button
        type="button"
        onClick={onSelect}
        className="my-5 aspect-square w-full overflow-hidden rounded-xl bg-[#F3F1ED] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1A1A]"
      >
        <motion.img
          src={product.image}
          alt={product.name}
          referrerPolicy="no-referrer"
          animate={{ scale: [1, 1.035, 1] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          className="w-full h-full object-cover will-change-transform"
        />
      </button>

      {/* Bottom Details matching TrueKind */}
      <div>
        <div className="flex items-baseline justify-between gap-2">
          <button
            type="button"
            onClick={onSelect}
            className="text-left text-[15px] font-semibold text-[#1A1A1A] hover:underline underline-offset-4 cursor-pointer"
          >
            {product.name}
          </button>
          <span className="text-[13px] font-semibold tabular-nums text-[#1A1A1A] whitespace-nowrap">
            BHD {product.priceBHD.toFixed(3)}
          </span>
        </div>
        <p className="mt-1 text-[12px] text-[#666563] line-clamp-2">
          {product.tagline}
        </p>
        <button
          type="button"
          onClick={onSelect}
          className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.12em] uppercase text-[#1A1A1A] hover:opacity-70 transition-opacity cursor-pointer"
        >
          <span>Shop Now</span>
          <ArrowRight className="w-3 h-3" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}

export function CollectionSection({
  onSelectProduct,
  onAddToCart,
}: CollectionSectionProps) {
  const firstPair = PRODUCTS.slice(0, 2);
  const secondPair = PRODUCTS.slice(2, 4);

  return (
    <section id="collection" className="bg-white overflow-hidden">
      {/* Centered Heading matching TrueKind "EXPLORE pure potency" */}
      <div className="max-w-[1380px] mx-auto px-5 sm:px-6 md:px-10 pt-12 md:pt-16 pb-8 md:pb-12 relative">
        <div className="text-center">
          <h2 className="text-[clamp(1.9rem,3.4vw,3rem)] leading-[1.05] tracking-[-0.02em] font-semibold uppercase text-[#1A1A1A]">
            EXPLORE
            <span className="block font-editorial-italic font-normal lowercase text-[clamp(2.1rem,3.8vw,3.3rem)] -mt-1">
              our collection
            </span>
          </h2>
        </div>
        <CornerDownLeft
          className="hidden md:block w-4 h-4 text-[#1A1A1A]/50 absolute right-10 bottom-12"
          aria-hidden="true"
        />
      </div>

      {/* Split Band 1: Photo Left, Product Cards Right (Pure Brilliance mirror) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 items-stretch border-t border-black/8">
        <div className="relative min-h-[260px] sm:min-h-[360px] lg:min-h-[600px] overflow-hidden bg-[#EFECE7]">
          <motion.img
            src={ASSETS.editorialPortrait}
            alt="Layuni signature lip care daily application"
            referrerPolicy="no-referrer"
            animate={{ scale: [1.01, 1.06, 1.01] }}
            transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
            className="w-full h-full object-cover object-center will-change-transform"
          />
        </div>

        <div className="px-5 sm:px-6 md:px-12 lg:px-14 py-10 md:py-16 flex flex-col justify-between bg-white">
          <div>
            <div className="flex items-start justify-between gap-4 mb-7 md:mb-10">
              <h3 className="text-[26px] md:text-[34px] leading-[1.08] font-medium text-[#1A1A1A]">
                Everyday
                <span className="block font-editorial-italic font-normal">
                  Essentials
                </span>
              </h3>
              <button
                type="button"
                onClick={() => onSelectProduct(firstPair[0])}
                aria-label="Inspect Signature Balm"
                className="w-10 h-10 rounded-full bg-[#1A1A1A] text-white flex items-center justify-center hover:bg-black/85 transition-colors cursor-pointer shrink-0"
              >
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex overflow-x-auto no-scrollbar snap-x snap-mandatory gap-4 -mx-5 px-5 pb-2 sm:mx-0 sm:px-0 sm:pb-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible">
              {firstPair.map((product) => (
                <div
                  key={product.id}
                  className="w-[78vw] max-w-[310px] shrink-0 snap-center sm:w-auto sm:max-w-none"
                >
                  <ProductCard
                    product={product}
                    onSelect={() => onSelectProduct(product)}
                    onAdd={() => onAddToCart(product)}
                  />
                </div>
              ))}
            </div>
          </div>

          <p className="mt-7 md:mt-10 text-[11px] font-medium tracking-[0.14em] uppercase text-[#666563]">
            Nourishing everyday heroes and sparkle-finished keepsake gift sets.
          </p>
        </div>
      </div>

      {/* Split Band 2: Product Cards Left, Photo Right (Varnaya Blends mirror) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 items-stretch border-t border-b border-black/8">
        <div className="px-5 sm:px-6 md:px-12 lg:px-14 py-10 md:py-16 flex flex-col justify-between bg-white order-2 lg:order-1">
          <div>
            <div className="flex items-start justify-between gap-4 mb-7 md:mb-10">
              <h3 className="text-[26px] md:text-[34px] leading-[1.08] font-medium text-[#1A1A1A]">
                Carry &amp;
                <span className="block font-editorial-italic font-normal">
                  Keepsakes
                </span>
              </h3>
              <button
                type="button"
                onClick={() => onSelectProduct(secondPair[0])}
                aria-label="Inspect The Mini Bag"
                className="w-10 h-10 rounded-full bg-[#1A1A1A] text-white flex items-center justify-center hover:bg-black/85 transition-colors cursor-pointer shrink-0"
              >
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex overflow-x-auto no-scrollbar snap-x snap-mandatory gap-4 -mx-5 px-5 pb-2 sm:mx-0 sm:px-0 sm:pb-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible">
              {secondPair.map((product) => (
                <div
                  key={product.id}
                  className="w-[78vw] max-w-[310px] shrink-0 snap-center sm:w-auto sm:max-w-none"
                >
                  <ProductCard
                    product={product}
                    onSelect={() => onSelectProduct(product)}
                    onAdd={() => onAddToCart(product)}
                  />
                </div>
              ))}
            </div>
          </div>

          <p className="mt-7 md:mt-10 text-[11px] font-medium tracking-[0.14em] uppercase text-[#666563]">
            Thoughtful companions crafted to make daily lip care joyful for little ones.
          </p>
        </div>

        <div className="relative min-h-[260px] sm:min-h-[360px] lg:min-h-[600px] overflow-hidden bg-[#EFECE7] order-1 lg:order-2">
          <motion.img
            src={ASSETS.heroSlide2}
            alt="Layuni pastel pink lip balms with gold seashell charms and balm texture"
            referrerPolicy="no-referrer"
            animate={{ scale: [1.01, 1.06, 1.01] }}
            transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
            className="w-full h-full object-cover object-center will-change-transform"
          />
        </div>
      </div>
    </section>
  );
}
