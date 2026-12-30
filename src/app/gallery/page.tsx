'use client';

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { Maximize2, X } from 'lucide-react';
import { GALLERY, GalleryItem } from '@/data/site';
import { Reveal } from '@/components/motion/Reveal';

const FILTERS = [
  { id: 'all', label: 'All Photos' },
  { id: 'mill', label: 'Real Mill' },
  { id: 'products', label: 'Products' },
  { id: 'packaging', label: 'Packaging' },
  { id: 'closeups', label: 'Close-Ups' },
] as const;

export default function GalleryPage() {
  const [filter, setFilter] = useState<string>('all');
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  const items = useMemo(
    () => (filter === 'all' ? GALLERY : GALLERY.filter((g) => g.category === filter)),
    [filter]
  );

  return (
    <div className="min-h-screen bg-[#FBF6EC] text-[#2A1A10] pt-32 pb-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <Reveal className="max-w-3xl">
          <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-crimson-600">
            Visual Archive
          </p>
          <h1 className="mt-4 font-display text-5xl sm:text-6xl font-semibold tracking-tight">
            Inside <em className="italic text-gold-shimmer">Laxmi Oil Mill</em>
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[#5C402D]">
            Real photographs from our running mill at Gangadhara X Road, Karimnagar alongside studio product portraits and original mill packaging.
          </p>
        </Reveal>

        {/* Filter Pills */}
        <div className="mt-10 flex flex-wrap gap-2.5">
          {FILTERS.map((f) => {
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`relative rounded-full px-5 py-2.5 text-sm font-medium transition ${
                  active
                    ? 'text-ivory-50'
                    : 'border border-gold-400/35 text-[#4F3524] hover:border-gold-400/50'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="gallery-filter-pill"
                    className="absolute inset-0 rounded-full bg-crimson-600 shadow-gold"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{f.label}</span>
              </button>
            );
          })}
        </div>

        {/* Masonry-style grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, idx) => (
            <Reveal key={item.id} delay={(idx % 3) * 0.06}>
              <button
                type="button"
                onClick={() => setSelected(item)}
                className="group relative block w-full overflow-hidden rounded-3xl border border-obsidian-700/10 bg-ivory-50 text-left shadow-[0_20px_50px_-20px_rgba(61,40,24,0.16)]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950/90 via-transparent to-transparent" />
                  <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#FBF6EC] text-crimson-700 opacity-0 backdrop-blur-md transition group-hover:opacity-100">
                    <Maximize2 className="h-4 w-4" />
                  </span>
                </div>
                <div className="p-5">
                  <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-crimson-600">
                    {item.categoryLabel}
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-semibold text-[#2A1A10]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#6B4A33]">{item.caption}</p>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full overflow-hidden rounded-3xl border border-gold-400/30 bg-[#FBF6EC] shadow-[0_20px_50px_-20px_rgba(61,40,24,0.16)]"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close lightbox"
                className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-ivory-50/90 text-ivory-100 border border-gold-400/30 hover:text-crimson-700"
              >
                <X className="h-5 w-5" />
              </button>
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src={selected.image}
                  alt={selected.title}
                  fill
                  className="object-contain bg-[#FBF6EC]"
                />
              </div>
              <div className="border-t border-obsidian-700/10 p-6">
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-crimson-600">
                  {selected.categoryLabel}
                </p>
                <h2 className="mt-1 font-display text-2xl font-semibold text-[#2A1A10]">
                  {selected.title}
                </h2>
                <p className="mt-1 text-sm text-[#5C402D]">{selected.caption}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
