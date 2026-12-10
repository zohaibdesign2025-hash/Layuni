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

            <div className="flex flex-col items-start lg:items-end gap-3">
              <div className="flex items-center">
                <img
                  src={ASSETS.paymentMethods}
                  alt="Accepted payment methods: Visa, Mastercard, Benefit, Knet, mada, JCB, and Apple Pay"
                  referrerPolicy="no-referrer"
                  className="h-8 sm:h-9 md:h-10 w-auto object-contain max-w-full"
                />
              </div>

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
