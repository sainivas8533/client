'use client';

import React, { Suspense, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { ShieldCheck, Sparkles, Truck } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { Reveal } from '@/components/motion/Reveal';
import ProductCard from '@/components/ui/ProductCard';

const TABS = [
  { id: 'all', label: 'All Packs (8)' },
  { id: 'retail', label: 'Retail Packs' },
  { id: 'family', label: 'Family Packs' },
  { id: 'bulk', label: '15 KG Tin' },
] as const;

function ProductsContent() {
  const { products } = useStore();
  const params = useSearchParams();
  const initialCat = params.get('cat') || 'all';
  const [active, setActive] = useState<string>(
    ['all', 'retail', 'family', 'bulk'].includes(initialCat) ? initialCat : 'all'
  );

  const filtered = useMemo(
    () => (active === 'all' ? products : products.filter((p) => p.category === active)),
    [active, products]
  );

  return (
    <div className="min-h-screen bg-[#FBF6EC] text-[#2A1A10] pt-24 sm:pt-32 pb-20 sm:pb-28">
      <div className="mx-auto max-w-[1320px] px-3.5 sm:px-6 lg:px-8">
        <Reveal className="max-w-3xl">
          <p className="text-[10.5px] sm:text-[11px] font-bold uppercase tracking-[0.26em] text-crimson-600">
            Direct From Karimnagar Mill
          </p>
          <h1 className="mt-2.5 sm:mt-4 font-display text-3xl sm:text-5xl lg:text-6xl font-semibold tracking-tight">
            Product <em className="italic text-gold-shimmer">Catalogue</em>
          </h1>
          <p className="mt-3 sm:mt-5 text-sm sm:text-base leading-relaxed text-[#5C402D]">
            Packets (500ml, 1 KG, 2 KG), bottles (1L, 2L), handle cans (5L), and bulk tins (15 KG). Based on ₹140 / 500ml (₹280 / 1L or 1 KG).
          </p>
        </Reveal>

        {/* Rate Highlights */}
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {[
            { icon: Sparkles, label: 'Base Mill Rate', val: '₹140 / 500ml' },
            { icon: ShieldCheck, label: 'Purity Guarantee', val: 'Zero Refining Chemicals' },
            { icon: Truck, label: 'Pickup & Delivery', val: 'Free Mill Pickup' },
          ].map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-3.5 rounded-2xl border border-gold-400/35 bg-ivory-50 px-5 py-4"
            >
              <item.icon className="h-5 w-5 text-crimson-600" />
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#6B4A33]">
                  {item.label}
                </p>
                <p className="font-semibold text-[#2A1A10]">{item.val}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Category Tabs */}
        <div className="mt-12 flex flex-wrap items-center gap-2.5">
          {TABS.map((tab) => {
            const isSelected = active === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActive(tab.id)}
                className={`relative rounded-full px-5 py-2.5 text-sm font-medium transition ${
                  isSelected
                    ? 'text-ivory-50'
                    : 'border border-gold-400/35 text-[#4F3524] hover:border-gold-400/50 hover:text-[#2A1A10]'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="catalog-tab-pill"
                    className="absolute inset-0 -z-0 rounded-full bg-crimson-600 shadow-gold"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Grid — sleek 2-col on mobile, 3-col on tablet, 4-col on desktop */}
        <div className="mt-7 sm:mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((product) => (
            <motion.div
              key={product.id}
              layout
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <ProductCard product={product} variant="light" />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FBF6EC] pt-36 text-center text-crimson-700">
          Loading catalogue...
        </div>
      }
    >
      <ProductsContent />
    </Suspense>
  );
}
