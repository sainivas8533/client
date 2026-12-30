'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { BUSINESS } from '@/data/site';
import { useStore } from '@/context/StoreContext';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/products', label: 'Products' },
  { href: '/know-your-oil', label: 'Know Your Oil' },
  { href: '/oil-lab', label: 'Oil Lab' },
  { href: '/oil-planner', label: 'Planner' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/wholesale', label: 'Wholesale' },
  { href: '/about', label: 'Story' },
  { href: '/contact', label: 'Contact' },
];

export default function Header() {
  const pathname = usePathname();
  const { totalItems, openCart, lang, setLang } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled ? 'py-2.5' : 'py-4'
        }`}
      >
        <motion.div
          style={{ scaleX }}
          className="fixed left-0 right-0 top-0 h-[3px] origin-left bg-gradient-to-r from-crimson-600 via-gold-400 to-crimson-600 z-[60]"
        />

        <div className="mx-auto max-w-[1440px] px-3 sm:px-5 lg:px-6">
          <div
            className={`flex items-center justify-between gap-3 rounded-full px-4 sm:px-6 transition-all duration-500 ${
              scrolled
                ? 'h-16 bg-ivory-50/95 backdrop-blur-2xl border border-gold-400/35 shadow-[0_14px_40px_-14px_rgba(61,40,24,0.18)]'
                : 'h-[68px] sm:h-[74px] bg-ivory-50/80 backdrop-blur-xl border border-obsidian-700/10 shadow-[0_10px_30px_-16px_rgba(61,40,24,0.12)]'
            }`}
          >
            {/* Brand */}
            <Link href="/" className="group flex shrink-0 items-center gap-2.5 sm:gap-3">
              <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border-2 border-gold-400/65 bg-ivory-50 shadow-sm">
                <Image
                  src={BUSINESS.logoPath}
                  alt={BUSINESS.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="leading-tight whitespace-nowrap">
                <span className="block font-display text-base sm:text-lg xl:text-[19px] font-semibold tracking-wide text-obsidian-900">
                  {lang === 'te' ? BUSINESS.teluguName : BUSINESS.name}
                </span>
                <span className="hidden sm:block text-[9.5px] uppercase tracking-[0.16em] text-crimson-600 font-semibold">
                  Double Filtered • Zero Chemicals
                </span>
              </div>
            </Link>

            {/* Desktop Nav — razor-sharp single line */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-1.5 min-w-0">
              {NAV_LINKS.map((link) => {
                const active =
                  link.href === '/'
                    ? pathname === '/'
                    : pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`relative whitespace-nowrap shrink-0 px-3 xl:px-3.5 py-2 text-[13.5px] xl:text-[14px] font-medium tracking-tight transition-colors ${
                      active
                        ? 'text-crimson-700 font-semibold'
                        : 'text-obsidian-700/85 hover:text-obsidian-900'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="nav-active-pill"
                        className="absolute inset-0 -z-10 rounded-full bg-gold-300/35 border border-gold-400/50"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            {/* Right Controls */}
            <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
              <button
                type="button"
                onClick={() => setLang(lang === 'en' ? 'te' : 'en')}
                className="hidden sm:inline-flex items-center whitespace-nowrap rounded-full border border-obsidian-700/15 bg-ivory-100 px-3 py-1.5 text-[11px] font-semibold tracking-wider text-obsidian-800 transition hover:border-gold-500 hover:bg-gold-300/20"
                aria-label="Toggle language"
              >
                {lang === 'en' ? 'తెలుగు' : 'EN'}
              </button>

              <button
                type="button"
                onClick={openCart}
                className="relative inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-crimson-600 px-4 py-2 text-xs sm:text-[13px] font-semibold text-ivory-50 shadow-[0_10px_24px_-8px_rgba(139,29,32,0.45)] transition duration-300 hover:bg-crimson-700 active:scale-95"
                aria-label="Open order bag"
              >
                <ShoppingBag className="h-4 w-4" />
                <span className="hidden sm:inline">Bag</span>
                <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-gold-300 px-1.5 text-[11px] font-bold text-obsidian-950">
                  {totalItems}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setMobileOpen((v) => !v)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-obsidian-700/15 text-obsidian-900 lg:hidden hover:bg-gold-300/20"
                aria-label="Toggle navigation menu"
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-ivory-100/95 backdrop-blur-2xl pt-28 px-6 pb-10 lg:hidden flex flex-col justify-between"
          >
            <nav className="flex flex-col gap-1.5 overflow-y-auto">
              {NAV_LINKS.map((link, idx) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.03 }}
                >
                  <Link
                    href={link.href}
                    className={`block border-b border-obsidian-700/10 py-3 font-display text-2xl ${
                      pathname === link.href ? 'text-crimson-600 italic' : 'text-obsidian-900'
                    }`}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="space-y-3 pt-4">
              <button
                type="button"
                onClick={() => setLang(lang === 'en' ? 'te' : 'en')}
                className="w-full rounded-full border border-gold-500/50 bg-ivory-50 py-3 text-sm font-semibold text-obsidian-900"
              >
                Switch to {lang === 'en' ? 'తెలుగు (Telugu)' : 'English'}
              </button>
              <p className="text-center text-xs text-obsidian-600">
                {BUSINESS.addressLine1}, {BUSINESS.addressLine2}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
