'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { BUSINESS } from '@/data/site';

export default function Footer() {
  return (
    <footer className="relative bg-[#321E12] text-ivory-100 border-t-2 border-gold-400/40 overflow-hidden">
      <div className="pointer-events-none absolute -top-36 left-1/2 h-72 w-[820px] -translate-x-1/2 rounded-full bg-gold-400/15 blur-[110px]" />

      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8 pt-20 pb-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand column */}
          <div className="sm:col-span-2 lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3.5">
              <div className="relative h-12 w-12 overflow-hidden rounded-full border-2 border-gold-300/70 shadow-gold">
                <Image
                  src={BUSINESS.logoPath}
                  alt={BUSINESS.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <p className="font-display text-2xl font-semibold text-ivory-50">
                  {BUSINESS.name}
                </p>
                <p className="text-[11px] uppercase tracking-[0.2em] text-gold-300">
                  Double Filtered • Zero Chemicals • 20+ Yrs
                </p>
              </div>
            </Link>

            <p className="mt-6 max-w-md text-sm leading-relaxed text-ivory-200/80">
              Pure, double-filtered groundnut oil crafted directly at our running mill at Gangadhara X Road, Karimnagar. Zero refining chemicals — trusted by households, retailers, and distributors across India.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {['500ml – 15 KG', 'No Chemical Refining', 'Mill Pickup Free', 'Pan-India Supply'].map(
                (chip) => (
                  <span
                    key={chip}
                    className="rounded-full border border-gold-300/30 bg-[#462B1B] px-3 py-1 text-[11px] font-medium text-gold-200"
                  >
                    {chip}
                  </span>
                )
              )}
            </div>
          </div>

          {/* Quick links / Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.26em] text-gold-300">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-ivory-200/85">
              {[
                { href: '/', label: 'Home' },
                { href: '/products', label: 'Shop All Packs' },
                { href: '/know-your-oil', label: 'Know Your Oil' },
                { href: '/oil-lab', label: 'Oil Lab' },
                { href: '/oil-planner', label: 'Kitchen Planner' },
                { href: '/gallery', label: 'Mill Gallery' },
                { href: '/wholesale', label: 'Wholesale' },
                { href: '/about', label: 'Our Story' },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1.5 transition hover:text-gold-200"
                  >
                    {item.label}
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Care */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.26em] text-gold-300">
              Customer Care
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-ivory-200/85">
              {[
                { href: '/policies/faq', label: 'FAQ' },
                { href: '/policies/shipping', label: 'Shipping Policy' },
                { href: '/policies/refund', label: 'Refund Policy' },
                { href: '/policies/cancellation', label: 'Cancellation Policy' },
                { href: '/policies/privacy', label: 'Privacy Policy' },
                { href: '/policies/terms', label: 'Terms of Service' },
                { href: '/contact', label: 'Contact Information' },
                { href: '/policies/purity', label: 'Purity & Mill Guarantee' },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1.5 transition hover:text-gold-200"
                  >
                    {item.label}
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="sm:col-span-2 lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.26em] text-gold-300">
              Visit & Connect
            </h3>
            <ul className="mt-5 space-y-4 text-sm text-ivory-200/85">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" />
                <div>
                  <p>{BUSINESS.fullAddress}</p>
                  <a
                    href={BUSINESS.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-gold-300 underline decoration-gold-300/50 underline-offset-4 hover:text-gold-200"
                  >
                    Open Google Maps <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-gold-300" />
                <div className="flex flex-wrap gap-x-3 gap-y-1">
                  <a href={`tel:${BUSINESS.phoneTel}`} className="hover:text-gold-200">
                    {BUSINESS.phoneDisplay}
                  </a>
                  <span className="text-ivory-200/40">/</span>
                  <a href={`tel:${BUSINESS.secondaryPhoneTel}`} className="hover:text-gold-200">
                    {BUSINESS.secondaryPhoneDisplay}
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-gold-300" />
                <a href={`mailto:${BUSINESS.email}`} className="hover:text-gold-200">
                  {BUSINESS.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="gold-rule my-12" />

        <div className="flex flex-col items-center justify-between gap-4 text-xs text-ivory-200/65 sm:flex-row">
          <p>© {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.</p>
          <p className="font-telugu text-gold-200">లక్ష్మీ ఆయిల్ మిల్ — 100% స్వచ్ఛమైన వేరుశనగ నూనె</p>
        </div>
      </div>
    </footer>
  );
}
