'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { buildWhatsAppUrl, formatINR } from '@/data/site';

export default function CartDrawer() {
  const { items, isOpen, closeCart, subtotal, updateQty, removeItem, clearCart } = useStore();

  const whatsappMessage = (() => {
    const lines = [
      'Hello Laxmi Oil Mill, I would like to place an order:',
      '',
      ...items.map(
        (i) =>
          `• ${i.product.displayName} × ${i.quantity} = ${formatINR(i.product.price * i.quantity)}`
      ),
      '',
      `Subtotal: ${formatINR(subtotal)}`,
      '(Please confirm delivery charges or free mill pickup timing.)',
    ];
    return lines.join('\n');
  })();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 z-[70] bg-obsidian-950/45 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            className="fixed right-0 top-0 bottom-0 z-[80] flex w-full max-w-md flex-col bg-ivory-50 border-l border-gold-400/30 text-obsidian-900 shadow-2xl"
            aria-label="Order bag"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-obsidian-700/10 bg-ivory-100 px-6 py-5">
              <div className="flex items-center gap-3">
                <ShoppingBag className="h-5 w-5 text-crimson-600" />
                <div>
                  <h2 className="font-display text-xl font-semibold">Your Order Bag</h2>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-gold-600 font-semibold">
                    Direct From Mill
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeCart}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-obsidian-700/15 text-obsidian-800 transition hover:bg-gold-300/20"
                aria-label="Close bag"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-gold-400/35 bg-ivory-200 text-crimson-600">
                    <ShoppingBag className="h-7 w-7" />
                  </div>
                  <p className="font-display text-2xl text-obsidian-900">Your bag is empty</p>
                  <p className="mt-2 max-w-xs text-sm text-obsidian-600">
                    Explore pure double-filtered groundnut oil packs from 500ml bottles to 15 KG tins.
                  </p>
                  <Link
                    href="/products"
                    onClick={closeCart}
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-crimson-600 px-6 py-3 text-sm font-semibold text-ivory-50 shadow-md hover:bg-crimson-700"
                  >
                    Browse Products
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map(({ product, quantity }) => (
                    <div
                      key={product.id}
                      className="flex gap-4 rounded-2xl border border-obsidian-700/10 bg-ivory-100/75 p-3.5"
                    >
                      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-gold-400/25">
                        <Image
                          src={product.image}
                          alt={product.alt}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="font-display text-base font-semibold text-obsidian-900">
                              {product.size} Pack
                            </h3>
                            <p className="text-xs text-obsidian-600">{product.packaging}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeItem(product.id)}
                            className="text-obsidian-600/60 transition hover:text-crimson-600"
                            aria-label={`Remove ${product.size}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center rounded-full border border-obsidian-700/15 bg-ivory-50">
                            <button
                              type="button"
                              onClick={() => updateQty(product.id, quantity - 1)}
                              className="px-2.5 py-1 text-obsidian-800 hover:text-crimson-600"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="min-w-[24px] text-center text-xs font-semibold">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQty(product.id, quantity + 1)}
                              className="px-2.5 py-1 text-obsidian-800 hover:text-crimson-600"
                              aria-label="Increase quantity"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <span className="font-semibold text-crimson-700">
                            {formatINR(product.price * quantity)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-obsidian-700/10 bg-ivory-100 px-6 py-5 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-obsidian-700">Subtotal</span>
                  <span className="font-display text-2xl font-semibold text-obsidian-900">
                    {formatINR(subtotal)}
                  </span>
                </div>
                <p className="text-[11px] leading-relaxed text-obsidian-600">
                  Additional delivery charges apply based on location. Free pickup directly from our mill at Gangadhara X Road, Karimnagar.
                </p>

                <Link
                  href="/checkout"
                  onClick={closeCart}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-crimson-600 px-5 py-3.5 text-sm font-bold text-ivory-50 shadow-md transition hover:bg-crimson-700"
                >
                  Enter Delivery Details & Order
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <a
                  href={buildWhatsAppUrl(whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-obsidian-700/20 bg-ivory-50 px-5 py-3 text-xs font-semibold text-obsidian-900 transition hover:border-gold-500"
                >
                  <MessageCircle className="h-4 w-4 text-[#1E7E46]" />
                  Quick Order on WhatsApp
                </a>

                <button
                  type="button"
                  onClick={clearCart}
                  className="w-full text-center text-xs text-obsidian-600 transition hover:text-crimson-600"
                >
                  Clear bag
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
