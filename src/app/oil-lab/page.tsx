'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { MoveHorizontal, Rotate3d, Sparkles } from 'lucide-react';
import { Reveal } from '@/components/motion/Reveal';

const InteractiveBottleViewer = dynamic(
  () => import('@/components/three/InteractiveBottleViewer'),
  { ssr: false }
);

export default function OilLabPage() {
  const [slider, setSlider] = useState(50);

  return (
    <div className="min-h-screen bg-[#FBF6EC] text-[#2A1A10] pt-32 pb-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <Reveal className="max-w-3xl">
          <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-crimson-600">
            Interactive Inspection
          </p>
          <h1 className="mt-4 font-display text-5xl sm:text-6xl font-semibold tracking-tight">
            Groundnut-to-Oil <em className="italic text-gold-shimmer">Transparency Lab</em>
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[#5C402D]">
            Drag the comparison slider to witness raw groundnut kernels transformed into luminous double-filtered oil, and rotate our 3D vessel to inspect the golden clarity from every angle.
          </p>
        </Reveal>

        {/* Before / After Slider */}
        <Reveal className="mt-14">
          <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] border border-gold-400/25 shadow-[0_20px_50px_-20px_rgba(61,40,24,0.16)] select-none">
            <div className="relative aspect-[16/9] w-full">
              {/* After: Golden Oil */}
              <Image
                src="/images/gallery/closeup-oil.jpg"
                alt="Double filtered golden groundnut oil"
                fill
                className="object-cover"
              />
              {/* Before: Raw Groundnuts clipped */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - slider}% 0 0)` }}
              >
                <Image
                  src="/images/gallery/groundnuts.jpg"
                  alt="Raw groundnut kernels"
                  fill
                  className="object-cover"
                />
              </div>

              {/* Divider handle */}
              <div
                className="pointer-events-none absolute inset-y-0 w-[2px] bg-gold-200 shadow-[0_0_20px_rgba(245,223,156,0.9)]"
                style={{ left: `${slider}%` }}
              >
                <div className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-gold-200 bg-[#FBF6EC]/90 text-crimson-700 shadow-gold">
                  <MoveHorizontal className="h-5 w-5" />
                </div>
              </div>

              {/* Labels */}
              <span className="absolute left-4 top-4 rounded-full bg-ivory-50/90 px-4 py-1.5 text-xs font-semibold text-crimson-700 backdrop-blur-md border border-gold-400/25">
                Before: Raw Groundnuts
              </span>
              <span className="absolute right-4 top-4 rounded-full bg-ivory-50/90 px-4 py-1.5 text-xs font-semibold text-crimson-700 backdrop-blur-md border border-gold-400/25">
                After: Double Filtered Oil
              </span>

              {/* Accessible Range Input */}
              <input
                type="range"
                min={0}
                max={100}
                value={slider}
                onChange={(e) => setSlider(Number(e.target.value))}
                aria-label="Compare raw groundnuts and filtered groundnut oil"
                className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
              />
            </div>
          </div>
        </Reveal>

        {/* 3D Interactive Viewer + Yield Breakdown */}
        <div className="mt-20 grid gap-10 lg:grid-cols-12 items-center">
          <Reveal className="lg:col-span-6">
            <div className="relative h-[480px] sm:h-[540px] overflow-hidden rounded-[2rem] border border-gold-400/35 bg-gradient-to-b from-[#FBF6EC] to-[#EFE3CC] shadow-[0_20px_50px_-20px_rgba(61,40,24,0.16)]">
              <div className="pointer-events-none absolute inset-0 m-auto h-72 w-72 rounded-full bg-gold-400/15 blur-[95px]" />
              <InteractiveBottleViewer />
              <div className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 inline-flex items-center gap-2 rounded-full border border-gold-400/25 bg-ivory-50/90 px-4 py-1.5 text-xs text-crimson-700 backdrop-blur-md">
                <Rotate3d className="h-3.5 w-3.5" />
                Live Golden Oil Ripple Simulation
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.28em] text-crimson-600">
              <Sparkles className="h-4 w-4" />
              Exact Mill Yield Breakdown
            </div>
            <h2 className="font-display text-4xl font-semibold leading-tight">
              3 KG Groundnuts Yield <br />
              <em className="italic text-gold-shimmer">Honest Golden Oil</em>
            </h2>
            <p className="text-sm leading-relaxed text-[#5C402D]">
              Natural groundnut kernels contain roughly 40%–45% extractable oil during gentle expeller pressing. The remaining nutritious oil cake is valued as cattle feed — keeping our oil rate honest and transparent.
            </p>

            <div className="space-y-5 pt-2">
              {[
                { label: 'Pure Double Filtered Groundnut Oil', value: '~1.2 – 1.35 KG (42%)', pct: 42 },
                { label: 'Natural Groundnut Oil Cake (Pindi)', value: '~1.65 – 1.8 KG (56%)', pct: 56 },
                { label: 'Moisture & Natural Filter Sediment', value: '~2%', pct: 6 },
              ].map((bar) => (
                <div key={bar.label}>
                  <div className="flex justify-between text-xs font-medium text-ivory-100 mb-2">
                    <span>{bar.label}</span>
                    <span className="text-crimson-600">{bar.value}</span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#EFE3CC]">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${bar.pct}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full rounded-full bg-crimson-600"
                    />
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
