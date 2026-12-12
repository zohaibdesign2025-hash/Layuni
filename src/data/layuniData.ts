export interface Product {
  id: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  priceBHD: number;
  image: string;
  highlights: string[];
  badge?: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  initials: string;
  quote: string;
  rating: number;
  context: string;
}

export interface GoogleReviewItem {
  id: string;
  reviewer: string;
  timeAgo: string;
  rating: number;
  text: string;
  verifiedLabel: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface InstagramPost {
  id: string;
  handle: string;
  caption: string;
  image: string;
  tagProductId: string;
  likes: string;
}

export const ASSETS = {
  heroBanner: '/src/assets/images/layuni_hero_slide_1_1796926883751.jpg',
  heroSlide2: '/src/assets/images/layuni_hero_slide_2_1796926884061.jpg',
  heroSlide3: '/src/assets/images/layuni_hero_slide_3_1796926884710.jpg',
  editorialPortrait: '/src/assets/images/layuni_mother_daughter_1796990964195.jpg',
  whyLayuniProduct: '/assets/aistudio/image_cc1b09b0.png',
  whyLayuniProductOption2: '/assets/aistudio/image_1f6ed129.png',
  productBalm: '/src/assets/images/layuni_balm_box_duo_1796994737025.jpg',
  productBox: '/src/assets/images/layuni_bedazzled_box_1796993166037.jpg',
  productMiniBag: '/src/assets/images/layuni_organza_minibag_1796994737066.jpg',
  productBear: '/src/assets/images/layuni_bear_sculptures_1796991153023.jpg',
  brandLogoImage: '/assets/aistudio/pasted-image-2026-12-10T13-36-51_44370602.png',
  lipsBefore: '/src/assets/images/layuni_lips_before_1796926682671.jpg',
  lipsAfter: '/src/assets/images/layuni_lips_after_1796926683196.jpg',
  paymentMethods: '/assets/aistudio/image_a8e83fdc.png',
  heroVideo: '/assets/aistudio/hero_ad26e16a.mp4',
  founderDoctor: '/assets/aistudio/742977223_18602590177015467_1564844685874097884_n_3dc49eb0.jpg',
};

export const HERO_SLIDES = [
  {
    id: 'slide-1',
    image: ASSETS.heroBanner,
    alt: 'Layuni Signature Lip Balm tube with gold seashell charm and sheer pink balm smear on travertine stone',
  },
  {
    id: 'slide-2',
    image: ASSETS.heroSlide2,
    alt: 'Pair of Layuni pink lip balms with gold seashell charms and baby breath flowers in sunlit marble',
  },
  {
    id: 'slide-3',
    image: ASSETS.heroSlide3,
    alt: 'Layuni lip balm resting beside a satin-ribbon pink keepsake gift box on limestone',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'signature-balm',
    name: 'The Signature Balm',
    category: 'Everyday Care',
    tagline: 'Our everyday lip care hero.',
    description:
      'Formulated by dentist and mother Dr. Dalia Saker to deliver noticeably softer, deeply nourished lips in just 30 minutes. Presented in our signature blush-pink tube and matching keepsake carton.',
    priceBHD: 6.5,
    image: ASSETS.productBalm,
    badge: 'Bestseller',
    highlights: [
      'Visibly softer lips in 30 minutes',
      'Safe & gentle for kids and adults',
      'Signature matte blush tube & keepsake box',
    ],
  },
  {
    id: 'bedazzled-box',
    name: 'The Bedazzled Box',
    category: 'Limited Edition',
    tagline: 'A limited-edition gift that sparkles with care.',
    description:
      'Our signature blush-pink keepsake gift box sealed with translucent pink ribbon tape, a satin mini bow, and the Layuni seal — curated to make daily lip care feel thoughtful and celebratory for every generation.',
    priceBHD: 18.0,
    image: ASSETS.productBox,
    badge: 'Gift Set',
    highlights: [
      'Includes The Signature Balm + Layuni gift box',
      'Finished with a satin ribbon bow & Layuni seal',
      'Ready for gifting across Bahrain & GCC',
    ],
  },
  {
    id: 'mini-bag',
    name: 'The Mini Bag',
    category: 'Accessories',
    tagline: 'The cutest way to carry your Layuni everywhere.',
    description:
      'Sheer blush-pink organza drawstring pouch finished with a satin ribbon bow — sized for handbags, school bags, and travel totes so your Layuni lip balm and charms stay clean and close at hand.',
    priceBHD: 9.5,
    image: ASSETS.productMiniBag,
    highlights: [
      'Sheer blush organza finish with satin ribbon ties',
      'Fits The Signature Balm, hat & collectible charms',
      'Compact, lightweight & travel-friendly',
    ],
  },
  {
    id: 'layuni-bear',
    name: 'The Layuni Bear',
    category: 'For Little Ones',
    tagline: 'A playful vanity keepsake for every smile.',
    description:
      'Our sculpted blush-pink geometric Layuni Bear tray finished with metallic gold bow accents — designed to display your Layuni lip care in bedrooms and vanities while encouraging daily self-care habits.',
    priceBHD: 12.0,
    image: ASSETS.productBear,
    highlights: [
      'Matte blush-pink geometric bear with gold bow detail',
      'Brushed champagne-gold display tray for balm pots',
      'Encourages positive daily self-care habits',
    ],
  },
];

export const AWARDS_AND_PRESS = [
  {
    id: 'fact-bahrain',
    title: 'FACT',
    subtitle: 'BAHRAIN',
    type: 'press' as const,
  },
  {
    id: 'ohlala-wellness',
    title: 'OHLALA!',
    subtitle: 'WELLNESS AWARDS',
    type: 'award' as const,
  },
  {
    id: 'woty-winner',
    title: 'WOTY WINNER',
    subtitle: 'Women of the Year (WOTY) Award',
    type: 'woty' as const,
  },
];

export const TESTIMONIALS: ReviewItem[] = [
  {
    id: 't-1',
    author: 'A. R.',
    initials: 'AR',
    quote: 'My kids actually ask for it now — it’s part of our daily routine!',
    rating: 5,
    context: 'Mother of two · Manama',
  },
  {
    id: 't-2',
    author: 'M. K.',
    initials: 'MK',
    quote: 'Noticeably softer lips in just 30 minutes.',
    rating: 5,
    context: 'Verified Customer · Riffa',
  },
  {
    id: 't-3',
    author: 'S. B.',
    initials: 'SB',
    quote:
      "The adorable charms make it so fun, and I love that it's safe for the whole family.",
    rating: 5,
    context: 'Verified Customer · Saar',
  },
];

export const GOOGLE_REVIEWS: GoogleReviewItem[] = [
  {
    id: 'gr-1',
    reviewer: 'Noora Al Khalifa',
    timeAgo: '2 weeks ago',
    rating: 5,
    text: 'Finally a lip balm that holds up in Bahrain’s heat and constant AC without feeling sticky. My daughters and I carry ours everywhere.',
    verifiedLabel: 'Google Review',
  },
  {
    id: 'gr-2',
    reviewer: 'Fatima Mansoor',
    timeAgo: '1 month ago',
    rating: 5,
    text: 'Bought The Bedazzled Box as an Eid gift and kept one for myself. knowing a dentist created it gives me complete peace of mind.',
    verifiedLabel: 'Google Review',
  },
  {
    id: 'gr-3',
    reviewer: 'Layla Hassan',
    timeAgo: '1 month ago',
    rating: 5,
    text: 'Thirty minutes after putting on The Signature Balm my dry winter-AC lips felt completely smooth again. Packaging is gorgeous too.',
    verifiedLabel: 'Google Review',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'How quickly will I notice softer lips with Layuni?',
    answer:
      'Our Signature Balm is formulated to visibly soften, soothe, and hydrate dry lips in just 30 minutes while supporting your lip moisture barrier throughout the day.',
  },
  {
    id: 'faq-2',
    question: 'Is Layuni safe for children and the whole family?',
    answer:
      'Yes. Layuni was created by Dr. Dalia Saker, a dentist and mother, specifically to provide clean, age-appropriate, gentle lip care free from harsh irritants — making it safe for kids, teens, and parents.',
  },
  {
    id: 'faq-3',
    question: 'Why was Layuni developed specifically for the Middle East?',
    answer:
      'Intense heat, high humidity, dry indoor air conditioning, and daily sun exposure quickly dehydrate delicate lip skin. Layuni is proudly crafted in Bahrain to deliver lasting comfort in these exact conditions.',
  },
  {
    id: 'faq-4',
    question: 'What is included in The Bedazzled Box?',
    answer:
      'The Bedazzled Box is our limited-edition keepsake presentation finished with a satin ribbon and crystal accents, paired with The Signature Balm and gold seashell charm for effortless gifting.',
  },
  {
    id: 'faq-5',
    question: 'Where do you deliver and how long does shipping take?',
    answer:
      'We deliver across Bahrain within 24–48 hours and ship across the GCC. Complimentary Bahrain delivery is included on orders over BHD 15.',
  },
];

export const INSTAGRAM_POSTS: InstagramPost[] = [
  {
    id: 'ig-1',
    handle: '@layuni.bh',
    caption: 'Softer, more nourished lips in just 30 minutes — even under the Bahrain sun.',
    image: ASSETS.editorialPortrait,
    tagProductId: 'signature-balm',
    likes: '428',
  },
  {
    id: 'ig-2',
    handle: '@layuni.bh',
    caption: 'Our signature gold seashell charm, made to clip onto your everyday routine.',
    image: ASSETS.heroBanner,
    tagProductId: 'signature-balm',
    likes: '312',
  },
  {
    id: 'ig-3',
    handle: '@layuni.bh',
    caption: 'Gifting season calls for The Bedazzled Box — wrapped with satin and care.',
    image: ASSETS.productBox,
    tagProductId: 'bedazzled-box',
    likes: '289',
  },
  {
    id: 'ig-4',
    handle: '@layuni.bh',
    caption: 'Tuck your Signature Balm inside The Mini Bag for effortless on-the-go hydration.',
    image: ASSETS.productMiniBag,
    tagProductId: 'mini-bag',
    likes: '254',
  },
  {
    id: 'ig-5',
    handle: '@layuni.bh',
    caption: 'Meet The Layuni Bear — helping little ones build empowering self-care habits early.',
    image: ASSETS.productBear,
    tagProductId: 'layuni-bear',
    likes: '376',
  },
];
