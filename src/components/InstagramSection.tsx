import { useState } from 'react';
import { Instagram, X, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { INSTAGRAM_POSTS, InstagramPost, PRODUCTS, Product } from '../data/layuniData';

interface InstagramSectionProps {
  variant?: '01' | '02';
  onSelectProduct: (product: Product) => void;
}

export function InstagramSection({
  variant = '01',
  onSelectProduct,
}: InstagramSectionProps) {
  const [activePost, setActivePost] = useState<InstagramPost | null>(null);

  const centerPost = INSTAGRAM_POSTS[0];
  const leftPost = INSTAGRAM_POSTS[1];
  const rightTopPost = INSTAGRAM_POSTS[2];
  const rightBottomPost = INSTAGRAM_POSTS[3];
  const extraPost = INSTAGRAM_POSTS[4];

  const linkedProduct = activePost
    ? PRODUCTS.find((p) => p.id === activePost.tagProductId) || PRODUCTS[0]
    : null;

  return (
    <section
      id="instagram"
      className="bg-white py-14 md:py-24 overflow-hidden"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-6 md:px-10">
        {variant === '02' ? (
          <>
            {/* Option 02 Header: Horizontal Editorial Header + Follow CTA */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-8 md:mb-10">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#9F4D60] mb-2">
                  @layuni.bh · on instagram
                </p>
                <h2 className="text-[clamp(1.75rem,3vw,2.6rem)] leading-[1.06] font-semibold uppercase tracking-[-0.02em] text-[#1A1A1A]">
                  CONNECT{' '}
                  <span className="font-editorial-italic font-normal lowercase">
                    with us
                  </span>
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setActivePost(centerPost)}
                className="self-start sm:self-end inline-flex items-center gap-2.5 px-6 py-2.5 rounded-full border border-[#E9AFBA] bg-[#FAF0F2] text-[11px] font-semibold tracking-[0.16em] uppercase text-[#1A1A1A] hover:bg-[#E9AFBA] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Instagram className="w-3.5 h-3.5" aria-hidden="true" />
                <span>@layuni.bh</span>
              </button>
            </div>

            {/* Option 02: Single Horizontal Row of 5 Instagram Cards */}
            <div className="flex overflow-x-auto no-scrollbar snap-x snap-mandatory gap-4 -mx-5 px-5 pb-2 md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-5 md:gap-5 md:overflow-visible">
              {INSTAGRAM_POSTS.map((post) => (
                <button
                  key={post.id}
                  type="button"
                  onClick={() => setActivePost(post)}
                  className="group relative w-[64vw] max-w-[240px] md:w-auto md:max-w-none aspect-square shrink-0 snap-center rounded-2xl overflow-hidden bg-[#FAF0F2] border border-[#E9AFBA]/45 shadow-xs hover:shadow-md transition-all duration-200 cursor-pointer text-left"
                >
                  <img
                    src={post.image}
                    alt={post.caption}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/65 via-black/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-between text-white text-[11px]">
                    <span className="font-medium truncate">{post.handle}</span>
                    <span className="tabular-nums shrink-0">{post.likes} likes</span>
                  </div>
                </button>
              ))}
            </div>
          </>
        ) : (
          <>
            {/* Option 01 Centered Header matching TrueKind "CONNECT WITH US" */}
            <div className="text-center mb-8 md:mb-14">
              <h2 className="text-[clamp(1.75rem,3vw,2.6rem)] leading-[1.06] font-semibold uppercase tracking-[-0.02em] text-[#1A1A1A]">
                CONNECT
                <br />
                WITH US
              </h2>
            </div>

        {/* Mobile Layout: Featured Hero Square + Horizontal Snap Scroller */}
        <div className="md:hidden">
          <div className="max-w-[340px] mx-auto">
            <div className="relative">
              <button
                type="button"
                onClick={() => setActivePost(centerPost)}
                className="group block w-full aspect-square rounded-2xl overflow-hidden bg-[#F3F1ED] cursor-pointer shadow-sm"
              >
                <motion.img
                  src={centerPost.image}
                  alt={centerPost.caption}
                  referrerPolicy="no-referrer"
                  animate={{ scale: [1, 1.045, 1] }}
                  transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
                  className="w-full h-full object-cover will-change-transform"
                />
              </button>
              <p
                aria-hidden="true"
                className="font-editorial-italic text-[38px] leading-none text-[#1A1A1A] text-center -mt-5 relative z-10 pointer-events-none select-none"
              >
                on instagram
              </p>
            </div>

            <div className="mt-4 flex flex-col items-center gap-2.5 text-center">
              <span className="text-[12px] font-medium text-[#666563] tracking-wide">
                @layuni.bh
              </span>
              <p className="text-[12px] leading-relaxed text-[#666563] max-w-[260px]">
                Daily lip care moments, charm drops, and family routines from Bahrain.
              </p>
              <button
                type="button"
                onClick={() => setActivePost(centerPost)}
                className="mt-1 inline-flex items-center gap-3 px-6 py-2.5 rounded-full border border-[#1A1A1A]/25 text-[11px] font-semibold tracking-[0.16em] uppercase text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Instagram</span>
                <Instagram className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="mt-8 flex overflow-x-auto no-scrollbar snap-x snap-mandatory gap-3.5 -mx-5 px-5 pb-2">
            {INSTAGRAM_POSTS.map((post) => (
              <button
                key={post.id}
                type="button"
                onClick={() => setActivePost(post)}
                className="w-[46vw] max-w-[180px] aspect-square shrink-0 snap-start rounded-xl overflow-hidden bg-[#F3F1ED] cursor-pointer shadow-xs"
              >
                <img
                  src={post.image}
                  alt={post.caption}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Tablet & Desktop Staggered TrueKind Collage Composition */}
        <div className="hidden md:grid md:grid-cols-12 gap-6 items-center">
          {/* Left Floating Thumbnails + Caption */}
          <div className="md:col-span-3 flex flex-col justify-between gap-8">
            <motion.button
              type="button"
              onClick={() => setActivePost(leftPost)}
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="group relative w-full max-w-[200px] aspect-[4/3] rounded-xl overflow-hidden bg-[#F3F1ED] cursor-pointer shadow-xs will-change-transform"
            >
              <img
                src={leftPost.image}
                alt={leftPost.caption}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </motion.button>

            <p className="text-[12px] leading-relaxed text-[#666563] max-w-[200px]">
              Daily lip care moments, charm drops, and family routines from Bahrain.
            </p>
          </div>

          {/* Center Hero Square + Overlapping Italic "on instagram" */}
          <div className="md:col-span-6 flex flex-col items-center">
            <div className="relative w-full max-w-[440px]">
              <button
                type="button"
                onClick={() => setActivePost(centerPost)}
                className="group block w-full aspect-square rounded-2xl overflow-hidden bg-[#F3F1ED] cursor-pointer shadow-sm"
              >
                <motion.img
                  src={centerPost.image}
                  alt={centerPost.caption}
                  referrerPolicy="no-referrer"
                  animate={{ scale: [1, 1.045, 1] }}
                  transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
                  className="w-full h-full object-cover will-change-transform"
                />
              </button>

              <p
                aria-hidden="true"
                className="font-editorial-italic text-[56px] leading-none text-[#1A1A1A] text-center -mt-8 relative z-10 pointer-events-none select-none"
              >
                on instagram
              </p>
            </div>

            <div className="mt-5 flex flex-col items-center gap-3">
              <span className="text-[12px] font-medium text-[#666563] tracking-wide">
                @layuni.bh
              </span>
              <button
                type="button"
                onClick={() => setActivePost(centerPost)}
                className="inline-flex items-center gap-3 px-6 py-2.5 rounded-full border border-[#1A1A1A]/25 text-[11px] font-semibold tracking-[0.16em] uppercase text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Instagram</span>
                <Instagram className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right Staggered Thumbnails */}
          <div className="md:col-span-3 flex flex-col items-end justify-end gap-4">
            <div className="grid grid-cols-2 gap-3 w-full max-w-[240px]">
              <motion.button
                type="button"
                onClick={() => setActivePost(rightTopPost)}
                animate={{ y: [0, 5, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                className="group aspect-square rounded-xl overflow-hidden bg-[#F3F1ED] cursor-pointer shadow-xs will-change-transform"
              >
                <img
                  src={rightTopPost.image}
                  alt={rightTopPost.caption}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </motion.button>
              <motion.button
                type="button"
                onClick={() => setActivePost(rightBottomPost)}
                animate={{ y: [14, 8, 14] }}
                transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
                className="group aspect-square rounded-xl overflow-hidden bg-[#F3F1ED] cursor-pointer shadow-xs will-change-transform"
              >
                <img
                  src={rightBottomPost.image}
                  alt={rightBottomPost.caption}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </motion.button>
            </div>
            <motion.button
              type="button"
              onClick={() => setActivePost(extraPost)}
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
              className="group w-36 aspect-square rounded-xl overflow-hidden bg-[#F3F1ED] cursor-pointer shadow-xs mt-4 will-change-transform"
            >
              <img
                src={extraPost.image}
                alt={extraPost.caption}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </motion.button>
          </div>
        </div>
        </>
        )}
      </div>

      {/* Interactive Instagram Post Preview Lightbox */}
      {activePost && linkedProduct && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Instagram post details"
        >
          <div className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-2">
            <div className="aspect-square bg-[#F3F1ED]">
              <img
                src={activePost.image}
                alt={activePost.caption}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 md:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-4 pb-4 border-b border-black/8">
                  <span className="text-[13px] font-semibold text-[#1A1A1A]">
                    {activePost.handle}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActivePost(null)}
                    aria-label="Close post preview"
                    className="w-8 h-8 rounded-full hover:bg-black/5 flex items-center justify-center cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <p className="mt-5 text-[14px] leading-relaxed text-[#42413F]">
                  {activePost.caption}
                </p>
                <p className="mt-3 text-[12px] text-[#666563] tabular-nums">
                  {activePost.likes} likes
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-black/8">
                <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#666563] mb-2">
                  Featured in this post
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setActivePost(null);
                    onSelectProduct(linkedProduct);
                  }}
                  className="w-full flex items-center justify-between gap-3 p-3 rounded-xl bg-[#F3F1ED] hover:bg-[#EAE7E1] transition-colors cursor-pointer text-left"
                >
                  <div>
                    <p className="text-[14px] font-semibold text-[#1A1A1A]">
                      {linkedProduct.name}
                    </p>
                    <p className="text-[12px] text-[#666563] tabular-nums">
                      BHD {linkedProduct.priceBHD.toFixed(3)}
                    </p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#1A1A1A]" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
