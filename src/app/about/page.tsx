'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Check, MapPin } from 'lucide-react';
import { BUSINESS } from '@/data/site';
import { Reveal } from '@/components/motion/Reveal';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#FBF6EC] text-[#2A1A10] pt-32 pb-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <Reveal className="max-w-3xl">
          <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-crimson-600">
            Our Heritage
          </p>
          <h1 className="mt-4 font-display text-5xl sm:text-6xl font-semibold leading-tight">
            20 Years Rooted in <em className="italic text-gold-shimmer">Karimnagar</em>
          </h1>
          <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#5C402D]">
            Located at Gangadhara X Road, Karimnagar, Telangana, Laxmi Oil Mill has dedicated two decades to pure, double-filtered groundnut oil manufacturing for families, retailers, and distributors across India.
          </p>
        </Reveal>

        {/* Split story */}
        <div className="mt-16 grid gap-12 lg:grid-cols-12 items-center">
          <Reveal className="lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-gold-400/25 shadow-[0_20px_50px_-20px_rgba(61,40,24,0.16)]">
              <Image
                src="/images/gallery/shopfront.jpg"
                alt="Laxmi Oil Mill shopfront at Gangadhara X Road, Karimnagar"
                fill
                className="object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-6 space-y-6">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#2A1A10]">
              Honest Milling, Zero Shortcuts.
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#5C402D]">
              Instead of relying on heavy marketing claims, we invite every customer to walk directly into our running mill. Watch raw groundnut kernels go into our expeller, flow through our cloth plate filter press, and emerge as luminous, aromatic golden oil without refining chemicals.
            </p>
            <ul className="space-y-3 text-sm text-[#3D2818]">
              {[
                '20+ years of continuous groundnut oil manufacturing.',
                'Wholesale groundnut sourcing for fair, honest consumer pricing.',
                'Four practical formats: Bottles, Cans, Tins & Pouches.',
                'Free mill pickup & pan-India dispatch available.',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-crimson-600 text-ivory-50">
                    <Check className="h-3 w-3 stroke-[3]" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <div className="pt-4 flex flex-wrap gap-4">
              <a
                href={BUSINESS.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-crimson-600 px-6 py-3.5 text-sm font-bold text-ivory-50 shadow-gold"
              >
                <MapPin className="h-4 w-4" />
                Visit Our Mill
              </a>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-full border border-gold-400/35 px-6 py-3.5 text-sm font-semibold text-[#2A1A10] hover:bg-gold-400/10"
              >
                Shop Oil Packs
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>

        {/* Mill timeline strip */}
        <div className="mt-24 grid gap-6 md:grid-cols-3">
          {[
            {
              step: '01',
              title: 'Select & Grade',
              desc: 'We buy quality groundnut kernels in bulk directly from trusted wholesale markets.',
              img: '/images/gallery/groundnuts.jpg',
            },
            {
              step: '02',
              title: 'Expeller Crush',
              desc: 'Freshly pressed inside our own Gangadhara X Road mill — never outsourced.',
              img: '/images/gallery/mill-01.jpg',
            },
            {
              step: '03',
              title: 'Double Filter & Pack',
              desc: 'Passed through our cloth plate filter press and sealed in food-grade packs.',
              img: '/images/gallery/mill-filter.jpg',
            },
          ].map((card, idx) => (
            <Reveal key={card.step} delay={idx * 0.08}>
              <div className="overflow-hidden rounded-3xl border border-gold-400/35 bg-ivory-50">
                <div className="relative aspect-[16/10]">
                  <Image src={card.img} alt={card.title} fill className="object-cover" />
                </div>
                <div className="p-6">
                  <span className="font-display text-2xl font-semibold text-crimson-600">
                    {card.step}
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-[#2A1A10]">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#5C402D]">{card.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
