export type OccasionCategory =
  | 'all'
  | 'birthdays'
  | 'romance'
  | 'hampers'
  | 'backdrops';

export interface EventPackage {
  id: string;
  index: string;
  name: string;
  category: Exclude<OccasionCategory, 'all'>;
  categoryLabel: string;
  tagline: string;
  suitability: string;
  leadTime: string;
  pricingNote: string;
  inclusions: string[];
  recommendedFor: string;
  image: string;
  imageAlt: string;
  imagePosition?: 'center' | 'top';
}

export interface SurpriseAddon {
  id: string;
  name: string;
  category: string;
  detail: string;
  recommendedLeadTime: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<OccasionCategory, 'all'>;
  categoryLabel: string;
  setting: string;
  palette: string;
  sourceLabel: 'Setup Showcase' | 'Style Inspiration';
  summary: string;
  image: string;
  imageAlt: string;
  imagePosition?: 'center' | 'top';
}

export const BUSINESS_INFO = {
  brandName: 'EnchantedSurprises',
  alternateListingName: 'Enchanted Surprise',
  primaryPhoneDisplay: '0806 154 5222',
  primaryPhoneE164: '+2348061545222',
  whatsappDigits: '2348061545222',
  directoryPhoneDisplay: '+234 701 370 6787',
  addressPrimary: 'Oke Baale / Sasa Area (230101), Osogbo, Osun State, Nigeria',
  addressSecondary: 'Mueje Street (230284), Osogbo, Osun State, Nigeria',
  coordinates: '7.77807° N, 4.59731° E',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=7.77807,4.59731',
  operatingHours: 'Open 24 Hours · Monday – Sunday (By Consultation & Advance Booking)',
  serviceZones: [
    'Oke Baale & Sasa',
    'Ogo-Oluwa & Ring Road',
    'Alekuwodo & Dada Estate',
    'Tinumola & Oroki Estate',
    'UNIOSUN / Osogbo Metro',
    'Ede & Ile-Ife Corridor (By Arrangement)',
  ],
  reputationNote:
    'Local directory feedback in Osogbo highlights responsive communication and attentive, top-notch customer service.',
};

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-advance',
    question: 'How far in advance should I book a surprise or event setup?',
    answer:
      'For curated gift hampers and money bouquets, 24 hours notice is typically sufficient. For hotel room transformations, live saxophonists, or custom backdrop installations, 48–72 hours (or 5–7 days for larger tablescapes) ensures full colour and vendor availability.',
  },
  {
    id: 'faq-diaspora',
    question: 'Can I book from Lagos, Abuja, or abroad (UK, US, Canada)?',
    answer:
      'Yes. Submit your enquiry online to generate a booking reference, then confirm your itemised Naira quote and verified bank transfer details on WhatsApp (+234 806 154 5222). We send photo and video updates during setup and upon the surprise reveal.',
  },
  {
    id: 'faq-custom',
    question: 'Can I customise money denominations, cake flavours, or room colours?',
    answer:
      'Every package is tailored to your celebration. You choose the colour palette, cake size or inscription, hamper items, and the exact Naira denomination and quantity for rolled money bouquets or money boxes.',
  },
  {
    id: 'faq-areas',
    question: 'Which areas in and around Osogbo do you serve?',
    answer:
      'We operate from Oke Baale / Sasa and Mueje Street in Osogbo, covering Ogo-Oluwa, Ring Road, Alekuwodo, Dada Estate, Tinumola, Oroki Estate, and UNIOSUN corridors—with setups in Ede and Ile-Ife arranged upon request.',
  },
  {
    id: 'faq-pricing',
    question: 'Why are exact Naira prices confirmed on WhatsApp instead of fixed online?',
    answer:
      'Setup cost depends on your venue access, balloon volume, floral density, cake tiers, and cash gift denomination. Rather than displaying misleading estimates, we send a transparent itemised Naira quote tailored to your exact scope.',
  },
];

export const EVENT_PACKAGES: EventPackage[] = [
  {
    id: 'pkg-birthday-atelier',
    index: '01',
    name: 'Signature Birthday Room & Surprise Reveal',
    category: 'birthdays',
    categoryLabel: 'Birthdays & Milestones',
    tagline:
      'Full hotel suite or bedroom transformation with ceiling balloons, foil lettering, portrait frame, fresh roses, and gift presentation.',
    suitability: '2–20 Guests · Home, Hotel Suite or Lounge',
    leadTime: '48 Hours Recommended',
    pricingNote: 'Bespoke Naira Quote · Confirmed via WhatsApp',
    inclusions: [
      'Ceiling helium balloons with cascading ribbons and floor balloon cluster',
      'Foil "HAPPY BIRTHDAY" wall lettering or personalised number balloons',
      'Fresh rose bouquet, framed portrait setup, and custom celebration cake',
      'Timed reveal coordination with optional saxophonist or talking drummer add-on',
    ],
    recommendedFor: 'Milestone birthdays (21st, 30th, 40th) and hotel suite surprises in Osogbo',
    image: '/src/assets/images/uploads/room_birthday_teddy_roses.jpg',
    imageAlt: 'Celebrant seated on a decorated birthday suite bed holding red roses beside pink and gold balloons, gift boxes, and a framed portrait',
    imagePosition: 'top',
  },
  {
    id: 'pkg-romance-proposal',
    index: '02',
    name: 'Romantic Evening, Proposal & Garden Styling',
    category: 'romance',
    categoryLabel: 'Romance & Proposals',
    tagline:
      'Intimate candlelit or garden evening styling featuring floral arches, warm string lighting, and dressed sweetheart seating.',
    suitability: '2–30 Guests · Private Suite or Outdoor Garden',
    leadTime: '72 Hours Recommended',
    pricingNote: 'Bespoke Naira Quote · Confirmed via WhatsApp',
    inclusions: [
      'Floral-draped arch, warm overhead fairy/string lights, or chandelier focal styling',
      'Dressed sweetheart table with fresh floral arrangements and coordinated seating',
      'Rose-petal room styling or custom neon/acrylic couple signage',
      'Discreet coordination with venue staff prior to your arrival',
    ],
    recommendedFor: 'Marriage proposals, anniversaries, and intimate evening dinners',
    image: '/src/assets/images/uploads/garden_chandelier_reception.jpg',
    imageAlt: 'Evening garden celebration with floral arch, hanging crystal chandelier, string lights, and dressed sweetheart table',
    imagePosition: 'center',
  },
  {
    id: 'pkg-curated-hamper',
    index: '03',
    name: 'Custom Money Box, Bouquet & Gift Hamper',
    category: 'hampers',
    categoryLabel: 'Gift Hampers & Money Gifts',
    tagline:
      'Personalised Naira money boxes, rolled money bouquets, custom tumblers, fragrances, chocolates, and cakes delivered to the doorstep.',
    suitability: 'Doorstep Delivery · Home, Office or Campus',
    leadTime: '24 Hours Notice',
    pricingNote: 'Bespoke Naira Quote · Confirmed via WhatsApp',
    inclusions: [
      'Heart-shaped or tiered rolled Naira money box or wrapped cash bouquet (denomination chosen by client)',
      'Personalised keepsake box with name vinyl, greeting card, fragrance, and treats',
      'Optional custom buttercream drip cake and fresh rose stem accents',
      'Live photo and video confirmation sent to local or diaspora senders upon delivery',
    ],
    recommendedFor: 'Diaspora senders surprising loved ones, birthdays, and romantic gifting',
    image: '/src/assets/images/uploads/money_box_gift_hamper.jpg',
    imageAlt: 'Personalised pink luxury gift box with rolled Naira notes arranged in I love you lettering, custom tumbler, fragrance, and chocolates',
    imagePosition: 'center',
  },
  {
    id: 'pkg-backdrop-styling',
    index: '04',
    name: 'Event Tablescape, Floral Backdrop & Buffet Styling',
    category: 'backdrops',
    categoryLabel: 'Event Styling & Catering Setup',
    tagline:
      'Complete guest dining tablescapes, custom floral arches, charger plates, and styled buffet chafing presentations.',
    suitability: '15–80 Guests · Tented Gardens & Event Halls',
    leadTime: '5–7 Days Recommended',
    pricingNote: 'Bespoke Naira Quote · Confirmed via WhatsApp',
    inclusions: [
      'Custom arched backdrop with personalised gold lettering and fresh floral columns',
      'Guest dining tables with gold-rimmed charger plates, folded linen napkins, and floral centerpieces',
      'Styled stainless/glass-lid buffet chafing spread with coordinated floral accents',
      'Full pre-event installation and post-event teardown across Osogbo venues',
    ],
    recommendedFor: 'Intimate receptions, bridal showers, thanksgiving dinners, and milestone parties',
    image: '/src/assets/images/uploads/tented_floral_tablescape.jpg',
    imageAlt: 'Tented event dining table with burnt-orange floral centerpieces, gold charger plates, coral napkins, and floral backdrop arch',
    imagePosition: 'center',
  },
];

export const SURPRISE_ADDONS: SurpriseAddon[] = [
  {
    id: 'addon-sax',
    name: 'Live Saxophonist Serenade',
    category: 'Live Music',
    detail: '20–30 minute acoustic surprise entrance and celebratory song set.',
    recommendedLeadTime: '48 hrs',
  },
  {
    id: 'addon-drummer',
    name: 'Gangan Talking Drummer & Hype',
    category: 'Cultural Performance',
    detail: 'Traditional Yoruba talking drum welcome for joyous Nigerian milestone reveals.',
    recommendedLeadTime: '48 hrs',
  },
  {
    id: 'addon-cake',
    name: 'Custom Celebration Cake',
    category: 'Bakery Coordination',
    detail: 'Single or tiered buttercream/drip cake matched to your colour theme.',
    recommendedLeadTime: '48 hrs',
  },
  {
    id: 'addon-money-bouquet',
    name: 'Rolled Money Bouquet or Money Tower',
    category: 'Gifting',
    detail: 'Custom cash bouquet or multi-tier Naira tower paired with fresh roses (notes specified by client).',
    recommendedLeadTime: '24 hrs',
  },
  {
    id: 'addon-photo',
    name: 'Photographer & Highlight Reel',
    category: 'Media Capture',
    detail: 'Dedicated reaction photography and edited vertical video clip for diaspora senders.',
    recommendedLeadTime: '72 hrs',
  },
  {
    id: 'addon-neon',
    name: 'Custom Acrylic / Foil Name Signage',
    category: 'Signage',
    detail: 'Personalised name lettering or portrait frame integrated into your room or backdrop setup.',
    recommendedLeadTime: '5 days',
  },
  {
    id: 'addon-priority',
    name: 'Early Morning / Express Osogbo Slot',
    category: 'Scheduling',
    detail: 'Priority dawn setup (6:30 AM – 8:30 AM) or urgent 24-hour coordination subject to availability.',
    recommendedLeadTime: '24 hrs',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Red & White Suite Setup with Money Tower',
    category: 'birthdays',
    categoryLabel: 'Birthdays',
    setting: 'Hotel Suite Reveal · Ceiling & Floor Balloons',
    palette: 'Crimson Red, Crisp White & Silver',
    sourceLabel: 'Setup Showcase',
    summary:
      'Ceiling-to-floor helium balloon styling paired with a tiered Naira money tower, rose bouquet, and wrapped gifts.',
    image: '/src/assets/images/uploads/room_birthday_red_white.jpg',
    imageAlt: 'Hotel suite birthday surprise with red and white ceiling and floor balloons, silver lettering, money tower, and red roses',
    imagePosition: 'center',
  },
  {
    id: 'gal-2',
    title: 'Personalised "I Heart U" Money & Gift Box',
    category: 'hampers',
    categoryLabel: 'Gift Hampers',
    setting: 'Custom Keepsake Hamper · Bespoke Packaging',
    palette: 'Blush Pink, Hot Pink & Silver',
    sourceLabel: 'Setup Showcase',
    summary:
      'Two-compartment rigid gift box featuring rolled Naira notes, custom name tumbler, fragrance spray, chocolates, and greeting card.',
    image: '/src/assets/images/uploads/money_box_gift_hamper.jpg',
    imageAlt: 'Personalised pink gift box with rolled Naira cash spelling I love you beside custom tumbler, perfume, and treats',
    imagePosition: 'center',
  },
  {
    id: 'gal-3',
    title: 'Pink & Gold Suite Surprise with Giant Teddy',
    category: 'birthdays',
    categoryLabel: 'Birthdays',
    setting: 'Daytime Suite Setup · Gift & Portrait Display',
    palette: 'Hot Pink, Metallic Gold & Rose',
    sourceLabel: 'Setup Showcase',
    summary:
      'Bright indoor birthday reveal featuring floor balloons, giant plush teddy, framed portrait, fresh roses, and curated gift bags.',
    image: '/src/assets/images/uploads/room_birthday_teddy_roses.jpg',
    imageAlt: 'Smiling birthday celebrant holding a red rose bouquet inside a room filled with pink and gold balloons and a giant teddy bear',
    imagePosition: 'top',
  },
  {
    id: 'gal-4',
    title: 'Rolled Money Bouquet & Celebration Drip Cake',
    category: 'hampers',
    categoryLabel: 'Gift Hampers',
    setting: 'Birthday Gift Bundle · Ready for Delivery',
    palette: 'Mint Cash Wrap, Pink Rose & Berry Icing',
    sourceLabel: 'Setup Showcase',
    summary:
      'Layered floral-style rolled Naira bouquet centred with a blush rose alongside a chocolate-drip buttercream birthday cake.',
    image: '/src/assets/images/uploads/money_bouquet_cake.jpg',
    imageAlt: 'Rolled Naira money bouquet with pink centre rose displayed beside a chocolate-drip birthday cake',
    imagePosition: 'center',
  },
  {
    id: 'gal-5',
    title: '21st Milestone Pink & Silver Hotel Room',
    category: 'romance',
    categoryLabel: 'Romance & Milestones',
    setting: 'Milestone Room Styling · Foil & Helium Balloons',
    palette: 'Blush Pink, Silver Foil & Ivory',
    sourceLabel: 'Setup Showcase',
    summary:
      'Ceiling pink balloon canopy with curling ribbons, silver "21" and "HAPPY BIRTHDAY" foils, and rose-petal bed trim.',
    image: '/src/assets/images/uploads/room_birthday_pink_21.jpg',
    imageAlt: 'Pink and silver 21st birthday hotel room decoration with helium ceiling balloons and petal-lined bed',
    imagePosition: 'center',
  },
  {
    id: 'gal-6',
    title: 'Garden Chandelier & Floral Sweetheart Table',
    category: 'romance',
    categoryLabel: 'Romance & Proposals',
    setting: 'Outdoor Evening Reception · Garden Venue',
    palette: 'Ivory, Blush Rose & Warm Edison Glow',
    sourceLabel: 'Style Inspiration',
    summary:
      'Crystal chandelier suspended beneath a floral arch with string canopy lights and an intimate draped sweetheart table.',
    image: '/src/assets/images/uploads/garden_chandelier_reception.jpg',
    imageAlt: 'Outdoor garden evening setup with floral arch, hanging chandelier, warm string lights, and draped table',
    imagePosition: 'center',
  },
  {
    id: 'gal-7',
    title: 'Tented Burnt-Orange & Gold Dining Tablescape',
    category: 'backdrops',
    categoryLabel: 'Backdrops & Dining',
    setting: 'Tented Celebration · Guest Table & Arch',
    palette: 'Burnt Orange, Coral, White & Gold',
    sourceLabel: 'Style Inspiration',
    summary:
      'Long banquet dining layout with gold-rimmed glass chargers, coral linen napkins, citrus-rose centerpieces, and a custom floral arch.',
    image: '/src/assets/images/uploads/tented_floral_tablescape.jpg',
    imageAlt: 'Tented celebration table setting with orange roses, gold charger plates, coral napkins, and floral arch backdrop',
    imagePosition: 'center',
  },
  {
    id: 'gal-8',
    title: 'Floral Garden Buffet & Chafing Presentation',
    category: 'backdrops',
    categoryLabel: 'Event Catering Display',
    setting: 'Outdoor Reception Buffet · Floral Accents',
    palette: 'Charcoal Linen, Pink Chrysanthemums & Silver',
    sourceLabel: 'Style Inspiration',
    summary:
      'Glass-lid buffet chafing dishes styled on textured dark linen with fresh floral clusters and rose stem table accents.',
    image: '/src/assets/images/uploads/buffet_floral_chafing.jpg',
    imageAlt: 'Row of silver and glass-lid buffet chafing dishes styled with pink flowers and rose stems on black linen',
    imagePosition: 'center',
  },
  {
    id: 'gal-9',
    title: 'Gold-Accented Indoor Banquet Buffet Line',
    category: 'backdrops',
    categoryLabel: 'Event Catering Display',
    setting: 'Indoor Reception · Formal Buffet Service',
    palette: 'Polished Silver, Mustard Gold & Warm Stone',
    sourceLabel: 'Style Inspiration',
    summary:
      'Roll-top chafing dishes dressed with folded saffron-gold linen accents and clean ceramic serving plates.',
    image: '/src/assets/images/uploads/indoor_banquet_buffet.jpg',
    imageAlt: 'Polished roll-top banquet chafing dishes adorned with folded mustard-gold napkins',
    imagePosition: 'center',
  },
];

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS_INFO.whatsappDigits}?text=${encodeURIComponent(message)}`;
}
