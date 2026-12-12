import { ArrowRight, ShoppingBag, CornerDownLeft } from 'lucide-react';
import { motion } from 'motion/react';
import { ASSETS, PRODUCTS, Product } from '../data/layuniData';

export type CollectionVariant = '01' | '02';

interface CollectionSectionProps {
  variant?: CollectionVariant;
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
    <article className="group bg-[#F3F1ED] rounded-2xl p-5 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5 h-full">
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
          onClick={onAdd}
          className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.12em] uppercase text-[#1A1A1A] hover:text-[#9F4D60] transition-colors cursor-pointer"
        >
          <span>Add to Bag</span>
          <ArrowRight className="w-3 h-3" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}

function SimpleRowProductBox({
  product,
  onSelect,
  onAdd,
}: {
  product: Product;
  onSelect: () => void;
  onAdd: () => void;
}) {
  return (
    <article className="group bg-white rounded-2xl p-5 flex flex-col justify-between border border-[#E9AFBA]/45 shadow-[0_8px_24px_rgba(233,175,186,0.1)] hover:border-[#E9AFBA] hover:shadow-[0_14px_32px_rgba(233,175,186,0.18)] transition-all duration-200 hover:-translate-y-1 h-full">
      {/* Top Category + Quick Add Bag */}
      <div className="flex items-center justify-between gap-2">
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
          className="w-8 h-8 rounded-full bg-[#FAF0F2] text-[#1A1A1A] flex items-center justify-center hover:bg-[#E9AFBA] hover:text-[#1A1A1A] transition-colors cursor-pointer shrink-0"
        >
          <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>

      {/* Product Square Image */}
      <button
        type="button"
        onClick={onSelect}
        className="my-4 aspect-square w-full overflow-hidden rounded-xl bg-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1A1A]"
      >
        <img
          src={product.image}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </button>

      {/* Clean Centered Editorial Details + Pill Shop Now CTA */}
      <div className="text-center flex flex-col items-center">
        <button
          type="button"
          onClick={onSelect}
          className="font-editorial-italic text-[20px] leading-tight text-[#1A1A1A] hover:text-[#9F4D60] transition-colors cursor-pointer"
        >
          {product.name}
        </button>
        <span className="mt-1 text-[12px] font-semibold tabular-nums text-[#9F4D60]">
          BHD {product.priceBHD.toFixed(3)}
        </span>
        <p className="mt-1.5 text-[12.5px] leading-snug text-[#52514F] line-clamp-2 max-w-[230px]">
          {product.tagline}
        </p>

        <button
          type="button"
          onClick={onAdd}
          className="mt-4 inline-flex items-center justify-center gap-1.5 px-6 py-2 rounded-full border border-[#E9AFBA] bg-white text-[11px] font-semibold tracking-[0.14em] uppercase text-[#1A1A1A] hover:bg-[#E9AFBA] hover:border-[#E9AFBA] transition-colors cursor-pointer"
        >
          <span>Add to Bag</span>
        </button>
      </div>
    </article>
  );
}

export function CollectionSection({
  variant = '01',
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

      {variant === '01' ? (
        <>
          {/* OPTION 01: Split Band 1 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 items-stretch border-t border-black/8">
            <div className="relative min-h-[260px] sm:min-h-[360px] lg:min-h-[600px] overflow-hidden bg-[#EFECE7]">
              <motion.img
                src={ASSETS.editorialPortrait}
                alt="Mother gently applying Layuni lip balm to her daughter holding The Layuni Bear"
                referrerPolicy="no-referrer"
                animate={{ scale: [1.01, 1.06, 1.01] }}
                transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
                className="w-full h-full object-cover object-center will-change-transform"
              />
            </div>

            <div className="px-5 sm:px-6 md:px-12 lg:px-14 py-10 md:py-16 flex flex-col justify-between bg-white">
              <div>
                <div className="mb-7 md:mb-10">
                  <h3 className="text-[26px] md:text-[34px] leading-[1.08] font-medium text-[#1A1A1A]">
                    Everyday
                    <span className="block font-editorial-italic font-normal">
                      Essentials
                    </span>
                  </h3>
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

          {/* OPTION 01: Split Band 2 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 items-stretch border-t border-b border-black/8">
            <div className="px-5 sm:px-6 md:px-12 lg:px-14 py-10 md:py-16 flex flex-col justify-between bg-white order-2 lg:order-1">
              <div>
                <div className="mb-7 md:mb-10">
                  <h3 className="text-[26px] md:text-[34px] leading-[1.08] font-medium text-[#1A1A1A]">
                    Carry &amp;
                    <span className="block font-editorial-italic font-normal">
                      Keepsakes
                    </span>
                  </h3>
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
        </>
      ) : (
        <div className="border-t border-b border-[#E9AFBA]/45 bg-gradient-to-b from-[#FAF0F2]/75 via-[#FAF0F2]/35 to-white py-10 md:py-16">
          {/* OPTION 02: Simple 4-Boxes-in-a-Row Collection Layout */}
          <div className="max-w-[1380px] mx-auto px-5 sm:px-6 md:px-10">
            <div className="flex overflow-x-auto no-scrollbar snap-x snap-mandatory gap-4 -mx-5 px-5 pb-2 sm:mx-0 sm:px-0 sm:pb-0 sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-5 xl:gap-6 sm:overflow-visible">
              {PRODUCTS.map((product) => (
                <div
                  key={product.id}
                  className="w-[78vw] max-w-[300px] shrink-0 snap-center sm:w-auto sm:max-w-none"
                >
                  <SimpleRowProductBox
                    product={product}
                    onSelect={() => onSelectProduct(product)}
                    onAdd={() => onAddToCart(product)}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
