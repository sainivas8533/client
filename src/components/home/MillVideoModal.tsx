'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, MapPin, Volume2, VolumeX, X } from 'lucide-react';
import { BUSINESS } from '@/data/site';

interface MillVideoModalProps {
  open: boolean;
  onClose: () => void;
}

export default function MillVideoModal({ open, onClose }: MillVideoModalProps) {
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[95] flex items-center justify-center bg-[#180F09]/88 p-4 sm:p-6 backdrop-blur-lg"
          role="dialog"
          aria-modal="true"
          aria-label="Laxmi Oil Mill real video tour"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="relative grid w-full max-w-4xl overflow-hidden rounded-[2rem] border border-gold-400/40 bg-[#FBF6EC] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.65)] md:grid-cols-12"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close mill video"
              className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-obsidian-700/15 bg-ivory-50/90 text-obsidian-900 shadow-md backdrop-blur-md transition hover:bg-crimson-600 hover:text-ivory-50"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Left: Properly Proportioned Clean Camera-Shot Frame */}
            <div className="relative flex items-center justify-center bg-[#1A100A] p-4 sm:p-6 md:col-span-6">
              <div className="relative w-full max-w-[340px] aspect-[720/986] max-h-[76vh] overflow-hidden rounded-[1.5rem] border border-gold-400/35 bg-black shadow-2xl">
                <video
                  src="/videos/mill-video.mp4?v=3"
                  controls
                  autoPlay
                  playsInline
                  muted={muted}
                  preload="metadata"
                  className="h-full w-full object-cover bg-black"
                />

                <button
                  type="button"
                  onClick={() => setMuted((m) => !m)}
                  aria-label={muted ? 'Unmute video' : 'Mute video'}
                  className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-black/65 text-gold-200 backdrop-blur-md transition hover:bg-black/85"
                >
                  {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {/* Right: Editorial Story & Highlights */}
            <div className="flex flex-col justify-between p-6 sm:p-9 md:col-span-6">
              <div>
                <p className="inline-flex items-center gap-2 rounded-full border border-gold-400/45 bg-ivory-50 px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.24em] text-crimson-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-crimson-600" />
                  Live Mill Reel
                </p>

                <h2 className="mt-4 font-display text-3xl sm:text-4xl font-semibold leading-tight text-obsidian-900">
                  Inside <em className="italic text-crimson-600">Laxmi Oil Mill</em>
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-[#5C402D]">
                  Watch a real walkthrough of our 20-year-old groundnut oil mill at Gangadhara X Road, Karimnagar — from raw groundnut sacks to freshly pressed golden oil.
                </p>

                <ul className="mt-6 space-y-3 text-sm text-[#3D2818]">
                  {[
                    'Wholesale-graded raw groundnut kernels',
                    'Proven expeller extraction (not cold-pressed)',
                    'Natural double plate filtration — zero chemicals',
                    'Low-maintenance mill = honest ₹280/KG pricing',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-crimson-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 space-y-3 border-t border-gold-400/25 pt-6">
                <Link
                  href="/products"
                  onClick={onClose}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-crimson-600 px-6 py-3.5 text-sm font-bold text-ivory-50 shadow-md transition hover:bg-crimson-700"
                >
                  Shop Pure Oil Packs
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={BUSINESS.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-obsidian-700/20 bg-ivory-50 px-6 py-3 text-xs font-semibold text-obsidian-900 transition hover:border-gold-500"
                >
                  <MapPin className="h-3.5 w-3.5 text-crimson-600" />
                  Visit Our Karimnagar Mill
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
