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
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 7, ry: x * 7 });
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
      className={`group relative flex flex-col overflow-hidden rounded-3xl border transition-all duration-500 ${
        isLight
          ? 'bg-ivory-50 border-obsidian-700/10 shadow-[0_18px_46px_-20px_rgba(61,40,24,0.18)] hover:border-gold-500/60 hover:shadow-[0_26px_60px_-20px_rgba(168,118,20,0.24)]'
          : 'bg-obsidian-800/65 border-gold-400/15 shadow-luxury-dark hover:border-gold-400/45 backdrop-blur-xl'
      }`}
    >
      {/* Image */}
      <div className="relative aspect-[4/5] w-full overflow-hidden">
        <Image
          src={product.image}
          alt={product.alt}
          fill
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2a1a10]/30 via-transparent to-transparent" />

        {product.badge && (
          <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-gold-300/60 bg-ivory-50/90 px-3 py-1 text-[11px] font-semibold tracking-wider text-crimson-700 shadow-sm backdrop-blur-md">
            <Sparkles className="h-3 w-3 text-gold-500" />
            {product.badge}
          </span>
        )}

        <span className="absolute right-4 bottom-4 rounded-full border border-gold-300/65 bg-ivory-50/95 px-3.5 py-1.5 font-display text-lg font-semibold text-obsidian-900 shadow-md backdrop-blur-md">
          {product.priceText}
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold-600">
            {product.categoryLabel}
          </span>
          <span className="text-xs text-obsidian-600/80">{product.packaging}</span>
        </div>

        <h3 className="mt-2 font-display text-2xl font-semibold text-obsidian-900">
          {product.size} Pack
        </h3>

        <p className="mt-2 flex-1 text-sm leading-relaxed text-obsidian-700/80">
          {product.shortDesc}
        </p>

        <div className="mt-5 flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              addItem(product, 1);
              openCart();
            }}
            className="flex flex-1 items-center justify-center gap-2 rounded-full bg-crimson-600 px-4 py-3 text-xs sm:text-sm font-semibold text-ivory-50 shadow-[0_10px_22px_-8px_rgba(139,29,32,0.45)] transition hover:bg-crimson-700 active:scale-[0.98]"
          >
            <Plus className="h-4 w-4" />
            Add to Bag
          </button>

          <a
            href={buildWhatsAppUrl(
              `Hello Laxmi Oil Mill, I would like to order ${product.displayName} (${product.priceText}).`
            )}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Order ${product.size} on WhatsApp`}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-obsidian-700/15 bg-ivory-100 text-obsidian-800 transition hover:border-gold-500 hover:bg-gold-300/25"
          >
            <MessageCircle className="h-4 w-4" />
          </a>
        </div>
      </div>
    </motion.div>
  );
}
