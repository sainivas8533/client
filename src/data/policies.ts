export interface PolicySection {
  heading: string;
  body: string[];
  bullets?: string[];
}

export interface PolicyFaqItem {
  question: string;
  answer: string;
}

export interface PolicyDoc {
  slug: string;
  title: string;
  shortTitle: string;
  eyebrow: string;
  summary: string;
  lastUpdated: string;
  sections?: PolicySection[];
  faqs?: PolicyFaqItem[];
}

export const POLICY_DOCS: PolicyDoc[] = [
  {
    slug: 'faq',
    title: 'Frequently Asked Questions',
    shortTitle: 'FAQ',
    eyebrow: 'Customer Care • Help',
    summary:
      'Straightforward answers about our Double Filtered Groundnut Oil, honest ₹280/KG pricing, packaging, WhatsApp ordering, and delivery across India.',
    lastUpdated: 'December 2026',
    faqs: [
      {
        question: 'Is Laxmi Oil Mill groundnut oil cold-pressed or refined?',
        answer:
          'Neither. Our oil is Double Filtered Groundnut Oil extracted using our traditional expeller mill system and filtered twice naturally. It is NOT refined, NOT cold-pressed, NOT organic, and contains zero chemical refining agents or preservatives.',
      },
      {
        question: 'Why is your oil priced at ₹280/KG when some stores charge ₹400–₹450?',
        answer:
          'We buy quality groundnuts in bulk wholesale quantities and operate a long-established, low-maintenance expeller oil mill at Gangadhara X Road (20+ years). Lower crushing and maintenance costs allow us to pass honest, fair pricing directly to families and businesses without compromising purity.',
      },
      {
        question: 'Can I visit the mill and see the oil being made?',
        answer:
          'Yes. You are always welcome to visit Laxmi Oil Mill at Gangadhara X Road, Karimnagar, Telangana – 505445 while the mill is running, see the oil extraction directly, and pick up fresh groundnut oil straight from the mill.',
      },
      {
        question: 'What pack sizes are available?',
        answer:
          'We supply 8 pack options: 500ml Packet, 1 KG Packet, 1 Litre Bottle, 2 KG Packet, 2 Litre Bottle, 3 Litre Bottle, 5 Litre Handle Can, and 15 KG Wholesale Tin.',
      },
      {
        question: 'How do I place an order on this website?',
        answer:
          'Add your required packs to the bag, go to Checkout, enter your name, phone number, and delivery address, and tap to send your order enquiry directly on WhatsApp (+91 9032552003). We confirm availability, exact total, and delivery timeline directly on WhatsApp or call.',
      },
      {
        question: 'Do you offer home delivery and pan-India shipping?',
        answer:
          'Yes. Mill pickup is free at Gangadhara X Road. Local home delivery is available around Karimnagar, and bulk or outstation orders can be dispatched across India via trusted parcel or transport partners.',
      },
      {
        question: 'What is the shelf life and how should I store the oil?',
        answer:
          'Store in a cool, dry place away from direct sunlight and always close the cap tightly after use. Unopened sealed packs stay fresh best within 6 months of the packaging date printed on the sticker.',
      },
      {
        question: 'Do you take wholesale, hotel, or distributor orders?',
        answer:
          'Yes. We supply 15 KG tins and bulk quantities for hotels, caterers, kirana stores, and distributors across India. Reach out via WhatsApp at +91 9032552003 or our Wholesale page for bulk rates.',
      },
    ],
  },
  {
    slug: 'shipping',
    title: 'Shipping & Delivery Policy',
    shortTitle: 'Shipping Policy',
    eyebrow: 'Customer Care • Dispatch',
    summary:
      'Clear information on free mill pickup, Karimnagar local delivery, pan-India shipping, dispatch timelines, and safe packaging.',
    lastUpdated: 'December 2026',
    sections: [
      {
        heading: '1. Order Confirmation Before Dispatch',
        body: [
          'All orders placed through our website are submitted as WhatsApp order enquiries to +91 9032552003. Orders are scheduled for packing and dispatch only after our team confirms stock, final total (including any delivery charge), and your delivery address.',
        ],
      },
      {
        heading: '2. Delivery Options',
        body: ['We currently offer three convenient ways to receive your oil:'],
        bullets: [
          'Free Mill Pickup: Collect fresh oil directly from Laxmi Oil Mill, Gangadhara X Road, Karimnagar – 505445 at zero delivery charge.',
          'Local Home Delivery: Available in and around Karimnagar / Gangadhara. Delivery fee and same-day or next-day slot are confirmed over WhatsApp.',
          'Pan-India Shipping & Bulk Transport: Outstation orders (including 5L cans and 15 KG wholesale tins) are shipped through reliable courier or road transport partners. Freight charges depend on weight and destination pin code.',
        ],
      },
      {
        heading: '3. Dispatch & Estimated Delivery Timelines',
        body: [
          'We pack orders fresh directly at the mill after confirmation.',
        ],
        bullets: [
          'Mill Pickup: Ready as confirmed (typically same day during mill hours).',
          'Local Delivery (Karimnagar region): Usually within 1–2 business days.',
          'Telangana & Andhra Pradesh: Usually 2–4 business days after dispatch.',
          'Rest of India: Usually 4–7 business days depending on courier or transport service.',
        ],
      },
      {
        heading: '4. Delivery Fees & Free Shipping',
        body: [
          'Mill pickup is always free (₹0). For home delivery and outstation orders, applicable shipping or transport charges are clearly shared on WhatsApp before you finalize payment or dispatch. Local sample delivery fees start around ₹50 depending on distance.',
        ],
      },
      {
        heading: '5. Packaging Care & Address Accuracy',
        body: [
          'Every packet, bottle, handle can, and 15 KG tin is sealed and checked for leaks before leaving the mill. Please double-check your delivery address, landmark, and active phone number when sending your WhatsApp order enquiry. Delays caused by incorrect addresses or unreachable phone numbers are outside our control.',
        ],
      },
    ],
  },
  {
    slug: 'refund',
    title: 'Refund & Replacement Policy',
    shortTitle: 'Refund Policy',
    eyebrow: 'Customer Care • Returns',
    summary:
      'Fair and hygienic replacement and refund guidelines for edible oil orders handled directly by our mill team.',
    lastUpdated: 'December 2026',
    sections: [
      {
        heading: '1. Edible Oil Safety & Hygiene',
        body: [
          'Because groundnut oil is a consumable food product, opened, used, or tampered packets, bottles, cans, or tins cannot be returned or resold for health and safety reasons.',
        ],
      },
      {
        heading: '2. When You Are Eligible for a Replacement or Refund',
        body: ['We will gladly replace the affected item or issue a fair refund if:'],
        bullets: [
          'You received a wrong pack size or quantity compared to your confirmed WhatsApp order.',
          'The seal arrived broken or the container leaked/damaged during transit.',
          'There is a verified packaging or quality concern reported promptly after delivery.',
        ],
      },
      {
        heading: '3. How to Report an Issue',
        body: [
          'Please contact us within 48 hours of delivery on WhatsApp (+91 9032552003) or call (+91 9032552003 / +91 9949505678) with:',
        ],
        bullets: [
          'Your order details and delivery date.',
          'Clear photos or a short unboxing video showing the outer box, seal, and damage/leakage.',
        ],
      },
      {
        heading: '4. Resolution & Refund Timeline',
        body: [
          'Once our team verifies the issue, we will offer a fresh replacement or a full/partial refund for the affected item via UPI or bank transfer as agreed on WhatsApp. Approved refunds are typically processed within 3–7 business days.',
        ],
      },
      {
        heading: '5. Non-Eligible Cases',
        body: [
          'Natural aroma, mild seasonal colour variation, or minor settlement at the bottom of unrefined double-filtered groundnut oil are normal characteristics of pure oil and do not qualify as defects. Requests made after opening/using the product without a transit or quality issue cannot be refunded.',
        ],
      },
    ],
  },
  {
    slug: 'cancellation',
    title: 'Cancellation Policy',
    shortTitle: 'Cancellation Policy',
    eyebrow: 'Customer Care • Orders',
    summary:
      'Simple, hassle-free cancellation rules for retail, family, and wholesale groundnut oil orders.',
    lastUpdated: 'December 2026',
    sections: [
      {
        heading: '1. Before Dispatch',
        body: [
          'You can cancel or modify your order (pack size, quantity, or delivery address) at no charge anytime before it is packed and handed over for delivery or courier dispatch. Simply message us on WhatsApp at +91 9032552003 or call us immediately.',
        ],
      },
      {
        heading: '2. After Dispatch',
        body: [
          'Once an order has been dispatched with a delivery person, courier, or transport service, it cannot be cancelled free of cost. If a dispatched order is refused at delivery without a valid damage issue, any two-way shipping or handling charges may apply.',
        ],
      },
      {
        heading: '3. Wholesale & Bulk Orders',
        body: [
          'For large custom orders (multiple 15 KG tins or distributor shipments), please inform us as early as possible before fresh crushing/packing begins so we can adjust your order smoothly.',
        ],
      },
      {
        heading: '4. Mill-Initiated Cancellations',
        body: [
          'In rare situations such as temporary stock unavailability, non-serviceable delivery pin codes, or inability to reach your phone number for confirmation, Laxmi Oil Mill may cancel the enquiry/order and inform you promptly. Any advance amount received for a cancelled order will be refunded in full.',
        ],
      },
    ],
  },
  {
    slug: 'privacy',
    title: 'Privacy Policy',
    shortTitle: 'Privacy Policy',
    eyebrow: 'Customer Care • Data Protection',
    summary:
      'How we respect your personal details — with zero hidden databases, zero third-party ad selling, and direct WhatsApp ordering.',
    lastUpdated: 'December 2026',
    sections: [
      {
        heading: '1. Zero-Backend, WhatsApp-Direct Ordering',
        body: [
          'This website is designed to be simple and transparent. When you fill in your name, phone number, email (optional), or delivery address on our Checkout page, our website formats your order details into a WhatsApp message directly on your device so you can send it to our official number (+91 9032552003).',
          'We do not store customer accounts, passwords, or payment card details on this website.',
        ],
      },
      {
        heading: '2. Local Cart Storage',
        body: [
          'Your shopping bag items may be temporarily saved in your own browser storage (localStorage) solely so your selected packs stay in the bag while you browse pages. You can clear this anytime by clearing your browser data or removing items from your bag.',
        ],
      },
      {
        heading: '3. How We Use Information You Share on WhatsApp or Phone',
        body: ['Information you choose to send us via WhatsApp, phone, or email is used only to:'],
        bullets: [
          'Confirm product availability, pack sizes, and delivery charges.',
          'Coordinate home delivery, mill pickup, or transport dispatch.',
          'Provide customer support, order updates, and wholesale quotes.',
        ],
      },
      {
        heading: '4. No Selling or Sharing of Personal Data',
        body: [
          'We never sell, rent, or trade your phone number, address, or enquiry details to marketers or unrelated third parties. We share only the necessary delivery details (name, phone, address) with courier or transport partners strictly to deliver your order.',
        ],
      },
      {
        heading: '5. Third-Party Links',
        body: [
          'Our website includes helpful external links such as Google Maps (for mill directions) and WhatsApp (for order enquiries). Once you leave our site, those platforms operate under their own privacy policies.',
        ],
      },
      {
        heading: '6. Contact for Privacy Questions',
        body: [
          'If you have any questions about your contact details or want us to delete a past WhatsApp enquiry record, email us at india99495@gmail.com or reach us on WhatsApp at +91 9032552003.',
        ],
      },
    ],
  },
  {
    slug: 'terms',
    title: 'Terms of Service',
    shortTitle: 'Terms of Service',
    eyebrow: 'Customer Care • Legal',
    summary:
      'Standard terms governing the use of the Laxmi Oil Mill website, product information, pricing, and WhatsApp order enquiries.',
    lastUpdated: 'December 2026',
    sections: [
      {
        heading: '1. About Laxmi Oil Mill',
        body: [
          'This website is operated by Laxmi Oil Mill (లక్ష్మీ ఆయిల్ మిల్), located at Gangadhara X Road, Karimnagar, Telangana – 505445, India. By browsing this site or submitting an order enquiry, you agree to these Terms of Service.',
        ],
      },
      {
        heading: '2. Honest Product Representation',
        body: [
          'Our primary product is Double Filtered Groundnut Oil. It is NOT chemically refined, NOT cold-pressed, and NOT marketed as certified organic. Product photos show authentic Laxmi Oil Mill packaging and stickers; minor visual differences in natural oil shade, cap tint, or batch print details may occur across fresh production runs.',
        ],
      },
      {
        heading: '3. Pricing & Order Enquiries',
        body: [
          'All prices shown on the website (such as ₹140 for 500ml and ₹280 for 1 Litre / 1 KG) are indicative retail prices in Indian Rupees (₹). Submitting a bag on WhatsApp is an order enquiry, not a binding automated contract. Final payable total — including any delivery, courier, or wholesale bulk adjustments — is confirmed directly by our team before dispatch.',
          'We reserve the right to update retail or wholesale prices when raw groundnut market rates change.',
        ],
      },
      {
        heading: '4. Payments',
        body: [
          'We do not collect online card or Razorpay payments directly on this website. Payment method (such as cash on mill pickup, cash on delivery where available, or direct UPI/bank transfer) is mutually confirmed on WhatsApp or call.',
        ],
      },
      {
        heading: '5. Acceptable Website Use',
        body: [
          'You agree not to misuse this website, copy original Laxmi Oil Mill brand artwork/stickers/content for deceptive resale, or submit false/spam order enquiries.',
        ],
      },
      {
        heading: '6. Limitation of Liability',
        body: [
          'While we take strong care to keep all website information accurate and our oil pure and freshly packed, Laxmi Oil Mill is not liable for indirect losses arising from courier delays beyond our control, improper storage by the customer after delivery, or typographical errors corrected prior to order confirmation.',
        ],
      },
      {
        heading: '7. Governing Law & Jurisdiction',
        body: [
          'These terms are governed by the laws of India. Any disputes arising from orders or use of this website shall fall under the jurisdiction of the competent courts in Karimnagar, Telangana.',
        ],
      },
    ],
  },
  {
    slug: 'purity',
    title: 'Purity & Mill Transparency',
    shortTitle: 'Purity & Mill Guarantee',
    eyebrow: 'Quality • Transparency',
    summary:
      'Our honest, open-door commitment: Double Filtered Groundnut Oil made with zero refining chemicals — inspect our running mill anytime.',
    lastUpdated: 'December 2026',
    sections: [
      {
        heading: '1. Straightforward Classification',
        body: [
          'We believe customers deserve facts, not marketing trends. Every pack from Laxmi Oil Mill is:',
        ],
        bullets: [
          '100% Double Filtered Groundnut Oil extracted from wholesale-sourced groundnuts.',
          'Zero chemical refining — no harsh solvents, bleaches, or artificial preservatives.',
          'NOT Cold-Pressed / Wood-Pressed and NOT Certified Organic — we proudly use proven, low-maintenance expeller mill extraction to deliver pure oil at a fair ₹280/KG.',
        ],
      },
      {
        heading: '2. Open-Door Mill Verification',
        body: [
          'You do not have to rely only on online claims. Any household customer, retailer, or wholesale buyer is welcome to visit Laxmi Oil Mill at Gangadhara X Road, Karimnagar while the mill is running to see the process first-hand and purchase fresh oil directly.',
        ],
      },
      {
        heading: '3. Authentic Packaging & Batch Details',
        body: [
          'All genuine Laxmi Oil Mill packs carry our original sticker displaying net quantity, mill address (Gangadhara X Road, Karimnagar, Telangana – 505445), batch number, manufacturing/packing date, best-before period, and contact numbers (+91 9032552003 / +91 9949505678).',
        ],
      },
      {
        heading: '4. Storage Recommendation',
        body: [
          'Keep tightly sealed in a cool, dry place away from heat and moisture. Consume best within 6 months of packaging for peak natural groundnut aroma and freshness.',
        ],
      },
    ],
  },
];

export function getPolicyBySlug(slug: string): PolicyDoc | undefined {
  return POLICY_DOCS.find((doc) => doc.slug === slug);
}
