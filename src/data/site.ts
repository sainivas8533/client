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
  phoneDisplay: '9949505678',
  phoneTel: '+919949505678',
  secondaryPhoneDisplay: '9032552003',
  secondaryPhoneTel: '+919032552003',
  whatsappNumber: '919949505678',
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
  packagingOptions: ['Bottles', 'Cans', 'Tins', 'Pouches'],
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
    id: '500ml',
    name: 'Filtered Groundnut Oil',
    size: '500ml',
    displayName: 'Filtered Groundnut Oil — 500ml',
    category: 'retail',
    categoryLabel: 'Retail Pack',
    packaging: 'Bottles & Pouches',
    price: 140,
    priceText: '₹140',
    priceNote: '500ml Pack',
    image: '/images/products/500ml.jpg',
    alt: 'Laxmi Oil Mill 500ml Filtered Groundnut Oil bottle',
    shortDesc: 'Convenient everyday 500ml pack of double filtered groundnut oil manufactured at Laxmi Oil Mill.',
    description:
      'Manufactured at Laxmi Oil Mill, Gangadhara X Road, Karimnagar with 20 years of groundnut oil manufacturing experience. Priced at ₹140. Available for home delivery (additional delivery charges apply), free mill pickup, and orders across India.',
    litresEquivalent: 0.5,
    badge: 'Starter Pack',
    gallery: [
      { src: '/images/products/500ml.jpg', label: '500ml Bottle View' },
      { src: '/images/gallery/closeup-oil.jpg', label: 'Double Filtered Groundnut Oil' },
      { src: '/images/gallery/groundnuts.jpg', label: 'Raw Groundnuts' },
    ],
  },
  {
    id: '1l',
    name: 'Filtered Groundnut Oil',
    size: '1 Litre',
    displayName: 'Filtered Groundnut Oil — 1 Litre',
    category: 'retail',
    categoryLabel: 'Retail Pack',
    packaging: 'Bottles & Pouches',
    price: 280,
    priceText: '₹280',
    priceNote: '₹140 × 2 (500ml rate)',
    image: '/images/products/1l.jpg',
    alt: 'Laxmi Oil Mill 1 Litre Filtered Groundnut Oil',
    shortDesc: 'Standard 1 Litre pack ideal for daily household cooking in bottles or pouches.',
    description:
      'Double filtered groundnut oil from Laxmi Oil Mill in a 1 Litre pack size. Calculated from 500ml = ₹140 (₹280 total). Available in bottles and pouches for home delivery or free mill pickup.',
    litresEquivalent: 1,
    badge: 'Bestseller',
    gallery: [
      { src: '/images/products/1l.jpg', label: '1 Litre Bottle View' },
      { src: '/images/gallery/real-1kg-pouches.jpg', label: '1 KG Pouch Option' },
      { src: '/images/gallery/closeup-oil.jpg', label: 'Double Filtered Groundnut Oil' },
    ],
  },
  {
    id: '2l',
    name: 'Filtered Groundnut Oil',
    size: '2 Litre',
    displayName: 'Filtered Groundnut Oil — 2 Litre',
    category: 'family',
    categoryLabel: 'Family Pack',
    packaging: 'Cans & Bottles',
    price: 560,
    priceText: '₹560',
    priceNote: '₹280 × 2 Litres',
    image: '/images/products/2l.jpg',
    alt: 'Laxmi Oil Mill 2 Litre Filtered Groundnut Oil can',
    shortDesc: 'Balanced 2 Litre container suited for families ordering filtered groundnut oil regularly.',
    description:
      'Laxmi Oil Mill offers filtered groundnut oil in a sturdy 2 Litre pack for regular household cooking. Calculated at ₹560 (based on ₹140 per 500ml).',
    litresEquivalent: 2,
    gallery: [
      { src: '/images/products/2l.jpg', label: '2 Litre Can View' },
      { src: '/images/gallery/closeup-oil.jpg', label: 'Double Filtered Groundnut Oil' },
      { src: '/images/gallery/groundnuts.jpg', label: 'Raw Groundnuts' },
    ],
  },
  {
    id: '5l',
    name: 'Filtered Groundnut Oil',
    size: '5 Litre',
    displayName: 'Filtered Groundnut Oil — 5 Litre',
    category: 'family',
    categoryLabel: 'Family & Value',
    packaging: 'Cans',
    price: 1400,
    priceText: '₹1,400',
    priceNote: '₹280 × 5 Litres',
    image: '/images/products/5l.jpg',
    alt: 'Laxmi Oil Mill 5 Litre Filtered Groundnut Oil can',
    shortDesc: 'Practical 5 Litre handle can ideal for larger households and regular cooking needs.',
    description:
      'Our 5 Litre double filtered groundnut oil can serves larger families and retail buyers. Calculated at ₹1,400 (based on ₹140 per 500ml).',
    litresEquivalent: 5,
    badge: 'Family Favourite',
    gallery: [
      { src: '/images/products/5l.jpg', label: '5 Litre Can View' },
      { src: '/images/gallery/real-5l-cans.jpg', label: 'Original 5L Mill Cans' },
      { src: '/images/gallery/closeup-oil.jpg', label: 'Double Filtered Groundnut Oil' },
    ],
  },
  {
    id: '15l',
    name: 'Filtered Groundnut Oil',
    size: '15 Litre',
    displayName: 'Filtered Groundnut Oil — 15 Litre',
    category: 'bulk',
    categoryLabel: 'Bulk & Wholesale',
    packaging: 'Tins',
    price: 4200,
    priceText: '₹4,200',
    priceNote: '₹280 × 15 Litres',
    image: '/images/products/15l.jpg',
    alt: 'Laxmi Oil Mill 15 Litre Filtered Groundnut Oil Tin',
    shortDesc: '15 Litre bulk tin tailored for wholesale buyers, distributors, and commercial kitchens.',
    description:
      'Supplied directly from Laxmi Oil Mill, our 15 Litre filtered groundnut oil tin is calculated at ₹4,200 (based on ₹140 per 500ml). Wholesale enquiries welcome.',
    litresEquivalent: 15,
    badge: 'Wholesale',
    gallery: [
      { src: '/images/products/15l.jpg', label: '15 Litre Tin View' },
      { src: '/images/gallery/closeup-oil.jpg', label: 'Double Filtered Groundnut Oil' },
      { src: '/images/gallery/groundnuts.jpg', label: 'Raw Groundnuts' },
    ],
  },
  {
    id: '15kg',
    name: 'Filtered Groundnut Oil',
    size: '15 KG',
    displayName: 'Filtered Groundnut Oil — 15 KG',
    category: 'bulk',
    categoryLabel: 'Bulk & Wholesale',
    packaging: 'Tins',
    price: 4200,
    priceText: '₹4,200',
    priceNote: '₹280 × 15 KG',
    image: '/images/products/15kg.jpg',
    alt: 'Laxmi Oil Mill 15 KG Filtered Groundnut Oil Tin',
    shortDesc: '15 KG wholesale tin for distributors, bulk orders, and business supply across India.',
    description:
      '15 KG filtered groundnut oil tin calculated at ₹4,200 (based on ₹140 per 500ml) for retail, wholesale, and distributor orders across India.',
    litresEquivalent: 15,
    badge: 'Distributor Tin',
    gallery: [
      { src: '/images/products/15kg.jpg', label: '15 KG Tin View' },
      { src: '/images/gallery/closeup-oil.jpg', label: 'Double Filtered Groundnut Oil' },
      { src: '/images/gallery/groundnuts.jpg', label: 'Raw Groundnuts' },
    ],
  },
];

export const PACKAGING: PackagingOption[] = [
  {
    name: 'Bottles',
    sizes: '500ml • 1L',
    desc: 'Clean, easy-to-pour retail bottles suited for everyday kitchen use.',
    image: '/images/gallery/packaging-bottles.jpg',
  },
  {
    name: 'Cans',
    sizes: '2L • 5L',
    desc: 'Sturdy household handle cans convenient for regular family cooking.',
    image: '/images/products/5l.jpg',
  },
  {
    name: 'Tins',
    sizes: '15L • 15KG',
    desc: 'Reliable bulk tins built for wholesale stocking and long-distance transport.',
    image: '/images/products/15l.jpg',
  },
  {
    name: 'Pouches',
    sizes: '1 KG',
    desc: 'Compact pouch packaging ideal for accessible retail and home refills.',
    image: '/images/gallery/packaging-pouches.jpg',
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
    title: '500ml Retail Pack — ₹140',
    category: 'products',
    categoryLabel: 'Products',
    image: '/images/products/500ml.jpg',
    caption: 'Everyday 500ml filtered groundnut oil bottle.',
  },
  {
    id: 'g3',
    title: '1 Litre Retail Pack',
    category: 'products',
    categoryLabel: 'Products',
    image: '/images/products/1l.jpg',
    caption: 'Standard 1 Litre bottle — ₹280.',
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
    caption: 'Our real expeller machine used to crush groundnuts.',
  },
  {
    id: 'g6',
    title: 'Cloth Plate Filter Press',
    category: 'mill',
    categoryLabel: 'Real Mill Photos',
    image: '/images/gallery/mill-filter.jpg',
    caption: 'Traditional plate filter press used inside Laxmi Oil Mill.',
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
    caption: 'Actual 5 Litre cans packed at Laxmi Oil Mill.',
  },
  {
    id: 'g10',
    title: 'Original 1 KG Mill Pouches',
    category: 'packaging',
    categoryLabel: 'Packaging',
    image: '/images/gallery/real-1kg-pouches.jpg',
    caption: 'Actual 1 KG pouches prepared at Laxmi Oil Mill.',
  },
  {
    id: 'g10b',
    title: 'Original 3 Litre Mill Bottles',
    category: 'packaging',
    categoryLabel: 'Packaging',
    image: '/images/gallery/real-3l-bottles.jpg',
    caption: 'Actual bottles packed with the Laxmi Oil Mill label.',
  },
  {
    id: 'g11',
    title: 'Bottle Packaging Lineup',
    category: 'packaging',
    categoryLabel: 'Packaging',
    image: '/images/gallery/packaging-bottles.jpg',
    caption: 'Clean bottle packaging presentation.',
  },
  {
    id: 'g12',
    title: 'Pouch Packaging Showcase',
    category: 'packaging',
    categoryLabel: 'Packaging',
    image: '/images/gallery/packaging-pouches.jpg',
    caption: 'Clear golden oil pouches prepared for retail customers.',
  },
  {
    id: 'g13',
    title: 'Raw Groundnut Kernels',
    category: 'closeups',
    categoryLabel: 'Close-Ups',
    image: '/images/gallery/groundnuts.jpg',
    caption: 'Close-up of raw groundnut kernels ready for crushing.',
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
    sub: 'Double-filtered directly before bottling',
  },
  {
    src: '/images/gallery/real-3l-bottles.jpg',
    label: 'Freshly Packed At The Mill',
    sub: 'Bottles, cans, tins & pouches ready for dispatch',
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
    q: 'Do you use good quality groundnuts?',
    a: 'Yes. Groundnut market pricing depends on size, grading, and count. Buying wholesale in bulk allows us to source good-quality groundnuts at lower cost without compromising purity.',
  },
  {
    q: 'How long have oil mills like yours been serving families?',
    a: 'Expeller oil mills have been widely used since the 1950s. Laxmi Oil Mill has proudly served families in Karimnagar, Telangana for over 20 years.',
  },
];

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}
