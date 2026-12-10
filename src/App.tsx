import { useState, useEffect } from 'react';
import { Product } from './data/layuniData';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AsSeenOnSection } from './components/AsSeenOnSection';
import { WhyLayuniSection } from './components/WhyLayuniSection';
import { CollectionSection } from './components/CollectionSection';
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

export default function App() {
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
        {/* 1. Full-Bleed Hero */}
        <HeroSection onExploreClick={() => scrollToSection('collection')} />

        {/* 2. As Seen In & Layuni Awards Strip */}
        <AsSeenOnSection />

        {/* 3. Intro for SEO / Why Layuni */}
        <WhyLayuniSection onDiscoverClick={() => scrollToSection('collection')} />

        {/* 4. Our Collection (50/50 Split Showcase for 4 Products) */}
        <CollectionSection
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

        {/* 9. Instagram Feed Staggered Collage */}
        <InstagramSection onSelectProduct={(product) => setSelectedProduct(product)} />
      </main>

      {/* 10. Angled Product Backdrop + Dark Newsletter Box + Minimalist Footer */}
      <FooterSection />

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
