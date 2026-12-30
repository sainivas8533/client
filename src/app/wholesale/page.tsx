'use client';

import React, { useState } from 'react';
import { Check, MessageCircle, Send } from 'lucide-react';
import { buildWhatsAppUrl } from '@/data/site';
import { Reveal } from '@/components/motion/Reveal';

export default function WholesalePage() {
  const [form, setForm] = useState({
    name: '',
    business: '',
    phone: '',
    city: '',
    packType: '15 Litre / 15 KG Tins',
    quantity: '',
    notes: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = [
      'Hello Laxmi Oil Mill — Wholesale / Distributor Enquiry:',
      `Name: ${form.name}`,
      form.business ? `Business: ${form.business}` : '',
      `Phone: ${form.phone}`,
      `City / State: ${form.city}`,
      `Preferred Pack: ${form.packType}`,
      form.quantity ? `Estimated Qty: ${form.quantity}` : '',
      form.notes ? `Notes: ${form.notes}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen bg-[#FBF6EC] text-[#2A1A10] pt-32 pb-28">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 items-start">
          <Reveal className="lg:col-span-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-crimson-600">
              B2B & Distribution
            </p>
            <h1 className="mt-4 font-display text-5xl font-semibold leading-tight">
              Wholesale & <em className="italic text-gold-shimmer">Bulk Supply</em>
            </h1>
            <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#5C402D]">
              Partner directly with our 20-year-old Karimnagar oil mill for retail store stocking, restaurant kitchens, bulk tins, and distributor territories across India.
            </p>

            <ul className="mt-8 space-y-3.5 text-sm text-[#3D2818]">
              {[
                '15 Litre & 15 KG heavy-duty wholesale tins',
                'Retail bottles (500ml, 1L), cans (2L, 5L) & 1 KG pouches',
                'Consistent golden clarity & authentic groundnut aroma',
                'Direct mill dispatch across Telangana & India',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-crimson-600 text-ivory-50">
                    <Check className="h-3 w-3 stroke-[3]" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-[2rem] border border-gold-400/35 bg-ivory-50 p-7 sm:p-9 shadow-[0_20px_50px_-20px_rgba(61,40,24,0.16)] space-y-5"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs uppercase tracking-wider text-crimson-700">
                    Full Name *
                  </label>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-gold-400/35 bg-[#FBF6EC] px-4 py-3 text-sm text-[#2A1A10] outline-none transition focus:border-gold-300"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs uppercase tracking-wider text-crimson-700">
                    Shop / Business Name
                  </label>
                  <input
                    value={form.business}
                    onChange={(e) => setForm({ ...form, business: e.target.value })}
                    placeholder="Optional"
                    className="w-full rounded-xl border border-gold-400/35 bg-[#FBF6EC] px-4 py-3 text-sm text-[#2A1A10] outline-none transition focus:border-gold-300"
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs uppercase tracking-wider text-crimson-700">
                    Phone / WhatsApp *
                  </label>
                  <input
                    required
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91"
                    className="w-full rounded-xl border border-gold-400/35 bg-[#FBF6EC] px-4 py-3 text-sm text-[#2A1A10] outline-none transition focus:border-gold-300"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs uppercase tracking-wider text-crimson-700">
                    City & State *
                  </label>
                  <input
                    required
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    placeholder="e.g., Hyderabad, Telangana"
                    className="w-full rounded-xl border border-gold-400/35 bg-[#FBF6EC] px-4 py-3 text-sm text-[#2A1A10] outline-none transition focus:border-gold-300"
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs uppercase tracking-wider text-crimson-700">
                    Preferred Packaging
                  </label>
                  <select
                    value={form.packType}
                    onChange={(e) => setForm({ ...form, packType: e.target.value })}
                    className="w-full rounded-xl border border-gold-400/35 bg-[#FBF6EC] px-4 py-3 text-sm text-[#2A1A10] outline-none transition focus:border-gold-300"
                  >
                    <option>15 Litre / 15 KG Tins</option>
                    <option>500ml & 1L Retail Bottles</option>
                    <option>2L & 5L Handle Cans</option>
                    <option>1 KG Pouches</option>
                    <option>Mixed Distributor Order</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs uppercase tracking-wider text-crimson-700">
                    Estimated Quantity
                  </label>
                  <input
                    value={form.quantity}
                    onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                    placeholder="e.g., 20 tins / month"
                    className="w-full rounded-xl border border-gold-400/35 bg-[#FBF6EC] px-4 py-3 text-sm text-[#2A1A10] outline-none transition focus:border-gold-300"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs uppercase tracking-wider text-crimson-700">
                  Additional Details
                </label>
                <textarea
                  rows={3}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Share any delivery timelines or enquiry notes..."
                  className="w-full rounded-xl border border-gold-400/35 bg-[#FBF6EC] px-4 py-3 text-sm text-[#2A1A10] outline-none transition focus:border-gold-300"
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-crimson-600 px-6 py-4 text-sm font-bold text-ivory-50 shadow-gold transition hover:brightness-110"
              >
                <Send className="h-4 w-4" />
                Send Wholesale Enquiry on WhatsApp
                <MessageCircle className="h-4 w-4" />
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
