import { useState, useId, FormEvent } from 'react';
import { Check, Plus, Minus } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ASSETS } from '../data/layuniData';
import { LayuniLogo } from './LayuniLogo';

function InstagramBrandLogo() {
  const gradId = useId();
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
      <defs>
        <radialGradient id={gradId} cx="30%" cy="107%" r="150%">
          <stop offset="0%" stopColor="#fdf497" />
          <stop offset="5%" stopColor="#fdf497" />
          <stop offset="45%" stopColor="#fd5949" />
          <stop offset="60%" stopColor="#d6249f" />
          <stop offset="90%" stopColor="#285AEB" />
        </radialGradient>
      </defs>
      <rect width="24" height="24" rx="6" fill={`url(#${gradId})`} />
      <rect
        x="4.5"
        y="4.5"
        width="15"
        height="15"
        rx="4.2"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.75"
      />
      <circle
        cx="12"
        cy="12"
        r="3.5"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.75"
      />
      <circle cx="16.6" cy="7.4" r="1.15" fill="#FFFFFF" />
    </svg>
  );
}

function TikTokBrandLogo() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
      <rect width="24" height="24" rx="6" fill="#0F0F0F" />
      <path
        d="M15.8 6.4c.7 1.1 1.7 1.8 2.9 2v2.4a6.2 6.2 0 0 1-3-.9v4.7a4.6 4.6 0 1 1-4.6-4.6c.3 0 .6 0 .9.1v2.5a2.1 2.1 0 1 0 1.4 2V5.3h2.4v1.1z"
        fill="#25F4EE"
        transform="translate(-0.5 -0.4)"
      />
      <path
        d="M15.8 6.4c.7 1.1 1.7 1.8 2.9 2v2.4a6.2 6.2 0 0 1-3-.9v4.7a4.6 4.6 0 1 1-4.6-4.6c.3 0 .6 0 .9.1v2.5a2.1 2.1 0 1 0 1.4 2V5.3h2.4v1.1z"
        fill="#FE2C55"
        transform="translate(0.5 0.4)"
      />
      <path
        d="M15.8 6.4c.7 1.1 1.7 1.8 2.9 2v2.4a6.2 6.2 0 0 1-3-.9v4.7a4.6 4.6 0 1 1-4.6-4.6c.3 0 .6 0 .9.1v2.5a2.1 2.1 0 1 0 1.4 2V5.3h2.4v1.1z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

function FacebookBrandLogo() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
      <circle cx="12" cy="12" r="12" fill="#1877F2" />
      <path
        d="M13.5 19.8v-6.9h2.3l.35-2.7H13.5V8.5c0-.78.22-1.32 1.35-1.32h1.44V4.75c-.25-.03-1.1-.1-2.08-.1-2.06 0-3.47 1.26-3.47 3.57v1.98H8.4v2.7h2.34v6.9h2.76z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

function PinterestBrandLogo() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
      <circle cx="12" cy="12" r="12" fill="#E60023" />
      <path
        d="M12.2 5.4c-3.7 0-5.6 2.6-5.6 4.8 0 1.3.5 2.5 1.6 2.9.2.1.3 0 .4-.2l.2-.9c.1-.2 0-.3-.1-.4-.3-.4-.5-.9-.5-1.6 0-2 1.5-3.8 4-3.8 2.1 0 3.3 1.3 3.3 3.1 0 2.3-1 4.2-2.6 4.2-.8 0-1.5-.7-1.3-1.5.2-1 .7-2.1.7-2.8 0-.7-.3-1.2-1.1-1.2-.9 0-1.5.9-1.5 2.1 0 .8.3 1.3.3 1.3l-1 4.4c-.3 1.3-.1 2.8 0 3 .1.1.2.1.2 0 .1-.1 1.1-1.4 1.5-2.7.1-.4.6-2.2.6-2.2.3.6 1.2 1.1 2.1 1.1 2.8 0 4.6-2.5 4.6-5.8 0-2.6-2.1-4.9-5.3-4.9z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

function PaymentMethodBadges() {
  return (
    <div
      className="flex flex-wrap items-center gap-2 sm:gap-2.5"
      aria-label="Accepted payment methods: Visa, Mastercard, Benefit, Knet, mada, JCB, and Apple Pay"
    >
      {/* 1. VISA */}
      <div
        title="Visa"
        className="h-9 sm:h-9 px-2.5 min-w-[54px] rounded-md border border-black/10 bg-white flex items-center justify-center shadow-2xs"
      >
        <svg viewBox="0 0 64 24" className="w-10 h-4" aria-hidden="true">
          <path
            d="M27.3 4.8L22.5 19.2H18.8L23.6 4.8H27.3ZM43.5 14.1L45.4 8.8L46.5 14.1H43.5ZM47.6 19.2H51L48 4.8H44.9C44.2 4.8 43.6 5.2 43.3 5.8L37.8 19.2H41.7L42.5 17H47.2L47.6 19.2ZM38.2 14.5C38.2 10.7 32.9 10.5 32.9 8.8C32.9 8.3 33.4 7.7 34.6 7.6C35.2 7.5 36.8 7.5 38.5 8.3L39.2 5.2C38.3 4.9 37.1 4.5 35.6 4.5C31.9 4.5 29.3 6.5 29.3 9.3C29.3 11.4 31.2 12.6 32.6 13.3C34.1 14 34.6 14.5 34.6 15.1C34.6 16.1 33.4 16.5 32.3 16.5C30.4 16.5 29.3 16 28.4 15.6L27.7 18.8C28.6 19.2 30.2 19.5 31.9 19.5C35.9 19.5 38.2 17.5 38.2 14.5ZM19.9 4.8L13.9 19.2H10L7.1 7.7C6.9 7 6.8 6.7 6.2 6.4C5.2 5.9 3.6 5.4 2.2 5.1L2.3 4.8H8.6C9.4 4.8 10.1 5.3 10.3 6.2L11.8 14.2L15.7 4.8H19.9Z"
            fill="#1434CB"
          />
          <path d="M5.5 4.8L9.6 6.3L8.7 4.8H5.5Z" fill="#F7B600" />
        </svg>
      </div>

      {/* 2. Mastercard */}
      <div
        title="Mastercard"
        className="h-9 sm:h-9 px-2 min-w-[54px] rounded-md border border-black/10 bg-white flex items-center justify-center shadow-2xs"
      >
        <svg viewBox="0 0 48 30" className="w-9 h-6" aria-hidden="true">
          <circle cx="17.5" cy="14" r="10" fill="#EB001B" />
          <circle cx="30.5" cy="14" r="10" fill="#F79E1B" />
          <path
            d="M24 6.1A10 10 0 0 1 27.5 14A10 10 0 0 1 24 21.9A10 10 0 0 1 20.5 14A10 10 0 0 1 24 6.1Z"
            fill="#FF5F00"
          />
          <text
            x="24"
            y="28.5"
            textAnchor="middle"
            fontSize="5.4"
            fontWeight="700"
            fill="#1A1A1A"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            mastercard
          </text>
        </svg>
      </div>

      {/* 3. Benefit (Bahrain) */}
      <div
        title="BENEFIT"
        className="h-9 sm:h-9 px-2 min-w-[54px] rounded-md border border-black/10 bg-white flex items-center justify-center shadow-2xs"
      >
        <svg viewBox="0 0 48 32" className="w-9 h-6" aria-hidden="true">
          <path
            d="M19 4.5H26.2C28.8 4.5 30.5 5.9 30.5 8.1C30.5 9.6 29.6 10.8 28.2 11.3C29.9 11.8 31 13.1 31 14.9C31 17.4 29 19 26 19H19V4.5ZM22.2 10.2H25.5C26.7 10.2 27.4 9.6 27.4 8.6C27.4 7.7 26.7 7.1 25.5 7.1H22.2V10.2ZM22.2 16.3H25.8C27.1 16.3 27.9 15.6 27.9 14.5C27.9 13.4 27.1 12.8 25.8 12.8H22.2V16.3Z"
            fill="#E35263"
          />
          <text
            x="24"
            y="25.5"
            textAnchor="middle"
            fontSize="5.8"
            fontWeight="700"
            fill="#E35263"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            benefit
          </text>
        </svg>
      </div>

      {/* 4. Knet (Kuwait) */}
      <div
        title="KNET"
        className="h-9 sm:h-9 px-2 min-w-[54px] rounded-md border border-black/10 bg-white flex items-center justify-center shadow-2xs"
      >
        <svg viewBox="0 0 50 32" className="w-9 h-6" aria-hidden="true">
          <rect x="6" y="4" width="38" height="24" rx="2" fill="#0055A5" />
          <rect x="9" y="10.5" width="32" height="9" rx="1" fill="#FFD100" />
          <text
            x="25"
            y="9"
            textAnchor="middle"
            fontSize="4.6"
            fontWeight="700"
            fill="#FFFFFF"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            كي نت
          </text>
          <text
            x="25"
            y="17.2"
            textAnchor="middle"
            fontSize="7.4"
            fontWeight="800"
            fill="#0055A5"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            K
          </text>
          <text
            x="25"
            y="25.5"
            textAnchor="middle"
            fontSize="5.2"
            fontWeight="700"
            fill="#FFFFFF"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            net
          </text>
        </svg>
      </div>

      {/* 5. mada (Saudi Arabia) */}
      <div
        title="mada"
        className="h-9 sm:h-9 px-2.5 min-w-[58px] rounded-md border border-black/10 bg-white flex items-center justify-center shadow-2xs"
      >
        <svg viewBox="0 0 64 28" className="w-11 h-5" aria-hidden="true">
          <rect x="2" y="4" width="22" height="8" rx="1" fill="#009FE3" />
          <rect x="2" y="15" width="22" height="8" rx="1" fill="#82BC00" />
          <text
            x="28"
            y="11.5"
            fontSize="7.5"
            fontWeight="700"
            fill="#3B3A39"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            مدى
          </text>
          <text
            x="28"
            y="22.5"
            fontSize="9.5"
            fontWeight="700"
            fill="#3B3A39"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            mada
          </text>
        </svg>
      </div>

      {/* 6. JCB */}
      <div
        title="JCB"
        className="h-9 sm:h-9 px-2 min-w-[54px] rounded-md border border-black/10 bg-white flex items-center justify-center shadow-2xs"
      >
        <svg viewBox="0 0 46 30" className="w-8 h-6" aria-hidden="true">
          <rect x="3" y="3" width="12.5" height="24" rx="4" fill="#0E4C96" />
          <rect x="16.8" y="3" width="12.5" height="24" rx="4" fill="#E4002B" />
          <rect x="30.6" y="3" width="12.5" height="24" rx="4" fill="#007940" />
          <text
            x="9.2"
            y="18.5"
            textAnchor="middle"
            fontSize="9"
            fontWeight="800"
            fill="#FFFFFF"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            J
          </text>
          <text
            x="23"
            y="18.5"
            textAnchor="middle"
            fontSize="9"
            fontWeight="800"
            fill="#FFFFFF"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            C
          </text>
          <text
            x="36.8"
            y="18.5"
            textAnchor="middle"
            fontSize="9"
            fontWeight="800"
            fill="#FFFFFF"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            B
          </text>
        </svg>
      </div>

      {/* 7. Apple Pay */}
      <div
        title="Apple Pay"
        className="h-9 sm:h-9 px-2.5 min-w-[58px] rounded-md border border-black/10 bg-white flex items-center justify-center shadow-2xs"
      >
        <svg viewBox="0 0 64 26" className="w-11 h-5" aria-hidden="true">
          <path
            d="M14.3 9.1C15.1 8.1 15.6 6.8 15.5 5.4C14.3 5.5 12.9 6.2 12.1 7.2C11.4 8 10.7 9.4 10.9 10.7C12.2 10.8 13.5 10.1 14.3 9.1ZM15.5 11.1C13.7 11 12.1 12.1 11.2 12.1C10.3 12.1 9 11.1 7.6 11.2C5.7 11.2 4 12.3 3.1 13.9C1.1 17.3 2.6 22.3 4.5 25C5.4 26.3 6.5 27.8 8 27.7C9.4 27.7 9.9 26.8 11.6 26.8C13.3 26.8 13.8 27.7 15.3 27.7C16.8 27.7 17.8 26.3 18.7 25C19.8 23.4 20.2 21.9 20.2 21.8C20.2 21.8 17.3 20.7 17.3 17.3C17.3 14.5 19.6 13.1 19.7 13C18.4 11.1 16.4 11.1 15.5 11.1Z"
            transform="scale(0.75) translate(2 -2)"
            fill="#111111"
          />
          <text
            x="23"
            y="18.2"
            fontSize="13.5"
            fontWeight="600"
            letterSpacing="-0.3"
            fill="#111111"
            fontFamily="-apple-system, BlinkMacSystemFont, Plus Jakarta Sans, sans-serif"
          >
            Pay
          </text>
        </svg>
      </div>
    </div>
  );
}

const SOCIAL_CHANNELS = [
  {
    id: 'instagram',
    label: 'Follow Layuni on Instagram',
    href: '#instagram',
    external: false,
    Logo: InstagramBrandLogo,
  },
  {
    id: 'tiktok',
    label: 'Follow Layuni on TikTok',
    href: 'https://www.tiktok.com/@layuni.bh',
    external: true,
    Logo: TikTokBrandLogo,
  },
  {
    id: 'facebook',
    label: 'Follow Layuni on Facebook',
    href: 'https://www.facebook.com',
    external: true,
    Logo: FacebookBrandLogo,
  },
  {
    id: 'pinterest',
    label: 'Follow Layuni on Pinterest',
    href: 'https://www.pinterest.com',
    external: true,
    Logo: PinterestBrandLogo,
  },
];

const EXPLORE_LINKS = [
  { label: 'Shop Collection', href: '#collection' },
  { label: 'Why Layuni', href: '#why-layuni' },
  { label: 'Our Story', href: '#our-story' },
  { label: '30-Min Results', href: '#before-after' },
  { label: 'Testimonials & Reviews', href: '#reviews' },
  { label: 'FAQ', href: '#faq' },
];

const CONTACT_ITEMS = [
  { label: 'care@layuni.bh', href: 'mailto:care@layuni.bh' },
  { label: 'Manama, Kingdom of Bahrain' },
  { label: 'Sun – Thu · 9 AM – 6 PM (AST)' },
];

function SocialLogosRow() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {SOCIAL_CHANNELS.map(({ id, label, href, external, Logo }) => (
        <a
          key={id}
          href={href}
          aria-label={label}
          title={label}
          {...(external
            ? { target: '_blank', rel: 'noopener noreferrer' }
            : {})}
          className="w-10 h-10 rounded-full border border-black/10 bg-[#FAF0F2]/50 hover:bg-[#FAF0F2] hover:border-[#E9AFBA] flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 shadow-2xs"
        >
          <Logo />
        </a>
      ))}
    </div>
  );
}

export function FooterSection() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({
    explore: true,
    follow: true,
    contact: false,
  });

  const toggleGroup = (id: string) => {
    setOpenGroups((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  const accordionGroups = [
    {
      id: 'explore',
      title: 'Explore',
      content: (
        <ul className="space-y-2.5 text-[14px] text-[#1A1A1A]">
          {EXPLORE_LINKS.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                className="hover:text-[#9F4D60] transition-colors inline-block py-0.5"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      ),
    },
    {
      id: 'follow',
      title: 'Follow Us',
      content: <SocialLogosRow />,
    },
    {
      id: 'contact',
      title: 'Contact Us',
      content: (
        <ul className="space-y-2.5 text-[14px] text-[#1A1A1A]">
          {CONTACT_ITEMS.map((item) => (
            <li key={item.label}>
              {item.href ? (
                <a
                  href={item.href}
                  className="hover:text-[#9F4D60] transition-colors inline-block py-0.5"
                >
                  {item.label}
                </a>
              ) : (
                <span className="text-[#52514F]">{item.label}</span>
              )}
            </li>
          ))}
        </ul>
      ),
    },
  ];

  return (
    <footer className="bg-white">
      {/* Full-bleed angled visual strip + Overlapping Dark "HEAR MORE FROM US" Card matching TrueKind */}
      <div className="relative">
        <div className="h-[200px] sm:h-[260px] md:h-[320px] w-full overflow-hidden bg-[#EFECE7] relative">
          <motion.img
            src={ASSETS.heroSlide3}
            alt="Layuni signature lip balm and satin keepsake box flatlay"
            referrerPolicy="no-referrer"
            animate={{ scale: [1.01, 1.07, 1.01] }}
            transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
            className="w-full h-full object-cover object-center will-change-transform"
          />
          <div className="absolute inset-0 bg-black/15" aria-hidden="true" />
        </div>

        {/* Main Footer Container with Overlapping Dark Card */}
        <div className="max-w-[1380px] mx-auto px-5 sm:px-6 md:px-10 pb-12 md:pb-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Overlapping Dark Charcoal Newsletter Card (first on mobile, right column on desktop) */}
            <div className="lg:col-span-5 order-1 lg:order-2 -mt-12 sm:-mt-16 lg:-mt-40 relative z-10">
              <div className="bg-[#1A1A1A] text-white rounded-2xl p-7 sm:p-8 md:p-10 shadow-xl">
                <h3 className="text-[24px] sm:text-[26px] md:text-[32px] leading-[1.08] font-semibold uppercase tracking-[-0.01em] text-center">
                  HEAR MORE
                  <br />
                  FROM US
                </h3>
                <p className="mt-3 text-[13px] text-white/75 text-center max-w-xs mx-auto">
                  Receive Bahrain launch notes, limited Bedazzled Box releases, and family lip care tips.
                </p>

                {subscribed ? (
                  <div className="mt-7 py-5 px-4 rounded-xl border border-[#E9AFBA]/40 bg-white/5 text-center">
                    <div className="w-8 h-8 rounded-full bg-[#E9AFBA] text-[#1A1A1A] flex items-center justify-center mx-auto mb-2">
                      <Check className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <p className="text-[14px] font-medium text-white">
                      You&apos;re on the Layuni list.
                    </p>
                    <p className="mt-1 text-[12px] text-white/65">
                      Thank you for joining us from Bahrain.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-7 space-y-4 sm:space-y-5">
                    <div>
                      <label htmlFor="newsletter-email" className="sr-only">
                        Email address
                      </label>
                      <input
                        id="newsletter-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="ENTER YOUR EMAIL"
                        className="w-full bg-transparent border border-white/25 rounded-full px-5 py-3 text-[12px] tracking-[0.12em] text-white placeholder:text-white/50 focus:outline-none focus:border-[#E9AFBA] transition-colors"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full rounded-full py-3 bg-[#E9AFBA] border border-[#E9AFBA] text-[11px] font-semibold tracking-[0.18em] uppercase text-[#1A1A1A] hover:bg-white hover:border-white transition-colors cursor-pointer"
                    >
                      Subscribe
                    </button>
                  </form>
                )}

                <p className="mt-5 text-[11px] text-white/55 text-center">
                  No spam, only thoughtful care updates. Unsubscribe anytime.
                </p>
              </div>
            </div>

            {/* Footer Navigation: + / - Accordion on Mobile, Clean 3-Column Grid on Tablet/Desktop */}
            <div className="lg:col-span-7 order-2 lg:order-1 pt-2 lg:pt-14">
              {/* Mobile + / - Accordion */}
              <div className="md:hidden divide-y divide-black/10 border-t border-b border-black/10">
                {accordionGroups.map((group) => {
                  const isOpen = Boolean(openGroups[group.id]);
                  return (
                    <div key={group.id} className="py-3.5">
                      <button
                        type="button"
                        onClick={() => toggleGroup(group.id)}
                        aria-expanded={isOpen}
                        className="w-full flex items-center justify-between gap-4 py-1 text-left cursor-pointer"
                      >
                        <span className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#1A1A1A]">
                          {group.title}
                        </span>
                        <span
                          className={`w-7 h-7 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                            isOpen
                              ? 'bg-[#E9AFBA] border-[#E9AFBA] text-[#1A1A1A]'
                              : 'border-black/15 text-[#1A1A1A]'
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
                            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                            className="overflow-hidden"
                          >
                            <div className="pt-3 pb-1">{group.content}</div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>

              {/* Tablet & Desktop 3-Column Layout */}
              <div className="hidden md:grid md:grid-cols-3 gap-8">
                {accordionGroups.map((group) => (
                  <div key={group.id}>
                    <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#666563] mb-4">
                      {group.title}
                    </p>
                    {group.content}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Brand Lockup, Payment Logos & Powered by Fabric */}
          <div className="mt-12 md:mt-16 pt-8 border-t border-black/8 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div>
              <LayuniLogo variant="dark" />
              <p className="mt-2.5 text-[12px] text-[#666563]">
                Created by a Dentist. Inspired by a Mother. Proudly made in Bahrain.
              </p>
              <p className="mt-3 text-[11px] text-[#666563]">
                &copy; {new Date().getFullYear()} Layuni Lip Care. All rights reserved.
              </p>
            </div>

            <div className="flex flex-col items-start lg:items-end gap-3.5">
              <PaymentMethodBadges />

              <p className="text-[12px] font-medium text-[#1A1A1A]">
                Powered by Fabric
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
