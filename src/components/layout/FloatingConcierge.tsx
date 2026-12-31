'use client';

import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '@/data/site';
import { useStore } from '@/context/StoreContext';

export default function FloatingConcierge() {
  const { toastMessage } = useStore();

  return (
    <>
      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            className="fixed bottom-24 left-1/2 z-[90] -translate-x-1/2 flex items-center gap-2.5 rounded-full border border-gold-400/35 bg-obsidian-950/90 px-5 py-3 text-sm font-medium text-ivory-50 shadow-luxury-dark backdrop-blur-xl"
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gold-gradient text-obsidian-950">
              <Check className="h-3 w-3 stroke-[3]" />
            </span>
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating WhatsApp Concierge */}
      <a
        href={buildWhatsAppUrl(
          'Hello Laxmi Oil Mill, I would like to enquire about Double Filtered Groundnut Oil.'
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="group fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex h-12 w-12 sm:h-auto sm:w-auto items-center justify-center gap-2 rounded-full border border-gold-300/40 bg-[#1b6e3e] sm:px-4 sm:py-3 text-sm font-semibold text-white shadow-[0_14px_38px_-10px_rgba(27,110,62,0.7)] transition duration-300 hover:scale-105 hover:bg-[#175e35]"
      >
        <MessageCircle className="h-5 w-5" />
        <span className="hidden sm:inline">Order on WhatsApp</span>
      </a>
    </>
  );
}
