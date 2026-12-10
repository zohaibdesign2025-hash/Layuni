import { useState, useEffect } from 'react';
import {
  ShoppingBag,
  Menu,
  X,
  Store,
  Sparkles,
  Heart,
  Star,
  HelpCircle,
  Search,
  User,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { LayuniLogo } from './LayuniLogo';

interface HeaderProps {
  cartCount: number;
  forceDark?: boolean;
  onOpenCart: () => void;
  onOpenSearch: () => void;
  onOpenAccount: () => void;
}

const NAV_LINKS = [
  { label: 'Shop', href: '#collection', icon: Store },
  { label: 'Why Layuni', href: '#why-layuni', icon: Sparkles },
  { label: 'Our Story', href: '#our-story', icon: Heart },
  { label: 'Reviews', href: '#reviews', icon: Star },
  { label: 'FAQ', href: '#faq', icon: HelpCircle },
];

export function Header({
  cartCount,
  forceDark = false,
  onOpenCart,
  onOpenSearch,
  onOpenAccount,
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const useDarkTone = scrolled || forceDark;

  const iconBtnClass = `inline-flex items-center justify-center w-9 h-9 rounded-full transition-all duration-200 cursor-pointer hover:scale-105 ${
    useDarkTone
      ? 'text-[#1A1A1A] hover:bg-[#FAF0F2] hover:text-[#9F4D60]'
      : 'text-white hover:bg-white/15'
  }`;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
        useDarkTone
          ? 'bg-white/95 backdrop-blur-md border-b border-black/8 text-[#1A1A1A]'
          : 'bg-gradient-to-b from-black/45 to-transparent text-white'
      }`}
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 md:px-10 h-16 flex items-center justify-between gap-3 md:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          aria-label="Layuni home"
          className="whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current rounded-sm"
        >
          <LayuniLogo variant={useDarkTone ? 'dark' : 'light'} />
        </a>

        {/* Zone 2: 5 concise single-line navigation links with modern icons */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-[13px] font-medium tracking-wide"
        >
          {NAV_LINKS.map((link) => {
            const Icon = link.icon;
            return (
              <a
                key={link.href}
                href={link.href}
                className="group inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 hover:opacity-75 transition-opacity underline-offset-4 hover:underline"
              >
                <Icon
                  className="w-3.5 h-3.5 opacity-80 transition-transform duration-200 group-hover:-translate-y-0.5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span>{link.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Modern Search, Account, Shopping Bag + Mobile Menu Trigger */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            className={iconBtnClass}
            aria-label="Search Layuni products"
          >
            <Search className="w-[18px] h-[18px]" strokeWidth={1.75} aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onOpenAccount}
            className={iconBtnClass}
            aria-label="Customer account"
          >
            <User className="w-[18px] h-[18px]" strokeWidth={1.75} aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            className={`ml-0.5 inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-[11px] sm:text-[12px] font-medium tracking-wider uppercase whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer hover:scale-[1.02] ${
              useDarkTone
                ? 'bg-[#1A1A1A] text-white hover:bg-[#E9AFBA] hover:text-[#1A1A1A]'
                : 'bg-white text-[#1A1A1A] hover:bg-[#FAF0F2]'
            }`}
            aria-label={`Open shopping bag with ${cartCount} items`}
          >
            <ShoppingBag className="w-3.5 h-3.5" strokeWidth={1.85} aria-hidden="true" />
            <span className="hidden sm:inline">Bag</span>
            <span className="tabular-nums">({cartCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full hover:bg-black/10 transition-colors cursor-pointer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Animated Mobile Navigation Sheet */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden bg-white text-[#1A1A1A] border-t border-black/10 px-6 py-5 shadow-lg"
          >
            <nav className="flex flex-col gap-3" aria-label="Mobile navigation">
              {NAV_LINKS.map((link) => {
                const Icon = link.icon;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-2 text-sm font-medium border-b border-black/5 last:border-b-0 inline-flex items-center gap-2.5"
                  >
                    <Icon className="w-4 h-4 text-[#9F4D60]" strokeWidth={1.75} aria-hidden="true" />
                    <span>{link.label}</span>
                  </a>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
