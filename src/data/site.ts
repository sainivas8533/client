export interface ProductGalleryItem {
  src: string;
  label: string;
}

export interface Product {
  id: string;
  name: string;
  size: string;
  displayName: string;
  category: 'retail' | 'family' | 'bulk';
  categoryLabel: string;
  packaging: string;
  price: number;
  priceText: string;
  priceNote: string;
  image: string;
  alt: string;
  shortDesc: string;
  description: string;
  litresEquivalent: number;
  badge?: string;
  gallery: ProductGalleryItem[];
}

export interface PackagingOption {
  name: string;
  desc: string;
  sizes: string;
  image: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'products' | 'mill' | 'packaging' | 'closeups';
  categoryLabel: string;
  image: string;
  caption: string;
}

export const BUSINESS = {
  name: 'Laxmi Oil Mill',
  teluguName: 'లక్ష్మీ ఆయిల్ మిల్',
  type: 'Groundnut Oil Manufacturing',
  mainProduct: 'Double Filtered Groundnut Oil',
  experienceYears: 20,
  phoneDisplay: '9032552003',
  phoneTel: '+919032552003',
  secondaryPhoneDisplay: '9949505678',
  secondaryPhoneTel: '+919949505678',
  whatsappNumber: '919032552003',
  email: 'india99495@gmail.com',
  addressLine1: 'Gangadhara X Road',
  addressLine2: 'Karimnagar, Telangana – 505445',
  country: 'India',
  fullAddress: 'Gangadhara X Road, Karimnagar, Telangana – 505445, India',
  mapsUrl: 'https://maps.app.goo.gl/CihfS4v8Ze1z3Mza7',
  logoPath: '/images/brand/logo.jpg',
  pricingConfig: {
    currency: '₹',
    halfKgPrice: 140,
    oneLitrePrice: 280,
    sampleDeliveryFee: 50,
    freePickupFee: 0,
  },
  packagingOptions: ['Packets', 'Bottles', 'Cans', 'Tins'],
  operations: [
    'Retail sales',
    'Wholesale sales',
    'Distributor enquiries',
    'Home delivery',
    'Mill pickup',
    'Orders across India',
  ],
};

export const PRODUCTS: Product[] = [
  {
    id: '500ml-packet',
    name: 'Filtered Groundnut Oil',
    size: '500ml (0.5 KG)',
    displayName: 'Filtered Groundnut Oil — 500ml Packet',
    category: 'retail',
    categoryLabel: 'Retail Packet',
    packaging: 'Packet / Pouch',
    price: 140,
    priceText: '₹140',
    priceNote: '0.5 KG Packet',
    image: '/images/products/500ml-packet.jpg',
    alt: 'Laxmi Oil Mill 500ml Double Filtered Groundnut Oil packet',
    shortDesc: 'Sealed 500ml (0.5 KG) packet with original Laxmi Oil Mill sticker — ideal for everyday cooking.',
    description:
      'Pure double filtered groundnut oil packed in a clean 500ml (0.5 KG) sealed packet with our original Laxmi Oil Mill sticker. Priced at ₹140. Available for home delivery or free mill pickup.',
    litresEquivalent: 0.5,
    badge: 'Packet',
    gallery: [
      { src: '/images/products/500ml-packet.jpg', label: '500ml Packet' },
      { src: '/images/gallery/real-1kg-pouches.jpg', label: 'Original Mill Packets' },
      { src: '/images/gallery/closeup-oil.jpg', label: 'Double Filtered Groundnut Oil' },
    ],
  },
  {
    id: '1kg-packet',
    name: 'Filtered Groundnut Oil',
    size: '1 KG',
    displayName: 'Filtered Groundnut Oil — 1 KG Packet',
    category: 'retail',
    categoryLabel: 'Retail Packet',
    packaging: 'Packet / Pouch',
    price: 280,
    priceText: '₹280',
    priceNote: '1 KG Packet',
    image: '/images/products/1kg-packet.jpg',
    alt: 'Laxmi Oil Mill 1 KG Double Filtered Groundnut Oil packet',
    shortDesc: 'Original 1 KG sealed oil packet with Laxmi Oil Mill sticker — convenient, light, and great value.',
    description:
      'Double filtered groundnut oil sealed cleanly in a 1 KG packet with our original Laxmi Oil Mill sticker. Calculated at ₹280 (₹140 × 2).',
    litresEquivalent: 1,
    badge: 'Bestseller',
    gallery: [
      { src: '/images/products/1kg-packet.jpg', label: '1 KG Packet View' },
      { src: '/images/gallery/real-1kg-pouches.jpg', label: 'Original Mill Packets' },
      { src: '/images/gallery/closeup-oil.jpg', label: 'Double Filtered Groundnut Oil' },
    ],
  },
  {
    id: '1l-bottle',
    name: 'Filtered Groundnut Oil',
    size: '1 Litre',
    displayName: 'Filtered Groundnut Oil — 1 Litre Bottle',
    category: 'retail',
    categoryLabel: 'Retail Bottle',
    packaging: 'Bottle',
    price: 280,
    priceText: '₹280',
    priceNote: '1 Litre Bottle',
    image: '/images/products/1l-bottle.jpg',
    alt: 'Laxmi Oil Mill 1 Litre Double Filtered Groundnut Oil bottle',
    shortDesc: 'Easy-to-pour 1 Litre bottle with our original Laxmi Oil Mill sticker for daily kitchen cooking.',
    description:
      'Double filtered groundnut oil packed in a durable 1 Litre bottle with our original Laxmi Oil Mill label. Priced at ₹280.',
    litresEquivalent: 1,
    badge: 'Bottle',
    gallery: [
      { src: '/images/products/1l-bottle.jpg', label: '1 Litre Bottle' },
      { src: '/images/gallery/real-3l-bottles.jpg', label: 'Original Mill Bottles' },
      { src: '/images/gallery/closeup-oil.jpg', label: 'Double Filtered Groundnut Oil' },
    ],
  },
  {
    id: '2kg-packet',
    name: 'Filtered Groundnut Oil',
    size: '2 KG',
    displayName: 'Filtered Groundnut Oil — 2 KG Packet',
    category: 'family',
    categoryLabel: 'Family Packet',
    packaging: 'Packet / Pouch',
    price: 560,
    priceText: '₹560',
    priceNote: '2 KG Packet',
    image: '/images/products/2kg-packet.jpg',
    alt: 'Laxmi Oil Mill 2 KG Double Filtered Groundnut Oil packet',
    shortDesc: 'Family-size 2 KG oil packet with original Laxmi Oil Mill sticker for regular home cooking.',
    description:
      'Pure double filtered groundnut oil in a sturdy 2 KG packet with Laxmi Oil Mill sticker. Calculated at ₹560 (based on ₹280 per KG).',
    litresEquivalent: 2,
    badge: 'Value Packet',
    gallery: [
      { src: '/images/products/2kg-packet.jpg', label: '2 KG Packet View' },
      { src: '/images/gallery/real-1kg-pouches.jpg', label: 'Original Mill Packets' },
      { src: '/images/gallery/closeup-oil.jpg', label: 'Double Filtered Groundnut Oil' },
    ],
  },
  {
    id: '2l-bottle',
    name: 'Filtered Groundnut Oil',
    size: '2 Litre',
    displayName: 'Filtered Groundnut Oil — 2 Litre Bottle',
    category: 'family',
    categoryLabel: 'Family Bottle',
    packaging: 'Bottle',
    price: 560,
    priceText: '₹560',
    priceNote: '2 Litre Bottle',
    image: '/images/products/2l-bottle.jpg',
    alt: 'Laxmi Oil Mill 2 Litre Double Filtered Groundnut Oil bottle',
    shortDesc: 'Sturdy 2 Litre bottle with original Laxmi Oil Mill sticker suited for regular family kitchens.',
    description:
      'Laxmi Oil Mill double filtered groundnut oil in a durable 2 Litre bottle with grip handle. Calculated at ₹560.',
    litresEquivalent: 2,
    badge: 'Bottle',
    gallery: [
      { src: '/images/products/2l-bottle.jpg', label: '2 Litre Bottle' },
      { src: '/images/products/3l-bottle.jpg', label: 'Original Bottle Style' },
      { src: '/images/gallery/closeup-oil.jpg', label: 'Double Filtered Groundnut Oil' },
    ],
  },
  {
    id: '3l-bottle',
    name: 'Filtered Groundnut Oil',
    size: '3 Litre',
    displayName: 'Filtered Groundnut Oil — 3 Litre Bottle',
    category: 'family',
    categoryLabel: 'Family Bottle',
    packaging: 'Bottle',
    price: 840,
    priceText: '₹840',
    priceNote: '3 Litre Bottle',
    image: '/images/products/3l-bottle.jpg',
    alt: 'Laxmi Oil Mill 3 Litre Double Filtered Groundnut Oil bottle with original sticker',
    shortDesc: 'Original 3 Litre family bottle with our authentic Telugu Laxmi Mini Oil Mill sticker.',
    description:
      'Double filtered groundnut oil packed in a sturdy 3 Litre bottle with our original Telugu Laxmi Mini Oil Mill sticker. Calculated at ₹840 (₹280 × 3).',
    litresEquivalent: 3,
    badge: 'Original Bottle',
    gallery: [
      { src: '/images/products/3l-bottle.jpg', label: 'Original 3L Bottle' },
      { src: '/images/gallery/closeup-oil.jpg', label: 'Double Filtered Groundnut Oil' },
    ],
  },
  {
    id: '5l-can',
    name: 'Filtered Groundnut Oil',
    size: '5 Litre',
    displayName: 'Filtered Groundnut Oil — 5 Litre Can',
    category: 'family',
    categoryLabel: 'Family & Value',
    packaging: 'Handle Can',
    price: 1400,
    priceText: '₹1,400',
    priceNote: '5L Handle Can',
    image: '/images/products/5l-authentic.jpg',
    alt: 'Laxmi Oil Mill 5 Litre Filtered Groundnut Oil can with original sticker',
    shortDesc: 'Practical 5 Litre handle can ideal for larger households and regular cooking.',
    description:
      'Our 5 Litre double filtered groundnut oil handle can serves larger families and retail buyers. Calculated at ₹1,400 (based on ₹280 per Litre).',
    litresEquivalent: 5,
    badge: 'Family Favourite',
    gallery: [
      { src: '/images/products/5l-authentic.jpg', label: '5 Litre Can View' },
      { src: '/images/gallery/real-5l-cans.jpg', label: 'Original 5L Mill Cans' },
      { src: '/images/gallery/closeup-oil.jpg', label: 'Double Filtered Groundnut Oil' },
    ],
  },
  {
    id: '15kg',
    name: 'Filtered Groundnut Oil',
    size: '15 KG',
    displayName: 'Filtered Groundnut Oil — 15 KG Tin',
    category: 'bulk',
    categoryLabel: 'Bulk & Wholesale',
    packaging: 'Tin',
    price: 4200,
    priceText: '₹4,200',
    priceNote: '15 KG Bulk Tin',
    image: '/images/products/15kg-authentic.jpg',
    alt: 'Laxmi Oil Mill 15 KG Filtered Groundnut Oil Tin',
    shortDesc: '15 KG wholesale tin for distributors, hotels, bulk orders, and business supply across India.',
    description:
      '15 KG filtered groundnut oil tin calculated at ₹4,200 for retail, wholesale, and distributor orders across India.',
    litresEquivalent: 15,
    badge: 'Wholesale Tin',
    gallery: [
      { src: '/images/products/15kg-authentic.jpg', label: '15 KG Tin View' },
      { src: '/images/gallery/closeup-oil.jpg', label: 'Double Filtered Groundnut Oil' },
      { src: '/images/gallery/groundnuts.jpg', label: 'Raw Groundnuts' },
    ],
  },
];

export const PACKAGING: PackagingOption[] = [
  {
    name: 'Packets / Pouches',
    sizes: '500ml • 1 KG • 2 KG',
    desc: 'Sealed food-grade oil packets with original Laxmi Oil Mill sticker.',
    image: '/images/products/1kg-packet.jpg',
  },
  {
    name: 'Bottles',
    sizes: '1L • 2L • 3L',
    desc: 'Clean, easy-to-pour bottles with original Laxmi Oil Mill label.',
    image: '/images/products/3l-bottle.jpg',
  },
  {
    name: 'Handle Cans',
    sizes: '5 Litre',
    desc: 'Sturdy handle cans built for regular family kitchens.',
    image: '/images/products/5l-authentic.jpg',
  },
  {
    name: 'Bulk Tins',
    sizes: '15 KG',
    desc: 'Heavy-duty 15 KG tins for wholesale stocking, hotels, and pan-India dispatch.',
    image: '/images/products/15kg-authentic.jpg',
  },
];

export const GALLERY: GalleryItem[] = [
  {
    id: 'g1',
    title: 'Golden Filtered Groundnut Oil',
    category: 'products',
    categoryLabel: 'Products',
    image: '/images/gallery/hero.jpg',
    caption: 'Double filtered groundnut oil from Laxmi Oil Mill, Karimnagar.',
  },
  {
    id: 'g2',
    title: 'Original Oil Packets with Sticker',
    category: 'packaging',
    categoryLabel: 'Packaging',
    image: '/images/gallery/real-1kg-pouches.jpg',
    caption: 'Actual sealed mill packets with original Laxmi Oil Mill sticker (500ml, 1 KG, 2 KG).',
  },
  {
    id: 'g3',
    title: 'Original Mill Bottles',
    category: 'packaging',
    categoryLabel: 'Packaging',
    image: '/images/gallery/real-3l-bottles.jpg',
    caption: 'Original bottles packed with our Telugu Laxmi Oil Mill label.',
  },
  {
    id: 'g4',
    title: 'Laxmi Oil Mill Shopfront',
    category: 'mill',
    categoryLabel: 'Real Mill Photos',
    image: '/images/gallery/shopfront.jpg',
    caption: 'Our actual mill storefront at Gangadhara X Road, Karimnagar, Telangana.',
  },
  {
    id: 'g5',
    title: 'Oil Expeller Machine',
    category: 'mill',
    categoryLabel: 'Real Mill Photos',
    image: '/images/gallery/mill-01.jpg',
    caption: 'Our real expeller machine used to extract groundnut oil.',
  },
  {
    id: 'g6',
    title: 'Cloth Plate Filter Press',
    category: 'mill',
    categoryLabel: 'Real Mill Photos',
    image: '/images/gallery/mill-filter.jpg',
    caption: 'Plate filter press used inside Laxmi Oil Mill.',
  },
  {
    id: 'g7',
    title: 'Groundnut Sacks & Mill Floor',
    category: 'mill',
    categoryLabel: 'Real Mill Photos',
    image: '/images/gallery/mill-02.jpg',
    caption: 'Fresh groundnut sacks stored inside our manufacturing space.',
  },
  {
    id: 'g8',
    title: 'Festive Mill Setup',
    category: 'mill',
    categoryLabel: 'Real Mill Photos',
    image: '/images/gallery/mill-festive.jpg',
    caption: 'Our expeller decorated with traditional marigold garlands.',
  },
  {
    id: 'g9',
    title: 'Original 5L Mill Cans',
    category: 'packaging',
    categoryLabel: 'Packaging',
    image: '/images/gallery/real-5l-cans.jpg',
    caption: 'Actual 5 Litre handle cans packed at Laxmi Oil Mill.',
  },
  {
    id: 'g13',
    title: 'Raw Groundnut Kernels',
    category: 'closeups',
    categoryLabel: 'Close-Ups',
    image: '/images/gallery/groundnuts.jpg',
    caption: 'Close-up of raw groundnut kernels ready for extraction.',
  },
  {
    id: 'g14',
    title: 'Silky Golden Oil Pour',
    category: 'closeups',
    categoryLabel: 'Close-Ups',
    image: '/images/gallery/closeup-oil.jpg',
    caption: 'Rich golden-amber filtered groundnut oil close-up.',
  },
  {
    id: 'g15',
    title: 'Owner & Customer Q&A (Telugu)',
    category: 'mill',
    categoryLabel: 'Real Mill Info',
    image: '/images/gallery/owner-qa-telugu.jpg',
    caption: 'Honest answers from Laxmi Oil Mill about expeller double-filtered groundnut oil and transparent ₹280/KG pricing.',
  },
];

export const MILL_REEL_SLIDES = [
  {
    src: '/images/gallery/shopfront.jpg',
    label: 'Gangadhara X Road Storefront',
    sub: 'Karimnagar, Telangana — Est. 20+ Years',
  },
  {
    src: '/images/gallery/mill-01.jpg',
    label: 'Live Expeller Extraction',
    sub: 'Proven expeller method — not refined, not cold-pressed',
  },
  {
    src: '/images/gallery/mill-filter.jpg',
    label: 'Cloth Plate Filter Press',
    sub: 'Double-filtered directly before packing',
  },
  {
    src: '/images/gallery/real-3l-bottles.jpg',
    label: 'Freshly Packed At The Mill',
    sub: 'Packets, bottles, cans & 15 KG tins ready for dispatch',
  },
];

export const FAQS = [
  {
    q: 'Is your oil cold-pressed, organic, or refined?',
    a: 'No — we are completely honest about our process. Our oil is NOT cold-pressed, NOT organic, and NOT chemically refined. It is 100% pure, natural Double Filtered Groundnut Oil extracted through our proven oil expeller and naturally cloth-plate filtered with zero refining chemicals.',
  },
  {
    q: 'How are you able to offer pure groundnut oil at ₹280 / KG (₹140 / 500ml)?',
    a: 'Different systems have different operating costs. We procure graded groundnuts wholesale in bulk and run an efficient, low-maintenance expeller mill with strong oil yield — keeping our milling cost fair and transparent.',
  },
  {
    q: 'What packaging formats do you supply for each size?',
    a: 'Packets / Pouches (with our original Laxmi Oil Mill sticker): 500ml (0.5 KG), 1 KG & 2 KG. Bottles: 1 Litre & 2 Litre. Handle Cans: 5 Litre. Wholesale Tin: 15 KG.',
  },
  {
    q: 'How long have oil mills like yours been serving families?',
    a: 'Expeller oil mills have been widely used since the 1950s. Laxmi Oil Mill has proudly served families in Karimnagar, Telangana for over 20 years.',
  },
  {
    q: 'How can customers verify purity for themselves?',
    a: 'You never need to rely only on words or social media trends. Visit our running mill at Gangadhara X Road, Karimnagar anytime to see fresh groundnut oil flow directly from the expeller and ask every question in person.',
  },
  {
    q: 'How do I place an order?',
    a: 'Add the packs you need to your Bag, open Checkout, review the full price, fill in your delivery details, and send your order enquiry straight to our WhatsApp. We will confirm availability and deliver personally!',
  },
];

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}
