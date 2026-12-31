import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, Mail, MapPin, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import { BUSINESS, buildWhatsAppUrl } from '@/data/site';
import { POLICY_DOCS, getPolicyBySlug } from '@/data/policies';

export function generateStaticParams() {
  return POLICY_DOCS.map((doc) => ({ slug: doc.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const doc = getPolicyBySlug(params.slug);
  if (!doc) {
    return { title: `Customer Care | ${BUSINESS.name}` };
  }
  return {
    title: `${doc.title} | ${BUSINESS.name}`,
    description: doc.summary,
  };
}

export default function PolicyDetailPage({ params }: { params: { slug: string } }) {
  const doc = getPolicyBySlug(params.slug);

  if (!doc) {
    notFound();
  }

  const supportWhatsAppUrl = buildWhatsAppUrl(
    `Namaste ${BUSINESS.name}, I have a question regarding your ${doc.title}.`
  );

  return (
    <div className="min-h-screen bg-[#FBF6EC] pt-24 pb-20 sm:pt-28 sm:pb-24">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-8">
        {/* Top breadcrumb */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#8B1D20] transition hover:text-[#661416]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Home
        </Link>

        {/* Hero header */}
        <div className="mt-5 rounded-3xl border border-[#C88E1A]/25 bg-gradient-to-br from-[#FFFDF8] via-[#FBF4E4] to-[#F4E7CC] p-6 sm:p-10 shadow-sm">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#C88E1A]/35 bg-[#FFFDF8] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8B1D20]">
            <ShieldCheck className="h-3.5 w-3.5 text-[#C88E1A]" />
            {doc.eyebrow}
          </div>
          <h1 className="mt-4 font-display text-3xl font-semibold text-[#2A1A10] sm:text-5xl">
            {doc.title}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#5C412F] sm:text-base">
            {doc.summary}
          </p>
          <p className="mt-4 text-xs font-medium text-[#7B5A42]">
            Last updated: {doc.lastUpdated} • Applies to {BUSINESS.name}, Karimnagar
          </p>
        </div>

        {/* Mobile horizontal policy switcher */}
        <div className="mt-6 flex gap-2 overflow-x-auto pb-2 lg:hidden">
          {POLICY_DOCS.map((item) => {
            const active = item.slug === doc.slug;
            return (
              <Link
                key={item.slug}
                href={`/policies/${item.slug}`}
                className={`shrink-0 rounded-full border px-3.5 py-2 text-xs font-semibold transition ${
                  active
                    ? 'border-[#8B1D20] bg-[#8B1D20] text-[#FFFDF8]'
                    : 'border-[#C88E1A]/30 bg-[#FFFDF8] text-[#4A301F] hover:border-[#8B1D20]/50'
                }`}
              >
                {item.shortTitle}
              </Link>
            );
          })}
        </div>

        {/* Main 2-column layout */}
        <div className="mt-6 grid gap-8 lg:mt-10 lg:grid-cols-12">
          {/* Desktop sidebar navigation */}
          <aside className="hidden lg:block lg:col-span-3">
            <div className="sticky top-28 rounded-2xl border border-[#C88E1A]/25 bg-[#FFFDF8] p-4 shadow-sm">
              <p className="px-3 pb-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8B1D20]">
                Customer Care
              </p>
              <nav className="space-y-1">
                {POLICY_DOCS.map((item) => {
                  const active = item.slug === doc.slug;
                  return (
                    <Link
                      key={item.slug}
                      href={`/policies/${item.slug}`}
                      className={`block rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                        active
                          ? 'bg-[#8B1D20] text-[#FFFDF8] shadow-sm'
                          : 'text-[#4A301F] hover:bg-[#F6ECDA] hover:text-[#2A1A10]'
                      }`}
                    >
                      {item.shortTitle}
                    </Link>
                  );
                })}
                <Link
                  href="/contact"
                  className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-[#4A301F] transition hover:bg-[#F6ECDA] hover:text-[#2A1A10]"
                >
                  Contact Information
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                </Link>
              </nav>
            </div>
          </aside>

          {/* Policy content */}
          <main className="lg:col-span-9 space-y-5">
            {doc.faqs ? (
              <div className="space-y-4">
                {doc.faqs.map((faq) => (
                  <div
                    key={faq.question}
                    className="rounded-2xl border border-[#C88E1A]/25 bg-[#FFFDF8] p-5 sm:p-6 shadow-sm"
                  >
                    <h2 className="font-display text-xl font-semibold text-[#2A1A10]">
                      {faq.question}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#5C412F] sm:text-[15px]">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-3xl border border-[#C88E1A]/25 bg-[#FFFDF8] p-6 sm:p-9 shadow-sm space-y-7">
                {doc.sections?.map((section) => (
                  <section key={section.heading} className="space-y-3">
                    <h2 className="font-display text-xl font-semibold text-[#2A1A10] sm:text-2xl">
                      {section.heading}
                    </h2>
                    {section.body.map((paragraph, idx) => (
                      <p
                        key={idx}
                        className="text-sm leading-relaxed text-[#5C412F] sm:text-[15px]"
                      >
                        {paragraph}
                      </p>
                    ))}
                    {section.bullets && (
                      <ul className="mt-2 space-y-2 pl-5 list-disc marker:text-[#C88E1A] text-sm leading-relaxed text-[#5C412F] sm:text-[15px]">
                        {section.bullets.map((bullet, idx) => (
                          <li key={idx}>{bullet}</li>
                        ))}
                      </ul>
                    )}
                  </section>
                ))}
              </div>
            )}

            {/* Helpful links for purity */}
            {doc.slug === 'purity' && (
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/know-your-oil"
                  className="inline-flex items-center gap-2 rounded-full border border-[#8B1D20] bg-[#8B1D20] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#FFFDF8] transition hover:bg-[#6E1618]"
                >
                  Read Know Your Oil (EN / తెలుగు)
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/oil-lab"
                  className="inline-flex items-center gap-2 rounded-full border border-[#C88E1A]/50 bg-[#FFFDF8] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#2A1A10] transition hover:bg-[#F6ECDA]"
                >
                  Explore Oil Transparency Lab
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            )}

            {/* Direct Support Card */}
            <div className="rounded-3xl border border-[#C88E1A]/30 bg-[#321E12] p-6 sm:p-8 text-[#FBF6EC]">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#E6B84C]">
                    Need Help?
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-semibold text-[#FFFDF8]">
                    Talk Directly to {BUSINESS.name}
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#F4EAD7]/85">
                    <span className="inline-flex items-center gap-1.5">
                      <Phone className="h-3.5 w-3.5 text-[#E6B84C]" />
                      +91 {BUSINESS.phoneDisplay} / +91 {BUSINESS.secondaryPhoneDisplay}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Mail className="h-3.5 w-3.5 text-[#E6B84C]" />
                      {BUSINESS.email}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-[#E6B84C]" />
                      {BUSINESS.addressLine1}, Karimnagar
                    </span>
                  </div>
                </div>
                <a
                  href={supportWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-[#0B2E17] shadow-md transition hover:brightness-105"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Support
                </a>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
