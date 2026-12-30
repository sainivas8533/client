'use client';

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  MapPin,
  MessageCircle,
  Phone,
  Truck,
} from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { BUSINESS, buildWhatsAppUrl, formatINR } from '@/data/site';

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useStore();
  const [deliveryType, setDeliveryType] = useState<'home_delivery' | 'mill_pickup'>('home_delivery');
  const [form, setForm] = useState({
    customerName: '',
    customerPhone: '',
    addressLine: '',
    city: 'Karimnagar',
    pincode: '505445',
    notes: '',
  });
  const [sentMessage, setSentMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const whatsappMessage = useMemo(() => {
    const orderLines = items.map(
      (i, idx) =>
        `${idx + 1}. Filtered Groundnut Oil — ${i.product.size} (${i.product.packaging}) × ${i.quantity} = ${formatINR(
          i.product.price * i.quantity
        )}`
    );

    const lines = [
      '🙏 *Hello Laxmi Oil Mill — New Order Enquiry*',
      '',
      '*Order Items:*',
      ...orderLines,
      '',
      `*Product Subtotal:* ${formatINR(subtotal)}`,
      deliveryType === 'mill_pickup'
        ? '*Delivery:* Free Mill Pickup (Gangadhara X Road, Karimnagar)'
        : '*Delivery:* Home Delivery (please confirm delivery charges for my location)',
      '',
      '*Customer Delivery Details:*',
      `• Name: ${form.customerName}`,
      `• Phone: ${form.customerPhone}`,
      deliveryType === 'home_delivery'
        ? `• Address: ${form.addressLine}, ${form.city} – ${form.pincode}`
        : '• Pickup Location: Laxmi Oil Mill, Gangadhara X Road, Karimnagar',
      form.notes ? `• Notes: ${form.notes}` : '',
      '',
      'Please confirm availability and total payable amount. Thank you!',
    ].filter((line) => line !== '');

    return lines.join('\n');
  }, [items, subtotal, deliveryType, form]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const url = buildWhatsAppUrl(whatsappMessage);
    setSentMessage(whatsappMessage);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleCopy = async () => {
    if (!sentMessage) return;
    try {
      await navigator.clipboard.writeText(sentMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  if (sentMessage) {
    return (
      <div className="min-h-screen bg-[#FBF6EC] pt-36 pb-24 px-5">
        <div className="mx-auto max-w-xl rounded-[2rem] border border-gold-400/35 bg-ivory-50 p-8 sm:p-10 text-center shadow-lg">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-700">
            <CheckCircle2 className="h-9 w-9" />
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-obsidian-900">
            WhatsApp Enquiry Ready!
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#5C402D]">
            Your order details opened in WhatsApp. Just tap <strong>Send</strong> — our team at Laxmi Oil Mill will call or message you shortly to confirm delivery and payment.
          </p>

          <pre className="mt-6 max-h-56 overflow-y-auto whitespace-pre-wrap rounded-2xl border border-gold-400/25 bg-[#F4EAD7] p-4 text-left font-sans text-xs leading-relaxed text-obsidian-900">
            {sentMessage}
          </pre>

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a
              href={buildWhatsAppUrl(sentMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#1E7E46] px-6 py-3 text-sm font-bold text-white shadow-md hover:bg-[#176638]"
            >
              <MessageCircle className="h-4 w-4" />
              Open WhatsApp Again
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-2 rounded-full border border-obsidian-700/20 bg-ivory-50 px-5 py-3 text-xs font-semibold text-obsidian-900 hover:border-gold-500"
            >
              {copied ? <Check className="h-4 w-4 text-green-700" /> : <Copy className="h-4 w-4" />}
              {copied ? 'Copied!' : 'Copy Message'}
            </button>
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-4 border-t border-gold-400/25 pt-5 text-xs">
            <a href={`tel:${BUSINESS.phoneTel}`} className="inline-flex items-center gap-1.5 font-semibold text-crimson-700 hover:underline">
              <Phone className="h-3.5 w-3.5" /> Call {BUSINESS.phoneDisplay}
            </a>
            <button
              type="button"
              onClick={() => {
                clearCart();
                setSentMessage(null);
              }}
              className="font-semibold text-[#5C402D] hover:text-crimson-700"
            >
              Clear Bag & Done
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[#FBF6EC] pt-40 pb-24 px-5 text-center">
        <h1 className="font-display text-4xl font-semibold text-obsidian-900">
          Your bag is empty
        </h1>
        <p className="mt-3 text-sm text-[#5C402D]">
          Add pure double-filtered groundnut oil packs to send an order enquiry on WhatsApp.
        </p>
        <Link
          href="/products"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-crimson-600 px-7 py-3.5 text-sm font-semibold text-ivory-50 shadow-md hover:bg-crimson-700"
        >
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FBF6EC] text-obsidian-900 pt-32 pb-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <Link
          href="/products"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-crimson-700 hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Products
        </Link>

        <h1 className="mt-4 font-display text-4xl sm:text-5xl font-semibold">
          Order Summary & <em className="italic text-crimson-600">Delivery Details</em>
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#5C402D]">
          Review your full price below and fill in your delivery details — no online card payment needed. We will send your order straight to our WhatsApp so our mill team can confirm and deliver personally.
        </p>

        <form onSubmit={handleSubmit} className="mt-10 grid gap-8 lg:grid-cols-12 items-start">
          {/* Left: Delivery Details */}
          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-3xl border border-gold-400/30 bg-ivory-50 p-6 sm:p-8 shadow-sm space-y-5">
              <h2 className="font-display text-2xl font-semibold">Your Contact Details</h2>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#6B4A33]">
                    Full Name *
                  </label>
                  <input
                    required
                    value={form.customerName}
                    onChange={(e) => setForm({ ...form, customerName: e.target.value })}
                    placeholder="Enter your name"
                    className="w-full rounded-xl border border-obsidian-700/15 bg-[#FBF6EC] px-4 py-3 text-sm outline-none focus:border-crimson-600"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#6B4A33]">
                    Mobile / WhatsApp Number *
                  </label>
                  <input
                    required
                    type="tel"
                    value={form.customerPhone}
                    onChange={(e) => setForm({ ...form, customerPhone: e.target.value })}
                    placeholder="+91"
                    className="w-full rounded-xl border border-obsidian-700/15 bg-[#FBF6EC] px-4 py-3 text-sm outline-none focus:border-crimson-600"
                  />
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-gold-400/30 bg-ivory-50 p-6 sm:p-8 shadow-sm space-y-5">
              <h2 className="font-display text-2xl font-semibold">Delivery or Mill Pickup</h2>

              <div className="grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setDeliveryType('home_delivery')}
                  className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition ${
                    deliveryType === 'home_delivery'
                      ? 'border-crimson-600 bg-crimson-600/5'
                      : 'border-obsidian-700/15 bg-[#FBF6EC]'
                  }`}
                >
                  <Truck className="mt-0.5 h-5 w-5 text-crimson-600" />
                  <div>
                    <p className="font-semibold text-sm">Home Delivery</p>
                    <p className="text-xs text-[#6B4A33]">Charges confirmed on call/WhatsApp</p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setDeliveryType('mill_pickup')}
                  className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition ${
                    deliveryType === 'mill_pickup'
                      ? 'border-crimson-600 bg-crimson-600/5'
                      : 'border-obsidian-700/15 bg-[#FBF6EC]'
                  }`}
                >
                  <MapPin className="mt-0.5 h-5 w-5 text-crimson-600" />
                  <div>
                    <p className="font-semibold text-sm">Mill Pickup (Free)</p>
                    <p className="text-xs text-[#6B4A33]">Gangadhara X Road, Karimnagar</p>
                  </div>
                </button>
              </div>

              {deliveryType === 'home_delivery' && (
                <div className="grid gap-4 sm:grid-cols-2 pt-2">
                  <div className="sm:col-span-2">
                    <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#6B4A33]">
                      Full Delivery Address *
                    </label>
                    <input
                      required
                      value={form.addressLine}
                      onChange={(e) => setForm({ ...form, addressLine: e.target.value })}
                      placeholder="House / Street / Colony / Landmark"
                      className="w-full rounded-xl border border-obsidian-700/15 bg-[#FBF6EC] px-4 py-3 text-sm outline-none focus:border-crimson-600"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#6B4A33]">
                      City / Town *
                    </label>
                    <input
                      required
                      value={form.city}
                      onChange={(e) => setForm({ ...form, city: e.target.value })}
                      className="w-full rounded-xl border border-obsidian-700/15 bg-[#FBF6EC] px-4 py-3 text-sm outline-none focus:border-crimson-600"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#6B4A33]">
                      Pincode *
                    </label>
                    <input
                      required
                      value={form.pincode}
                      onChange={(e) => setForm({ ...form, pincode: e.target.value })}
                      className="w-full rounded-xl border border-obsidian-700/15 bg-[#FBF6EC] px-4 py-3 text-sm outline-none focus:border-crimson-600"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#6B4A33]">
                  Optional Note (Packaging preference, timing, etc.)
                </label>
                <textarea
                  rows={2}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="e.g., Prefer bottles / Call before delivery"
                  className="w-full rounded-xl border border-obsidian-700/15 bg-[#FBF6EC] px-4 py-3 text-sm outline-none focus:border-crimson-600"
                />
              </div>
            </div>
          </div>

          {/* Right: Full Price Breakdown */}
          <div className="lg:col-span-5 rounded-3xl border border-gold-400/35 bg-ivory-50 p-6 sm:p-8 shadow-md space-y-5 lg:sticky lg:top-28">
            <h2 className="font-display text-2xl font-semibold">Full Price Summary</h2>

            <div className="space-y-3">
              {items.map(({ product, quantity }) => (
                <div key={product.id} className="flex items-center gap-3">
                  <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-gold-400/20">
                    <Image src={product.image} alt={product.alt} fill className="object-cover" />
                  </div>
                  <div className="flex-1 text-sm">
                    <p className="font-semibold text-obsidian-900">{product.size} Pack</p>
                    <p className="text-xs text-[#6B4A33]">
                      {formatINR(product.price)} × {quantity}
                    </p>
                  </div>
                  <span className="text-sm font-bold text-crimson-700">
                    {formatINR(product.price * quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="gold-rule" />

            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-[#5C402D]">
                <span>Product Subtotal</span>
                <span className="font-semibold text-obsidian-900">{formatINR(subtotal)}</span>
              </div>
              <div className="flex justify-between text-[#5C402D]">
                <span>Delivery</span>
                <span className="text-xs font-medium text-crimson-700">
                  {deliveryType === 'mill_pickup' ? 'FREE (Mill Pickup)' : 'Confirmed on WhatsApp'}
                </span>
              </div>
              <div className="flex justify-between border-t border-obsidian-700/10 pt-3">
                <span className="font-semibold text-obsidian-900">Estimated Total</span>
                <span className="font-display text-3xl font-bold text-crimson-700">
                  {formatINR(subtotal)}
                </span>
              </div>
              {deliveryType === 'home_delivery' && (
                <p className="text-[11px] text-[#6B4A33]">
                  * Additional delivery charges apply based on your location and order quantity. Pay directly upon confirmation / delivery.
                </p>
              )}
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#1E7E46] px-6 py-4 text-sm font-bold text-white shadow-md transition hover:bg-[#176638] active:scale-[0.99]"
            >
              <MessageCircle className="h-5 w-5" />
              Send Order Enquiry on WhatsApp
            </button>

            <p className="text-center text-[11px] text-[#6B4A33]">
              No online payment required • Direct owner call/message confirmation
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
