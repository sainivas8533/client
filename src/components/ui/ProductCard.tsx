'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { MessageCircle, Plus, Sparkles } from 'lucide-react';
import { Product, buildWhatsAppUrl } from '@/data/site';
import { useStore } from '@/context/StoreContext';

export default function ProductCard({
  product,
  variant = 'light',
}: {
  product: Product;
  variant?: 'dark' | 'light';
}) {
  const { addItem, openCart } = useStore();
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || window.innerWidth < 1024) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 6, ry: x * 6 });
  };

  const handleLeave = () => setTilt({ rx: 0, ry: 0 });
  const isLight = variant === 'light';

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
      transition={{ type: 'spring', stiffness: 260, damping: 24 }}
      style={{ transformPerspective: 1000 }}
      className={`group relative flex flex-col overflow-hidden rounded-2xl sm:rounded-3xl border transition-all duration-300 ${
        isLight
          ? 'bg-ivory-50 border-obsidian-700/10 shadow-[0_14px_36px_-18px_rgba(61,40,24,0.16)] hover:border-gold-500/60 hover:shadow-[0_24px_54px_-18px_rgba(168,118,20,0.22)]'
          : 'bg-obsidian-800/65 border-gold-400/15 shadow-luxury-dark hover:border-gold-400/45 backdrop-blur-xl'
      }`}
    >
      {/* Image — compact square on mobile, tall portrait on laptop */}
      <div className="relative aspect-square sm:aspect-[4/5] w-full overflow-hidden bg-[#F4EAD7]">
        <Image
          src={product.image}
          alt={product.alt}
          fill
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2a1a10]/30 via-transparent to-transparent" />

        {product.badge && (
          <span className="absolute left-2 top-2 sm:left-3.5 sm:top-3.5 inline-flex items-center gap-1 rounded-full border border-gold-300/60 bg-[#fffdf8] px-2 py-0.5 sm:px-3 sm:py-1 text-[9.5px] sm:text-[11px] font-bold tracking-wide text-crimson-700 shadow-sm">
            <Sparkles className="h-2.5 w-2.5 sm:h-3 sm:w-3 text-gold-500" />
            {product.badge}
          </span>
        )}

        <span className="absolute right-2 bottom-2 sm:right-3.5 sm:bottom-3.5 rounded-full border border-gold-300/65 bg-[#fffdf8] px-2.5 py-0.5 sm:px-3.5 sm:py-1 font-display text-sm sm:text-lg font-bold text-obsidian-900 shadow-md">
          {product.priceText}
        </span>
      </div>

      {/* Body — compact mobile layout, generous desktop layout */}
      <div className="flex flex-1 flex-col p-3 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-1">
          <span className="text-[9.5px] sm:text-[11px] font-bold uppercase tracking-[0.14em] sm:tracking-[0.2em] text-gold-600">
            {product.packaging}
          </span>
          <span className="hidden sm:inline text-xs text-obsidian-600/80">
            {product.categoryLabel}
          </span>
        </div>

        <h3 className="mt-1 sm:mt-1.5 font-display text-base sm:text-xl lg:text-2xl font-semibold leading-snug text-obsidian-900">
          {product.size}
        </h3>

        <p className="mt-1.5 hidden sm:block flex-1 text-xs lg:text-sm leading-relaxed text-obsidian-700/80 line-clamp-2">
          {product.shortDesc}
        </p>

        <div className="mt-3 sm:mt-4 flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => {
              addItem(product, 1);
              openCart();
            }}
            className="flex flex-1 items-center justify-center gap-1 sm:gap-2 rounded-full bg-crimson-600 px-2.5 py-2 sm:px-4 sm:py-2.5 text-[11px] sm:text-xs lg:text-sm font-semibold text-ivory-50 shadow-sm transition hover:bg-crimson-700 active:scale-[0.97]"
          >
            <Plus className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            <span>Add</span>
            <span className="hidden sm:inline">to Bag</span>
          </button>

          <a
            href={buildWhatsAppUrl(
              `Hello Laxmi Oil Mill, I would like to order ${product.displayName} (${product.priceText}).`
            )}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Order ${product.size} on WhatsApp`}
            className="flex h-8 w-8 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full border border-obsidian-700/15 bg-ivory-100 text-[#1E7E46] transition hover:border-gold-500 hover:bg-gold-300/25"
          >
            <MessageCircle className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          </a>
        </div>
      </div>
    </motion.div>
  );
}
