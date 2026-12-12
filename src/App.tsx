import { useState, useEffect } from 'react';
import { Columns2, LayoutGrid } from 'lucide-react';
import { Product } from './data/layuniData';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { HeroSectionOption2 } from './components/HeroSectionOption2';
import { AsSeenOnSection } from './components/AsSeenOnSection';
import { WhyLayuniSection } from './components/WhyLayuniSection';
import { WhyLayuniSectionOption2 } from './components/WhyLayuniSectionOption2';
import { CollectionSection, CollectionVariant } from './components/CollectionSection';
import { OurStorySection } from './components/OurStorySection';
import { BeforeAfterSection } from './components/BeforeAfterSection';
import { ReviewsSection } from './components/ReviewsSection';
import { FaqSection } from './components/FaqSection';
import { InstagramSection } from './components/InstagramSection';
import { FooterSection } from './components/FooterSection';
import { ProductModal } from './components/ProductModal';
import { CartDrawer, CartItem } from './components/CartDrawer';
import { SearchModal } from './components/SearchModal';
import { AccountModal } from './components/AccountModal';

const CART_STORAGE_KEY = 'layuni_bag_v1';
const SITE_OPTION_STORAGE_KEY = 'layuni_site_option_v1';

export default function App() {
  const [siteOption, setSiteOption] = useState<CollectionVariant>(() => {
    try {
      const saved = localStorage.getItem(SITE_OPTION_STORAGE_KEY);
      return saved === '01' || saved === '02' ? saved : '02';
    } catch {
      return '02';
    }
  });

  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(SITE_OPTION_STORAGE_KEY, siteOption);
    } catch {
      // ignore storage quota failures
    }
  }, [siteOption]);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // ignore storage quota failures
    }
  }, [cartItems]);

  const handleAddToCart = (product: Product, quantity = 1) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
    setCartOpen(true);
  };

  const handleUpdateQty = (productId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white text-[#1A1A1A] flex flex-col">
      <Header
        cartCount={totalCount}
        onOpenCart={() => setCartOpen(true)}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenAccount={() => setAccountOpen(true)}
      />

      <main className="flex-1">
        {/* 1. Hero Section (Option 01 Full-Bleed vs Option 02 Sculpted Editorial White) */}
        {siteOption === '01' ? (
          <HeroSection onExploreClick={() => scrollToSection('collection')} />
        ) : (
          <HeroSectionOption2 onExploreClick={() => scrollToSection('collection')} />
        )}

        {/* 2. As Seen In & Layuni Awards Strip */}
        <AsSeenOnSection />

        {/* 3. Intro for SEO / Why Layuni (Option 01 Floating vs Option 02 50/50 Split) */}
        {siteOption === '01' ? (
          <WhyLayuniSection onDiscoverClick={() => scrollToSection('collection')} />
        ) : (
          <WhyLayuniSectionOption2
            onSelectBalm={(product) => setSelectedProduct(product)}
          />
        )}

        {/* 4. Our Collection (Option 01 Split Showcase vs Option 02 Simple 4-Box Row) */}
        <CollectionSection
          variant={siteOption}
          onSelectProduct={(product) => setSelectedProduct(product)}
          onAddToCart={(product) => handleAddToCart(product, 1)}
        />

        {/* 5. Our Story & Dr. Dalia Saker Founder Quote */}
        <OurStorySection />

        {/* 6. Before & After 30 Minutes */}
        <BeforeAfterSection onShopBalm={(product) => setSelectedProduct(product)} />

        {/* 7. Dark Editorial Band: Google Reviews & What People Say Testimonials */}
        <ReviewsSection />

        {/* 8. FAQ Accordion */}
        <FaqSection />

        {/* 9. Instagram Feed (Option 01 Staggered Collage vs Option 02 Horizontal Row) */}
        <InstagramSection
          variant={siteOption}
          onSelectProduct={(product) => setSelectedProduct(product)}
        />
      </main>

      {/* 10. Angled Product Backdrop + Dark Newsletter Box + Minimalist Footer */}
      <FooterSection />

      {/* Separate Floating Design Option Switcher (Outside Website Sections) */}
      <aside
        aria-label="Design option switcher"
        className="fixed bottom-4 right-4 z-30"
      >
        <div className="inline-flex items-center gap-1 p-1 rounded-full bg-[#1A1A1A]/92 backdrop-blur-md border border-white/15 shadow-xl">
          <button
            type="button"
            onClick={() => setSiteOption('01')}
            aria-pressed={siteOption === '01'}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[11px] font-semibold tracking-[0.1em] uppercase transition-all cursor-pointer ${
              siteOption === '01'
                ? 'bg-[#E9AFBA] text-[#1A1A1A] shadow-xs'
                : 'text-white/80 hover:text-white'
            }`}
          >
            <Columns2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Option 01</span>
          </button>
          <button
            type="button"
            onClick={() => setSiteOption('02')}
            aria-pressed={siteOption === '02'}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[11px] font-semibold tracking-[0.1em] uppercase transition-all cursor-pointer ${
              siteOption === '02'
                ? 'bg-[#E9AFBA] text-[#1A1A1A] shadow-xs'
                : 'text-white/80 hover:text-white'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Option 02</span>
          </button>
        </div>
      </aside>

      {/* Interactive Product Modal, Search Overlay, Account Modal & Slide-Over Shopping Bag */}
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectProduct={(product) => setSelectedProduct(product)}
      />

      <AccountModal
        open={accountOpen}
        cartCount={totalCount}
        onClose={() => setAccountOpen(false)}
        onOpenCart={() => setCartOpen(true)}
      />

      <CartDrawer
        open={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />
    </div>
  );
}
