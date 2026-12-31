'use client';

import React, { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Calculator,
  Check,
  ChevronDown,
  FlaskConical,
  MapPin,
  MessageCircle,
  Package,
  Phone,
  Play,
  ShieldCheck,
  Truck,
  Users,
} from 'lucide-react';
import {
  BUSINESS,
  FAQS,
  MILL_REEL_SLIDES,
  PACKAGING,
  PRODUCTS,
  buildWhatsAppUrl,
} from '@/data/site';
import { useStore } from '@/context/StoreContext';
import { Reveal } from '@/components/motion/Reveal';
import ProductCard from '@/components/ui/ProductCard';
import MillVideoModal from '@/components/home/MillVideoModal';

const MoltenGoldShaderBg = dynamic(
  () => import('@/components/three/MoltenGoldShaderBg'),
  { ssr: false }
);

const MARQUEE_ITEMS = [
  'Double Filtered Groundnut Oil',
  '20 Years in Karimnagar',
  'Zero Chemical Refining',
  'Bottles • Cans • Tins • Pouches',
  'Free Mill Pickup',
  'Pan-India Dispatch',
];

export default function HomeExperience() {
  const { lang, products } = useStore();
  const [reelIndex, setReelIndex] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [videoOpen, setVideoOpen] = useState(false);
  const [heroTilt, setHeroTilt] = useState({ rx: 0, ry: 0 });

  useEffect(() => {
    const id = window.setInterval(() => {
      setReelIndex((prev) => (prev + 1) % MILL_REEL_SLIDES.length);
    }, 4500);
    return () => window.clearInterval(id);
  }, []);

  const currentSlide = MILL_REEL_SLIDES[reelIndex];

  return (
    <div className="overflow-hidden bg-[#FBF6EC] text-[#2A1A10]">
      {/* ================================================================
          HERO — SUNLIT IVORY, HONEY GOLD & REAL OIL POUR
          ================================================================ */}
      <section className="relative min-h-[auto] lg:min-h-[100svh] w-full overflow-hidden bg-[#FBF6EC] pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-20 flex items-center">
        {/* Live GLSL sunlit champagne & honey-gold silk shader backdrop */}
        <MoltenGoldShaderBg className="opacity-90" />
        <div className="grain-overlay absolute inset-0" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 sm:h-28 bg-gradient-to-t from-[#FBF6EC] to-transparent" />

        <div className="relative z-10 mx-auto w-full max-w-[1340px] px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 sm:gap-10 lg:gap-12 lg:grid-cols-12">
            {/* Editorial Copy */}
            <div className="lg:col-span-6">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="inline-flex items-center gap-2 rounded-full border border-gold-400/50 bg-ivory-50/85 px-3 py-1 sm:px-4 sm:py-1.5 shadow-sm backdrop-blur-md"
              >
                <span className="h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-crimson-600 shadow-[0_0_8px_rgba(139,29,32,0.5)]" />
                <span className="text-[9.5px] sm:text-[11px] font-bold uppercase tracking-[0.18em] sm:tracking-[0.22em] text-crimson-700">
                  {lang === 'te'
                    ? '20 ఏళ్ల వేరుశనగ నూనె తయారీ అనుభవం'
                    : '20 Years of Groundnut Oil Heritage'}
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="mt-4 sm:mt-6 font-display text-[2.25rem] sm:text-5xl lg:text-[4.85rem] font-semibold leading-[1.06] sm:leading-[1.03] tracking-tight text-[#2A1A10]"
              >
                {lang === 'te' ? (
                  <>
                    స్వచ్ఛమైన <br />
                    <span className="italic text-gold-shimmer font-telugu">
                      లక్ష్మీ ఆయిల్ మిల్
                    </span>
                    <br />
                    వేరుశనగ నూనె.
                  </>
                ) : (
                  <>
                    Liquid Gold, <br />
                    <span className="italic text-gold-shimmer">
                      Double Filtered
                    </span>
                    <br />
                    Groundnut Oil.
                  </>
                )}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-[#4F3524]/90"
              >
                {lang === 'te'
                  ? 'గంగాధర ఎక్స్ రోడ్, కరీంనగర్‌లో మా 20 ఏళ్ల ఆయిల్ మిల్‌లో తాజాగా ఆడించి, కెమికల్స్ లేకుండా ఫిల్టర్ చేసిన స్వచ్ఛమైన వేరుశనగ నూనె.'
                  : 'Freshly expeller-crushed and cloth-plate filtered at Gangadhara X Road, Karimnagar. Zero refining chemicals — visit our running mill anytime to watch it pressed live.'}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="mt-9 flex flex-wrap items-center gap-4"
              >
                <Link
                  href="/products"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-crimson-600 px-7 py-4 text-sm font-bold text-ivory-50 shadow-[0_14px_30px_-10px_rgba(139,29,32,0.5)] transition duration-300 hover:bg-crimson-700 active:scale-[0.98]"
                >
                  Explore Collection
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>

                <a
                  href={buildWhatsAppUrl(
                    'Hello Laxmi Oil Mill, I would like to enquire about Double Filtered Groundnut Oil.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-full border border-[#2A1A10]/20 bg-ivory-50/85 px-7 py-4 text-sm font-semibold text-[#2A1A10] shadow-sm backdrop-blur-md transition hover:border-gold-500 hover:bg-gold-300/20"
                >
                  <MessageCircle className="h-4 w-4 text-[#1E7E46]" />
                  Order on WhatsApp
                </a>
              </motion.div>

              {/* Editorial Stats */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="mt-7 sm:mt-11 grid max-w-md sm:max-w-lg grid-cols-3 gap-3 sm:gap-6 border-t border-gold-500/30 pt-5 sm:pt-7"
              >
                <div>
                  <p className="font-display text-2xl sm:text-4xl font-semibold text-crimson-700">
                    20+
                  </p>
                  <p className="mt-0.5 text-[9.5px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[#6B4A33]">
                    Years Legacy
                  </p>
                </div>
                <div>
                  <p className="font-display text-2xl sm:text-4xl font-semibold text-crimson-700">
                    ₹140
                  </p>
                  <p className="mt-0.5 text-[9.5px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[#6B4A33]">
                    500ml Packet
                  </p>
                </div>
                <div>
                  <p className="font-display text-2xl sm:text-4xl font-semibold text-crimson-700">
                    08
                  </p>
                  <p className="mt-0.5 text-[9.5px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[#6B4A33]">
                    Pack Options
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Photorealistic Oil-Pour Hero Stage with 3D Depth & Live Sheen */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.05, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width - 0.5;
                const y = (e.clientY - rect.top) / rect.height - 0.5;
                setHeroTilt({ rx: -y * 6, ry: x * 6 });
              }}
              onMouseLeave={() => setHeroTilt({ rx: 0, ry: 0 })}
              className="relative lg:col-span-6"
            >
              <div className="pointer-events-none absolute -inset-4 rounded-[3rem] bg-gold-400/20 blur-[70px]" />

              <motion.div
                animate={{ rotateX: heroTilt.rx, rotateY: heroTilt.ry }}
                transition={{ type: 'spring', stiffness: 180, damping: 24 }}
                style={{ transformPerspective: 1200 }}
                className="relative aspect-[4/3] sm:aspect-[5/4] w-full overflow-hidden rounded-[2.2rem] border-2 border-ivory-50 bg-ivory-200 shadow-[0_32px_75px_-22px_rgba(61,40,24,0.35)]"
              >
                <motion.div
                  animate={{ scale: [1, 1.055, 1] }}
                  transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
                  className="relative h-full w-full"
                >
                  <Image
                    src="/images/gallery/hero.jpg"
                    alt="Crystal-clear golden double filtered groundnut oil pouring into a brass bowl"
                    fill
                    priority
                    className="object-cover"
                  />
                </motion.div>

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2a1a10]/45 via-transparent to-transparent" />

                {/* Subtle sunlit shimmer sweep */}
                <motion.div
                  animate={{ x: ['-120%', '220%'] }}
                  transition={{ duration: 6.5, repeat: Infinity, repeatDelay: 3.5, ease: 'easeInOut' }}
                  className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                />

                {/* Bottom Overlay Bar — solid crisp ivory pills, zero transparency bug */}
                <div className="absolute inset-x-4 bottom-4 z-10 flex flex-wrap items-end justify-between gap-3">
                  {/* Real Mill Video Trigger */}
                  <button
                    type="button"
                    onClick={() => setVideoOpen(true)}
                    className="group inline-flex items-center gap-2.5 rounded-full border border-[#d8a632]/50 bg-[#fffdf8] px-4 py-2 text-xs font-bold tracking-wide text-[#2a1a10] shadow-xl transition hover:scale-[1.02] hover:bg-white"
                  >
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#8b1d20] text-[#fffdf8] transition group-hover:scale-105">
                      <Play className="h-3 w-3 fill-current ml-0.5" />
                    </span>
                    <span className="whitespace-nowrap">Watch Mill Video</span>
                  </button>

                  {/* Clickable Location Pill — opens Google Maps directly */}
                  <motion.a
                    href={BUSINESS.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.65, duration: 0.7 }}
                    className="group hidden sm:flex items-center gap-2.5 rounded-2xl border border-[#d8a632]/60 bg-[#fffdf8] px-4 py-2 shadow-xl transition hover:scale-[1.02] hover:border-[#8b1d20]"
                    title="Open Laxmi Oil Mill on Google Maps"
                  >
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#fbf1d1] text-[#8b1d20] border border-[#d8a632]/45 transition group-hover:bg-[#8b1d20] group-hover:text-white">
                      <MapPin className="h-4 w-4" />
                    </div>
                    <div className="leading-tight">
                      <p className="text-xs font-bold text-[#2a1a10] whitespace-nowrap">
                        Karimnagar, Telangana
                      </p>
                      <p className="text-[10.5px] font-medium text-[#6b4a33] whitespace-nowrap group-hover:text-[#8b1d20]">
                        Tap for Google Maps →
                      </p>
                    </div>
                  </motion.a>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ================================================================
          MARQUEE RIBBON — RICH KUMKUM CRIMSON & GOLD
          ================================================================ */}
      <div className="relative overflow-hidden bg-crimson-700 py-3.5 border-y border-gold-400/40">
        <div className="flex w-max animate-marquee items-center gap-10 whitespace-nowrap">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <div key={idx} className="flex items-center gap-10">
              <span className="font-display text-sm sm:text-base italic tracking-wide text-gold-200">
                {item}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-gold-300" />
            </div>
          ))}
        </div>
      </div>

      {/* ================================================================
          HERITAGE TRUST STRIP
          ================================================================ */}
      <section className="bg-[#F4EAD7] py-14 border-b border-obsidian-700/10">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: ShieldCheck, title: '20 Years Experience', sub: 'Dedicated Groundnut Oil Mill' },
            { icon: Package, title: '4 Packaging Formats', sub: 'Bottles, Cans, Tins & Pouches' },
            { icon: Users, title: 'Retail & Wholesale', sub: 'Distributor Enquiries Welcome' },
            { icon: Truck, title: 'Orders Across India', sub: 'Home Delivery & Free Mill Pickup' },
          ].map((item, idx) => (
            <Reveal key={item.title} delay={idx * 0.06}>
              <div className="group flex items-start gap-4 rounded-2xl border border-gold-400/25 bg-ivory-50 p-5 shadow-sm transition hover:border-gold-500/60 hover:shadow-md">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gold-300/30 text-crimson-700 transition group-hover:bg-crimson-600 group-hover:text-ivory-50">
                  <item.icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-obsidian-900">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#6B4A33]">{item.sub}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ================================================================
          SHOP BY COLLECTION
          ================================================================ */}
      <section className="bg-[#FBF6EC] py-14 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1320px] px-3.5 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col items-center text-center">
            <p className="text-[10.5px] sm:text-[11px] font-bold uppercase tracking-[0.26em] text-gold-600">
              Shop By Collection
            </p>
            <h2 className="mt-2 sm:mt-3 font-display text-2xl sm:text-4xl lg:text-6xl font-semibold tracking-tight text-obsidian-900">
              Crafted For <em className="italic text-crimson-600">Every Kitchen</em>
            </h2>
            <p className="mt-2.5 sm:mt-4 max-w-2xl text-xs sm:text-base text-[#5C402D]">
              Packets (500ml, 1 KG, 2 KG), bottles (1L, 2L), handle cans (5L), and bulk tins (15 KG).
            </p>
          </Reveal>

          <div className="mt-8 sm:mt-14 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
            {[
              { title: 'Oil Packets', sub: '500ml • 1 KG • 2 KG', href: '/products?cat=retail', img: '/images/products/500ml-packet.jpg' },
              { title: 'Bottles', sub: '1L • 2L • 3L Bottles', href: '/products?cat=retail', img: '/images/products/3l-bottle.jpg' },
              { title: 'Family Cans', sub: '5 Litre Handle Can', href: '/products?cat=family', img: '/images/products/5l-authentic.jpg' },
              { title: 'Wholesale Tin', sub: '15 KG Bulk Tin', href: '/products?cat=bulk', img: '/images/products/15kg-authentic.jpg' },
            ].map((col, idx) => (
              <Reveal key={col.title} delay={idx * 0.06}>
                <Link
                  href={col.href}
                  className="group relative block aspect-[3/4] sm:aspect-[4/5] overflow-hidden rounded-2xl sm:rounded-3xl border border-gold-400/20 shadow-[0_14px_38px_-18px_rgba(61,40,24,0.22)]"
                >
                  <Image
                    src={col.img}
                    alt={col.title}
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2a1a10]/90 via-[#2a1a10]/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-6 text-ivory-50">
                    <h3 className="font-display text-base sm:text-2xl font-semibold leading-tight">{col.title}</h3>
                    <p className="mt-0.5 sm:mt-1 text-[10.5px] sm:text-xs text-gold-200">{col.sub}</p>
                    <span className="mt-2 sm:mt-4 hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-ivory-50 group-hover:text-gold-200">
                      Explore
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          SIGNATURE 8-PACK PRODUCT SHOWCASE
          ================================================================ */}
      <section className="bg-[#F4EAD7] py-14 sm:py-24 lg:py-28 border-y border-gold-400/25">
        <div className="mx-auto max-w-[1320px] px-3.5 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col justify-between gap-4 sm:gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-[10.5px] sm:text-[11px] font-bold uppercase tracking-[0.26em] text-gold-600">
                Our Product Range
              </p>
              <h2 className="mt-2 sm:mt-3 font-display text-2xl sm:text-4xl lg:text-6xl font-semibold tracking-tight text-obsidian-900">
                Pure Oil <em className="italic text-crimson-600">in Eight Packs</em>
              </h2>
              <p className="mt-2.5 sm:mt-4 max-w-xl text-xs sm:text-base text-[#5C402D]">
                Pressed and double-filtered in our Karimnagar mill — packets, bottles, cans & 15 KG wholesale tins.
              </p>
            </div>
            <Link
              href="/products"
              className="inline-flex w-fit items-center gap-2 rounded-full border border-obsidian-700/20 bg-ivory-50 px-5 py-2.5 sm:px-6 sm:py-3 text-xs sm:text-sm font-semibold text-obsidian-900 shadow-sm transition hover:border-crimson-600 hover:text-crimson-700"
            >
              View Full Catalogue
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <div className="mt-8 sm:mt-14 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product, idx) => (
              <Reveal key={product.id} delay={idx * 0.04}>
                <ProductCard product={product} variant="light" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          INSIDE OUR 20-YEAR-OLD MILL
          ================================================================ */}
      <section className="bg-[#FBF6EC] py-24 sm:py-28">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2rem] border-2 border-ivory-50 shadow-[0_28px_65px_-22px_rgba(61,40,24,0.3)]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentSlide.src}
                    initial={{ opacity: 0, scale: 1.06 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                    className="relative h-full w-full"
                  >
                    <Image src={currentSlide.src} alt={currentSlide.label} fill className="object-cover" />
                  </motion.div>
                </AnimatePresence>

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2a1a10]/85 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6">
                  <div>
                    <p className="font-display text-xl sm:text-2xl font-semibold text-ivory-50">
                      {currentSlide.label}
                    </p>
                    <p className="text-xs text-gold-200">{currentSlide.sub}</p>
                  </div>
                  <div className="flex gap-2">
                    {MILL_REEL_SLIDES.map((_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setReelIndex(idx)}
                        aria-label={`View slide ${idx + 1}`}
                        className={`h-2 rounded-full transition-all duration-300 ${
                          idx === reelIndex ? 'w-7 bg-gold-300' : 'w-2 bg-ivory-50/45'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.12} className="lg:col-span-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-gold-600">
                Real Photos From Our Mill
              </p>
              <h2 className="mt-3 font-display text-4xl sm:text-5xl font-semibold leading-tight text-obsidian-900">
                Inside Our <em className="italic text-crimson-600">20-Year-Old Mill</em>
              </h2>
              <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#5C402D]">
                No stock factory claims — these are actual photographs of our groundnut kernels, expeller machine, and cloth plate filter press at Gangadhara X Road, Karimnagar.
              </p>

              <div className="mt-8 space-y-4">
                {[
                  { num: '01', title: 'Raw Groundnut Kernels', desc: 'Selected and stocked wholesale for honest yield and fair pricing.' },
                  { num: '02', title: 'Proven Expeller Extraction', desc: 'Extracted through our established oil mill system (since the 1950s tradition) — low maintenance, zero refining chemicals.' },
                  { num: '03', title: 'Cloth Plate Filter Press', desc: 'Double-filtered to golden clarity before packing into bottles, cans, tins & pouches.' },
                ].map((step) => (
                  <div
                    key={step.num}
                    className="flex items-start gap-4 rounded-2xl border border-gold-400/25 bg-ivory-50 p-4 shadow-sm"
                  >
                    <span className="font-display text-2xl font-semibold text-crimson-600">
                      {step.num}
                    </span>
                    <div>
                      <h3 className="font-semibold text-obsidian-900">{step.title}</h3>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#6B4A33]">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ================================================================
          KNOW YOUR OIL (AUTHENTIC OWNER MESSAGE)
          ================================================================ */}
      <section className="bg-[#EDE0C8] py-24 sm:py-28">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <div className="rounded-[2.5rem] border border-gold-400/35 bg-ivory-50 p-7 sm:p-12 lg:p-16 shadow-[0_24px_65px_-24px_rgba(61,40,24,0.2)]">
            <div className="grid gap-12 lg:grid-cols-12 items-center">
              <Reveal className="lg:col-span-7">
                <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-gold-600">
                  Honest Oil Information
                </p>
                <h2 className="mt-3 font-display text-4xl sm:text-5xl font-semibold leading-tight text-obsidian-900">
                  {lang === 'te' ? (
                    <>మీ నూనెను తెలుసుకోండి — <em className="italic text-crimson-600 font-telugu">లక్ష్మీ ఆయిల్ మిల్</em></>
                  ) : (
                    <>Know Your Oil — <em className="italic text-crimson-600">Honest & Transparent</em></>
                  )}
                </h2>
                <div className="mt-5 flex flex-wrap gap-2">
                  {[
                    'Double Filtered',
                    'NOT Refined',
                    'NOT Cold-Pressed',
                    'NOT Organic',
                    'Zero Chemical Refining',
                  ].map((pill) => (
                    <span
                      key={pill}
                      className="rounded-full border border-gold-400/45 bg-[#F4EAD7] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-crimson-700"
                    >
                      {pill}
                    </span>
                  ))}
                </div>
                <div className="mt-6 space-y-4 text-sm sm:text-base leading-relaxed text-[#4F3524]">
                  {lang === 'te' ? (
                    <>
                      <p className="font-telugu">
                        మాది ఆర్గానిక్ పల్లీలతో చేసినది కాదు, కోల్డ్ ప్రెస్ నూనె కూడా కాదు, మరియు కెమికల్ రిఫైనింగ్ కూడా కాదు. మేము 20 సంవత్సరాలుగా నడుపుతున్న మా ఆయిల్ మిల్‌లో ఎక్స్‌పెల్లర్ ద్వారా నూనె తీసి, సహజంగా డబుల్ ఫిల్టర్ చేసి అందిస్తున్నాము.
                      </p>
                      <p className="font-telugu">
                        మేము ట్రెండింగ్ పేర్లు అనుసరించము — పల్లీలను హోల్‌సేల్‌లో పెద్ద మొత్తంలో కొనుగోలు చేయడం, నిర్వహణ ఖర్చు తక్కువగా ఉండే సమర్థవంతమైన మిల్ సిస్టమ్ వల్ల మాకు <strong className="text-obsidian-900">కేజీ ₹280 (500ml ₹140)</strong> కే స్వచ్ఛమైన పల్లినూనె అందించడం సాధ్యమవుతోంది.
                      </p>
                      <p className="font-telugu">
                        మాటలను నమ్మాల్సిన అవసరం లేదు — ఎప్పుడు వీలైతే అప్పుడు గంగాధర ఎక్స్ రోడ్, కరీంనగర్‌లోని మా రన్నింగ్ మిల్‌కు వచ్చి మీ కళ్ళెదుటే ధారగా కారే పల్లినూనెను చూసి నిర్ణయం తీసుకోండి.
                      </p>
                    </>
                  ) : (
                    <>
                      <p>
                        We believe in complete honesty — we do not follow marketing trends. Our oil is <strong className="text-obsidian-900">Double Filtered Groundnut Oil</strong>: it is <strong className="text-obsidian-900">not chemically refined</strong>, <strong className="text-obsidian-900">not cold-pressed</strong>, and <strong className="text-obsidian-900">not organic</strong>. It is simply pure, natural groundnut oil extracted in an established expeller mill and plate-filtered with zero chemicals.
                      </p>
                      <p>
                        Every method in the market has its own cost. Because we buy graded groundnuts wholesale in bulk and run a reliable, <strong className="text-obsidian-900">low-maintenance mill system</strong> with strong oil yield, our milling cost stays low — allowing us to offer pure groundnut oil at a fair, transparent price of <strong className="text-obsidian-900">₹280 per KG (₹140 / 500ml)</strong>.
                      </p>
                      <p>
                        Oil mills like ours have served families since the 1950s. You never have to rely only on words — visit our running mill at Gangadhara X Road, Karimnagar anytime to see fresh groundnut oil flowing live and decide for yourself.
                      </p>
                    </>
                  )}
                </div>

                <div className="mt-8 flex flex-wrap gap-4">
                  <Link
                    href="/know-your-oil"
                    className="inline-flex items-center gap-2 rounded-full bg-crimson-600 px-6 py-3.5 text-sm font-semibold text-ivory-50 shadow-md transition hover:bg-crimson-700"
                  >
                    Read Full Process & Comparison
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-full border border-obsidian-700/20 px-6 py-3.5 text-sm font-semibold text-obsidian-900 transition hover:border-gold-500"
                  >
                    Visit Our Mill
                  </Link>
                </div>
              </Reveal>

              <Reveal delay={0.14} className="lg:col-span-5">
                <div className="rounded-[2rem] border border-gold-400/35 bg-gradient-to-br from-[#FBF6EC] to-[#F3E7CF] p-6 sm:p-7 shadow-[0_20px_50px_-22px_rgba(61,40,24,0.22)] space-y-5">
                  <div className="flex items-center justify-between border-b border-gold-400/30 pb-3.5">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-gold-600">
                        {lang === 'te' ? 'ధర & స్వచ్ఛత పోలిక' : 'Value Comparison'}
                      </p>
                      <h3 className="font-display text-2xl font-semibold text-obsidian-900">
                        {lang === 'te' ? 'ఒక చూపులో తేడా' : 'At a Glance'}
                      </h3>
                    </div>
                    <span className="rounded-full bg-crimson-600 px-3 py-1 text-[11px] font-bold text-ivory-50">
                      ₹280 / KG
                    </span>
                  </div>

                  {/* Clean comparison cards */}
                  <div className="space-y-3">
                    <div className="rounded-2xl border-2 border-crimson-600/35 bg-ivory-50 p-4 shadow-sm">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-bold text-obsidian-900">
                          Laxmi Oil Mill
                        </span>
                        <span className="font-display text-lg font-bold text-crimson-700">
                          ₹280 / KG
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[#5C402D]">
                        Double Filtered • Zero Refining Chemicals • Bulk Wholesale Sourcing
                      </p>
                    </div>

                    <div className="rounded-2xl border border-obsidian-700/10 bg-ivory-50/65 p-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-[#5C402D]">
                          Cold-Press / Wood-Press Shops
                        </span>
                        <span className="text-sm font-semibold text-[#6B4A33]">
                          ₹400 – ₹450
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[#6B4A33]">
                        Higher crushing & upkeep costs per KG
                      </p>
                    </div>

                    <div className="rounded-2xl border border-obsidian-700/10 bg-ivory-50/65 p-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-[#5C402D]">
                          Chemically Refined Oils
                        </span>
                        <span className="text-xs font-semibold uppercase tracking-wide text-amber-800">
                          Processed
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[#6B4A33]">
                        Solvent extracted, bleached & deodorized
                      </p>
                    </div>
                  </div>

                  {/* Mini authentic photo strip */}
                  <div className="grid grid-cols-3 gap-2.5 pt-1">
                    <div className="relative aspect-square overflow-hidden rounded-xl border border-gold-400/25">
                      <Image src="/images/gallery/real-3l-bottles.jpg" alt="Original 3L bottles" fill className="object-cover" />
                    </div>
                    <div className="relative aspect-square overflow-hidden rounded-xl border border-gold-400/25">
                      <Image src="/images/gallery/real-5l-cans.jpg" alt="Original 5L cans" fill className="object-cover" />
                    </div>
                    <div className="relative aspect-square overflow-hidden rounded-xl border border-gold-400/25">
                      <Image src="/images/gallery/real-1kg-pouches.jpg" alt="Original 1 KG pouches" fill className="object-cover" />
                    </div>
                  </div>

                  <p className="text-center text-[11px] font-medium text-[#5C402D]">
                    Real photos from Gangadhara X Road, Karimnagar • Visit anytime
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          INTERACTIVE TOOLS (LAB & PLANNER)
          ================================================================ */}
      <section className="bg-[#FBF6EC] py-24 sm:py-28">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <Reveal className="text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-gold-600">
              Interactive Mill Suite
            </p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-semibold text-obsidian-900">
              Inspect & Plan <em className="italic text-crimson-600">Your Order</em>
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-7 md:grid-cols-2">
            <Reveal>
              <Link
                href="/oil-lab"
                className="group flex h-full flex-col justify-between rounded-[2rem] border border-gold-400/35 bg-gradient-to-br from-ivory-50 to-[#F4EAD7] p-8 sm:p-10 shadow-sm transition hover:border-gold-500 hover:shadow-xl"
              >
                <div>
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gold-300/35 text-crimson-700 border border-gold-400/45">
                    <FlaskConical className="h-6 w-6" />
                  </div>
                  <h3 className="mt-6 font-display text-3xl font-semibold text-obsidian-900">
                    Groundnut-to-Oil Transparency Lab
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5C402D]">
                    Drag our Before/After slider, inspect the live golden oil ripple simulation, and view the exact 3 KG kernel yield breakdown.
                  </p>
                </div>
                <span className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-crimson-700">
                  Launch Transparency Lab
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </Reveal>

            <Reveal delay={0.1}>
              <Link
                href="/oil-planner"
                className="group flex h-full flex-col justify-between rounded-[2rem] border border-gold-400/35 bg-gradient-to-br from-ivory-50 to-[#F4EAD7] p-8 sm:p-10 shadow-sm transition hover:border-gold-500 hover:shadow-xl"
              >
                <div>
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gold-300/35 text-crimson-700 border border-gold-400/45">
                    <Calculator className="h-6 w-6" />
                  </div>
                  <h3 className="mt-6 font-display text-3xl font-semibold text-obsidian-900">
                    Smart Kitchen Oil & Savings Planner
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5C402D]">
                    Select your family size or monthly litres to calculate the ideal Laxmi Oil Mill pack combination and add it to your bag in one click.
                  </p>
                </div>
                <span className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-crimson-700">
                  Open Oil Planner
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ================================================================
          PACKAGING SHOWCASE
          ================================================================ */}
      <section className="bg-[#F4EAD7] py-14 sm:py-24 border-y border-gold-400/20">
        <div className="mx-auto max-w-[1320px] px-3.5 sm:px-6 lg:px-8">
          <Reveal className="text-center">
            <p className="text-[10.5px] sm:text-[11px] font-bold uppercase tracking-[0.26em] text-gold-600">
              Packaging Options
            </p>
            <h2 className="mt-2 sm:mt-3 font-display text-2xl sm:text-4xl lg:text-5xl font-semibold text-obsidian-900">
              Packaged For <em className="italic text-crimson-600">Every Requirement</em>
            </h2>
          </Reveal>

          <div className="mt-8 sm:mt-14 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
            {PACKAGING.map((pkg, idx) => (
              <Reveal key={pkg.name} delay={idx * 0.05}>
                <div className="overflow-hidden rounded-2xl sm:rounded-3xl border border-gold-400/25 bg-ivory-50 shadow-sm">
                  <div className="relative aspect-square sm:aspect-[4/3] overflow-hidden">
                    <Image src={pkg.image} alt={pkg.name} fill className="object-cover" />
                  </div>
                  <div className="p-3 sm:p-5">
                    <span className="text-[9.5px] sm:text-[11px] font-bold uppercase tracking-[0.14em] sm:tracking-[0.2em] text-gold-600">
                      {pkg.sizes}
                    </span>
                    <h3 className="mt-1 font-display text-base sm:text-2xl font-semibold text-obsidian-900">
                      {pkg.name}
                    </h3>
                    <p className="mt-1.5 hidden sm:block text-xs leading-relaxed text-[#5C402D]">{pkg.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          WHOLESALE & DISTRIBUTOR BANNER — RICH CRIMSON & GOLD
          ================================================================ */}
      <section className="bg-[#FBF6EC] py-20">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#7E161B] via-[#5E1114] to-[#3B1E11] p-9 sm:p-14 text-ivory-50 shadow-[0_28px_70px_-24px_rgba(94,17,20,0.45)]">
              <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-gold-400/25 blur-[85px]" />

              <div className="relative grid gap-10 lg:grid-cols-12 items-center">
                <div className="lg:col-span-8">
                  <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-gold-300">
                    Wholesale & Distribution
                  </p>
                  <h2 className="mt-3 font-display text-4xl sm:text-5xl font-semibold">
                    Looking to Stock Laxmi Oil Mill?
                  </h2>
                  <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-ivory-100/85">
                    We supply filtered groundnut oil in packets, bottles, cans, and 15 KG bulk tins for retailers, hotels, and distributors across India.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2.5">
                    {['500ml – 15 KG', 'Bulk Supply Rates', 'Distributor Partnerships', 'Pan-India Dispatch'].map((p) => (
                      <span
                        key={p}
                        className="inline-flex items-center gap-1.5 rounded-full border border-gold-300/35 bg-black/20 px-3.5 py-1.5 text-xs font-medium text-gold-200"
                      >
                        <Check className="h-3.5 w-3.5" />
                        {p}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-4 flex flex-col gap-3">
                  <Link
                    href="/wholesale"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-gold-300 px-6 py-4 text-sm font-bold text-obsidian-950 shadow-lg transition hover:bg-gold-200"
                  >
                    Submit Wholesale Enquiry
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a
                    href={buildWhatsAppUrl('Hello Laxmi Oil Mill, I am interested in wholesale or distributor supply.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-ivory-50/35 px-6 py-4 text-sm font-semibold text-ivory-50 transition hover:bg-ivory-50/10"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Chat on WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================================================================
          FAQ ACCORDION
          ================================================================ */}
      <section className="bg-[#F4EAD7] py-24 border-t border-gold-400/20">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <Reveal className="text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-gold-600">
              Common Questions
            </p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-semibold text-obsidian-900">
              Frequently Asked <em className="italic text-crimson-600">Questions</em>
            </h2>
          </Reveal>

          <div className="mt-12 space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="overflow-hidden rounded-2xl border border-gold-400/30 bg-ivory-50 shadow-sm"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="font-display text-lg sm:text-xl font-medium text-obsidian-900">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-crimson-600 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <p className="px-6 pb-5 text-sm leading-relaxed text-[#5C402D]">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================
          FINAL CALL TO ACTION
          ================================================================ */}
      <section className="bg-[#FBF6EC] py-24 text-center">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <Reveal>
            <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-gold-600">
              Direct Customer Support
            </p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl lg:text-6xl font-semibold text-obsidian-900">
              Ready to Taste <em className="italic text-crimson-600">Pure Groundnut Oil?</em>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-sm sm:text-base text-[#5C402D]">
              Call us directly for retail orders, bulk rates, or directions to our running mill at Gangadhara X Road, Karimnagar.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <a
                href={`tel:${BUSINESS.phoneTel}`}
                className="inline-flex items-center gap-2 rounded-full bg-crimson-600 px-7 py-4 text-sm font-bold text-ivory-50 shadow-lg transition hover:bg-crimson-700"
              >
                <Phone className="h-4 w-4" />
                Call {BUSINESS.phoneDisplay}
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-obsidian-700/20 bg-ivory-50 px-7 py-4 text-sm font-semibold text-obsidian-900 transition hover:border-gold-500"
              >
                Contact & Directions
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Real Mill Video Cinema Reel Modal */}
      <MillVideoModal open={videoOpen} onClose={() => setVideoOpen(false)} />
    </div>
  );
}
