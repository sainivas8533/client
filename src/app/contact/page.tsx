'use client';

import React, { useState } from 'react';
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { BUSINESS, buildWhatsAppUrl } from '@/data/site';
import { Reveal } from '@/components/motion/Reveal';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hello Laxmi Oil Mill,\nName: ${name}\nPhone: ${phone}\nMessage: ${message}`;
    window.open(buildWhatsAppUrl(text), '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen bg-[#FBF6EC] text-[#2A1A10] pt-32 pb-28">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <Reveal className="max-w-3xl">
          <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-crimson-600">
            Direct Support
          </p>
          <h1 className="mt-4 font-display text-5xl sm:text-6xl font-semibold tracking-tight">
            Contact & <em className="italic text-gold-shimmer">Mill Directions</em>
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[#5C402D]">
            Speak directly with Laxmi Oil Mill for retail packs, bulk orders, delivery charges, or visit our running mill at Gangadhara X Road, Karimnagar.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-5 space-y-5">
            {[
              {
                icon: Phone,
                title: 'Direct Phone Lines',
                content: (
                  <div className="space-y-1">
                    <a href={`tel:${BUSINESS.phoneTel}`} className="block hover:text-crimson-700">
                      +91 {BUSINESS.phoneDisplay}
                    </a>
                    <a href={`tel:${BUSINESS.secondaryPhoneTel}`} className="block hover:text-crimson-700">
                      +91 {BUSINESS.secondaryPhoneDisplay}
                    </a>
                  </div>
                ),
              },
              {
                icon: Mail,
                title: 'Email',
                content: (
                  <a href={`mailto:${BUSINESS.email}`} className="hover:text-crimson-700">
                    {BUSINESS.email}
                  </a>
                ),
              },
              {
                icon: MapPin,
                title: 'Mill Address',
                content: (
                  <div>
                    <p>{BUSINESS.fullAddress}</p>
                    <a
                      href={BUSINESS.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-crimson-600 hover:text-crimson-700"
                    >
                      Open Google Maps <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                ),
              },
            ].map((card) => (
              <div
                key={card.title}
                className="flex items-start gap-4 rounded-2xl border border-gold-400/35 bg-ivory-50 p-6"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold-400/15 text-crimson-600 border border-gold-400/25">
                  <card.icon className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-display text-lg font-semibold text-[#2A1A10]">
                    {card.title}
                  </h2>
                  <div className="mt-1 text-sm text-[#5C402D]">{card.content}</div>
                </div>
              </div>
            ))}
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-[2rem] border border-gold-400/35 bg-ivory-50 p-7 sm:p-9 shadow-[0_20px_50px_-20px_rgba(61,40,24,0.16)] space-y-5"
            >
              <h2 className="font-display text-3xl font-semibold">Send a Message</h2>
              <p className="text-sm text-[#6B4A33]">
                Messages launch directly into WhatsApp for immediate owner response.
              </p>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs uppercase tracking-wider text-crimson-700">
                    Your Name *
                  </label>
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="w-full rounded-xl border border-gold-400/35 bg-[#FBF6EC] px-4 py-3 text-sm text-[#2A1A10] outline-none focus:border-gold-300"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs uppercase tracking-wider text-crimson-700">
                    Phone Number *
                  </label>
                  <input
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91"
                    className="w-full rounded-xl border border-gold-400/35 bg-[#FBF6EC] px-4 py-3 text-sm text-[#2A1A10] outline-none focus:border-gold-300"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs uppercase tracking-wider text-crimson-700">
                  How can we help? *
                </label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Ask about pack sizes, pricing, delivery charges, or mill pickup..."
                  className="w-full rounded-xl border border-gold-400/35 bg-[#FBF6EC] px-4 py-3 text-sm text-[#2A1A10] outline-none focus:border-gold-300"
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-crimson-600 px-6 py-4 text-sm font-bold text-ivory-50 shadow-gold transition hover:brightness-110"
              >
                <Send className="h-4 w-4" />
                Send via WhatsApp
                <MessageCircle className="h-4 w-4" />
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
