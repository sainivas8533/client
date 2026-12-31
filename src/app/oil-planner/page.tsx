'use client';

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import { Calculator, Check, Plus, Sparkles } from 'lucide-react';
import { PRODUCTS, formatINR } from '@/data/site';
import { useStore } from '@/context/StoreContext';
import { Reveal } from '@/components/motion/Reveal';

export default function OilPlannerPage() {
  const { addItem, openCart } = useStore();
  const [familySize, setFamilySize] = useState(4);
  const [cookingLevel, setCookingLevel] = useState<'light' | 'regular' | 'heavy'>('regular');

  const monthlyLitres = useMemo(() => {
    const perPerson = cookingLevel === 'light' ? 0.65 : cookingLevel === 'regular' ? 1.0 : 1.4;
    return Math.max(1, Math.round(familySize * perPerson * 2) / 2);
  }, [familySize, cookingLevel]);

  const recommendation = useMemo(() => {
    if (monthlyLitres >= 12) return { product: PRODUCTS.find((p) => p.id === '15kg')!, qty: 1 };
    if (monthlyLitres >= 4.5) return { product: PRODUCTS.find((p) => p.id === '5l-can')!, qty: monthlyLitres > 7.5 ? 2 : 1 };
    if (monthlyLitres >= 2) return { product: PRODUCTS.find((p) => p.id === '2kg-packet')!, qty: monthlyLitres > 3 ? 2 : 1 };
    return { product: PRODUCTS.find((p) => p.id === '1kg-packet')!, qty: Math.max(1, Math.ceil(monthlyLitres)) };
  }, [monthlyLitres]);

  const laxmiCost = recommendation.product.price * recommendation.qty;
  const typicalColdPressCost = Math.round(recommendation.product.litresEquivalent * recommendation.qty * 425);
  const savings = Math.max(0, typicalColdPressCost - laxmiCost);

  return (
    <div className="min-h-screen bg-[#FBF6EC] text-[#2A1A10] pt-32 pb-28">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <Reveal className="max-w-3xl">
          <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-crimson-600">
            Smart Kitchen Tool
          </p>
          <h1 className="mt-4 font-display text-5xl sm:text-6xl font-semibold tracking-tight">
            Kitchen Oil & <em className="italic text-gold-shimmer">Savings Planner</em>
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[#5C402D]">
            Tell us about your household and we will recommend the ideal Laxmi Oil Mill pack size with transparent pricing compared to typical ₹400–₹450/L cold-press shops.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-12 items-start">
          {/* Controls */}
          <Reveal className="lg:col-span-6 rounded-[2rem] border border-gold-400/35 bg-ivory-50 p-7 sm:p-9 space-y-8 shadow-[0_20px_50px_-20px_rgba(61,40,24,0.16)]">
            <div>
              <div className="flex items-center justify-between">
                <label className="font-display text-2xl font-semibold">
                  Household Members
                </label>
                <span className="rounded-full bg-crimson-600 px-4 py-1 text-sm font-bold text-ivory-50">
                  {familySize} {familySize === 1 ? 'Person' : 'People'}
                </span>
              </div>
              <input
                type="range"
                min={1}
                max={14}
                value={familySize}
                onChange={(e) => setFamilySize(Number(e.target.value))}
                className="mt-5 w-full accent-[#d8a632] cursor-pointer"
              />
              <div className="mt-2 flex justify-between text-[11px] text-[#6B4A33]">
                <span>1 Person</span>
                <span>Joint Family (14)</span>
              </div>
            </div>

            <div>
              <p className="font-display text-2xl font-semibold mb-4">
                Cooking Style
              </p>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: 'light', label: 'Light', sub: 'Daily curries' },
                  { id: 'regular', label: 'Regular', sub: 'Home + snacks' },
                  { id: 'heavy', label: 'Rich / Bulk', sub: 'Frequent frying' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setCookingLevel(opt.id as 'light' | 'regular' | 'heavy')}
                    className={`rounded-2xl border p-4 text-left transition ${
                      cookingLevel === opt.id
                        ? 'border-gold-300 bg-gold-400/15 text-[#2A1A10]'
                        : 'border-obsidian-700/10 bg-[#F4EAD7] text-[#5C402D] hover:border-gold-400/35'
                    }`}
                  >
                    <p className="font-semibold text-sm">{opt.label}</p>
                    <p className="mt-1 text-[11px] opacity-75">{opt.sub}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-obsidian-700/10 bg-[#F4EAD7] p-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Calculator className="h-5 w-5 text-crimson-600" />
                <span className="text-sm text-[#4F3524]">Estimated Monthly Need</span>
              </div>
              <span className="font-display text-2xl font-semibold text-crimson-700">
                {monthlyLitres} Litres
              </span>
            </div>
          </Reveal>

          {/* Recommendation */}
          <Reveal delay={0.1} className="lg:col-span-6 rounded-[2rem] border border-gold-400/30 bg-gradient-to-br from-ivory-50 to-[#F4EAD7] p-7 sm:p-9 shadow-[0_20px_50px_-20px_rgba(61,40,24,0.16)]">
            <div className="inline-flex items-center gap-2 rounded-full border border-gold-300/30 bg-gold-400/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-crimson-700">
              <Sparkles className="h-3.5 w-3.5" />
              Recommended Pack
            </div>

            <div className="mt-6 flex flex-col sm:flex-row gap-6 items-center">
              <div className="relative h-40 w-40 shrink-0 overflow-hidden rounded-2xl border border-gold-400/25">
                <Image
                  src={recommendation.product.image}
                  alt={recommendation.product.alt}
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <h2 className="font-display text-3xl font-semibold text-[#2A1A10]">
                  {recommendation.qty} × {recommendation.product.size}
                </h2>
                <p className="mt-1 text-sm text-crimson-700">
                  {recommendation.product.packaging} • Pure Double Filtered
                </p>
                <p className="mt-3 font-display text-4xl font-semibold text-crimson-700">
                  {formatINR(laxmiCost)}
                </p>
              </div>
            </div>

            <div className="gold-rule my-7" />

            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-[#5C402D]">
                <span>Typical cold-press shop (~₹425/L)</span>
                <span className="line-through">{formatINR(typicalColdPressCost)}</span>
              </div>
              <div className="flex justify-between font-semibold text-crimson-700">
                <span>Estimated monthly savings with Laxmi Oil Mill</span>
                <span>{formatINR(savings)} saved</span>
              </div>
            </div>

            <ul className="mt-6 space-y-2 text-xs text-[#5C402D]">
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-crimson-600" />
                Direct wholesale groundnut procurement = honest mill pricing
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-crimson-600" />
                Free mill pickup at Gangadhara X Road, Karimnagar
              </li>
            </ul>

            <button
              type="button"
              onClick={() => {
                addItem(recommendation.product, recommendation.qty);
                openCart();
              }}
              className="mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-crimson-600 px-6 py-4 text-sm font-bold text-ivory-50 shadow-gold transition hover:brightness-110"
            >
              <Plus className="h-4 w-4" />
              Add {recommendation.qty} × {recommendation.product.size} to Bag
            </button>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
