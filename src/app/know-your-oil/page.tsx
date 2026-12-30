'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  MapPin,
  Minus,
  Phone,
  ShieldCheck,
  Scale,
  Factory,
  Droplets,
  Package,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { BUSINESS } from '@/data/site';
import { useStore } from '@/context/StoreContext';
import { Reveal } from '@/components/motion/Reveal';

const PROCESS_STEPS = [
  {
    num: '01',
    icon: Scale,
    titleEn: 'Bulk Wholesale Groundnut Grading',
    titleTe: 'హోల్‌సేల్ గ్రేడింగ్ పల్లీల ఎంపిక',
    descEn:
      'Groundnut prices in the market depend on size, grading, and count. Because we procure quality kernels in bulk at wholesale rates, we keep raw material cost fair without compromising purity.',
    descTe:
      'మార్కెట్లో పల్లీల ధర వాటి సైజు, గ్రేడింగ్ మరియు కౌంట్ ఆధారంగా ఉంటుంది. మేము హోల్‌సేల్‌లో పెద్ద మొత్తంలో మంచి నాణ్యమైన పల్లీలను సేకరించడం వల్ల ధరను తక్కువగా ఉంచగలుగుతున్నాము.',
  },
  {
    num: '02',
    icon: Factory,
    titleEn: 'Proven Expeller Extraction (1950s Tradition)',
    titleTe: '1950ల నాటి ఆయిల్ మిల్ ఎక్స్‌పెల్లర్ పద్ధతి',
    descEn:
      'Expeller oil mills have served Indian families since before 1950. Our established, low-maintenance system delivers strong oil yield efficiently — without following trendy labels or charging extra.',
    descTe:
      'ఆయిల్ మిల్లుల విధానం కొత్తది కాదు — 1950ల నుంచే వాడుకలో ఉంది. నిర్వహణ ఖర్చు తక్కువగా ఉండే మా మిల్ సిస్టమ్ ద్వారా అధిక నూనె దిగుబడితో స్వచ్ఛమైన నూనెను తయారు చేస్తాము.',
  },
  {
    num: '03',
    icon: Droplets,
    titleEn: 'Natural Double Cloth-Plate Filtration',
    titleTe: 'సహజమైన డబుల్ ఫిల్టర్ (కెమికల్స్ లేకుండా)',
    descEn:
      'Freshly extracted groundnut oil is passed purely through our cloth plate filter press twice. Zero chemical refining, zero harsh additives, and not cold-pressed or organic — simply honest filtered oil.',
    descTe:
      'ఎక్స్‌పెల్లర్ ద్వారా తీసిన నూనెను ఎలాంటి కెమికల్స్ లేదా రిఫైనింగ్ ప్రాసెస్ లేకుండా, సహజంగా రెండు సార్లు క్లాత్ ప్లేట్ ఫిల్టర్ చేసి అందిస్తాము.',
  },
  {
    num: '04',
    icon: Package,
    titleEn: 'Fresh Packing & Live Mill Transparency',
    titleTe: 'తాజా ప్యాకింగ్ & ప్రత్యక్ష పరిశీలన',
    descEn:
      'Sealed into 500ml–15KG bottles, cans, tins, and pouches directly inside our Gangadhara X Road mill. Customers are welcome anytime to watch fresh oil flow live and decide for themselves.',
    descTe:
      '500ml నుండి 15KG వరకు బాటిల్స్, క్యాన్స్, టిన్స్ మరియు పౌచెస్‌లో ప్యాక్ చేస్తాము. మా మిల్ రన్నింగ్‌లో ఉన్నప్పుడు స్వయంగా వచ్చి కళ్ళెదుటే నూనె చూసి నిర్ణయం తీసుకోవచ్చు.',
  },
];

const QA_ITEMS = [
  {
    num: '01',
    qEn: 'Is wood-press or bullock-press oil the only pure option? How do oil mills compare?',
    qTe: 'ఎద్దు గానుగ లేదా చెక్క గానుగ నూనె మాత్రమే శ్రేష్ఠమైనదా? మోటార్తో తిప్పే మిల్లులకు తేడా ఏమిటి?',
    aEn: 'In earlier decades without electricity, bullocks were used to rotate oil presses. Today, the same task can be performed smoothly and efficiently using modern motors. Every method produces groundnut oil — traditional bullock operation is no longer a necessity to achieve natural purity.',
    aTe: 'పూర్వం విద్యుత్ సౌకర్యం లేని రోజుల్లో గానుగలను ఎద్దులతో తిప్పేవారు. ఇప్పుడు అదే పనిని మోటార్ల ద్వారా కూడా సమర్థవంతంగా చేయవచ్చు. కాబట్టి ఎద్దులతో నడిపితేనే నూనె నాణ్యంగా వస్తుందనుకోవడం సరైనది కాదు; ఆధునిక పద్ధతిలోనూ సహజమైన నాణ్యతను పొందవచ్చు.',
  },
  {
    num: '02',
    qEn: 'If other shops charge ₹400–₹450 per KG, how do you offer ₹280 per KG?',
    qTe: 'మార్కెట్లో గానుగ నూనె ధర ₹400–₹450 ఉంటే, మీ వద్ద ₹280 కే ఎలా ఇవ్వగలుగుతున్నారు?',
    aEn: 'Different systems carry very different operating costs. Because our mill has low maintenance expenses, achieves higher oil yield from groundnuts, and purchases raw groundnuts wholesale in bulk, we can honestly offer 100% pure groundnut oil at ₹280 per KG (₹140 for 500ml).',
    aTe: 'గానుగల్లో నూనె తీయడానికి తయారీ మరియు నిర్వహణ ఖర్చు ఎక్కువ అవుతుంది. మా మిల్లులో నిర్వహణ ఖర్చు తక్కువగా ఉండటం, పల్లీల నుంచి మంచి దిగుబడి రావడం, మరియు హోల్‌సేల్‌లో పెద్ద మొత్తంలో పల్లీలను కొనుగోలు చేయడం వల్ల కేవలం ₹280 కే అందించగలుగుతున్నాము.',
  },
  {
    num: '03',
    qEn: 'What about rumours regarding groundnut quality?',
    qTe: 'మీరు నాణ్యత లేని పల్లీలు వాడుతున్నారని వచ్చే ప్రచారంలో నిజమెంత?',
    aEn: 'There is no truth in that. Market groundnut prices depend on size, grading, and count. Even decades ago, farmers brought whole groundnuts directly to oil mills. We source good-quality groundnuts in bulk at wholesale rates.',
    aTe: 'ఇందులో ఎలాంటి నిజం లేదు. మార్కెట్లో పల్లీల ధర వాటి సైజు, గ్రేడింగ్ మరియు కౌంట్ ఆధారంగా ఉంటుంది. గతంలో రైతులు పొట్టు, మట్టితో సహా కాయలను మిల్లుకు తెచ్చి నూనె పట్టించేవారు. మేము మంచి నాణ్యమైన పల్లీలనే హోల్‌సేల్‌లో సేకరించి నూనె తీస్తాము.',
  },
  {
    num: '04',
    qEn: 'Is your oil organic, cold-pressed, or chemically refined?',
    qTe: 'మీ నూనె ఆర్గానిక్ లేదా కోల్డ్ ప్రెస్ నూనెనా? దీని తయారీ విధానం ఏమిటి?',
    aEn: 'We are completely transparent: our oil is NOT organic, NOT cold-pressed, and NOT chemically refined. We extract it using our oil expeller and naturally double filter it with zero refining chemicals.',
    aTe: 'మాది ఆర్గానిక్ పల్లీలతో చేసినది కాదు, అలాగని కోల్డ్ ప్రెస్ నూనె కూడా కాదు, రిఫైన్డ్ నూనె అంతకన్నా కాదు. మేము ఆయిల్ ఎక్స్‌పెల్లర్ ద్వారా నూనె తీసి, సహజంగా డబుల్ ఫిల్టర్ చేసి మాత్రమే విక్రయిస్తాము. ఎలాంటి కెమికల్స్ వాడము.',
  },
  {
    num: '05',
    qEn: 'How long have expeller oil mills been serving families?',
    qTe: 'ఆయిల్ మిల్లులు ఆరోగ్యానికి సురక్షితమేనా? ఇవి ఎప్పటి నుండి వాడుకలో ఉన్నాయి?',
    aEn: 'Oil mills are not new — they have been widely used since the 1950s. Laxmi Oil Mill itself has been serving families in Karimnagar, Telangana for over 20 years.',
    aTe: 'ఆయిల్ మిల్లుల విధానం కొత్తది కాదు. దాదాపు 1950ల నుంచే విస్తృతంగా అందుబాటులో ఉన్నాయి. మేము స్వయంగా గత 20 సంవత్సరాలుగా విజయవంతంగా మిల్లును నడుపుతున్నాము.',
  },
  {
    num: '06',
    qEn: 'How can customers verify purity for themselves?',
    qTe: 'మీ నూనె స్వచ్ఛమైనదని వినియోగదారులు ఎలా నిర్ధారించుకోవాలి?',
    aEn: 'You do not have to trust words or social media claims blindly. Visit our running mill at Gangadhara X Road, Karimnagar anytime to see fresh groundnut oil flowing directly from the expeller in front of your eyes, ask any question, and decide.',
    aTe: 'మాటలను లేదా సోషల్ మీడియా ప్రచారాలను గుడ్డిగా నమ్మాల్సిన అవసరం లేదు. మా ఆయిల్ మిల్ నడుస్తున్నప్పుడు స్వయంగా వచ్చి, కళ్ళెదుటే ధారగా కారే స్వచ్ఛమైన పల్లినూనెను చూసి, పరిశీలించిన తర్వాతే నిర్ణయం తీసుకోవచ్చు.',
  },
];

export default function KnowYourOilPage() {
  const { lang, setLang } = useStore();
  const [openQa, setOpenQa] = useState<number | null>(0);
  const isTe = lang === 'te';

  return (
    <div className="min-h-screen bg-[#FBF6EC] text-obsidian-900 pt-28 pb-24">
      {/* Hero Banner */}
      <section className="mx-auto max-w-[1280px] px-5 sm:px-8 pt-6 pb-16">
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="inline-flex items-center gap-2 rounded-full border border-gold-400/45 bg-ivory-50 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.24em] text-crimson-700">
              <ShieldCheck className="h-3.5 w-3.5" />
              {isTe ? 'నిజాయితీ గల నూనె సమాచారం' : 'Complete Process Transparency'}
            </p>

            {/* Inline Language Toggle */}
            <div className="inline-flex rounded-full border border-obsidian-700/15 bg-[#F4EAD7] p-1">
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
                  !isTe ? 'bg-crimson-600 text-ivory-50 shadow-sm' : 'text-[#5C402D]'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => setLang('te')}
                className={`rounded-full px-4 py-1.5 text-xs font-bold font-telugu transition ${
                  isTe ? 'bg-crimson-600 text-ivory-50 shadow-sm' : 'text-[#5C402D]'
                }`}
              >
                తెలుగు
              </button>
            </div>
          </div>

          <h1 className="mt-6 max-w-4xl font-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight">
            {isTe ? (
              <span className="font-telugu">
                మా నూనె <em className="italic text-crimson-600">తయారీ విధానం</em> & అసలు తేడా
              </span>
            ) : (
              <>
                Our Exact Process & <em className="italic text-crimson-600">Major Difference</em>
              </>
            )}
          </h1>

          <p className="mt-5 max-w-3xl text-base sm:text-lg leading-relaxed text-[#4F3524]">
            {isTe
              ? 'ఎలాంటి ట్రెండింగ్ పేర్లను అనుసరించకుండా, ఎవరినీ విమర్శించకుండా — మా 20 ఏళ్ల లక్ష్మీ ఆయిల్ మిల్‌లో స్వచ్ఛమైన డబుల్ ఫిల్టర్ పల్లినూనెను ఎలా తయారు చేస్తామో, ₹280/KG కే ఎలా అందిస్తున్నామో పూర్తిగా తెలుసుకోండి.'
              : 'Without following hype trends or criticizing anyone — understand honestly what Laxmi Oil Mill groundnut oil IS, what it IS NOT, how it is made, and why it is fairly priced at ₹280/KG.'}
          </p>

          {/* Honesty Pills */}
          <div className="mt-7 flex flex-wrap gap-2.5">
            {(isTe
              ? ['డబుల్ ఫిల్టర్', 'రిఫైన్డ్ కాదు', 'కోల్డ్ ప్రెస్ కాదు', 'ఆర్గానిక్ కాదు', 'కెమికల్స్ లేవు', '20+ ఏళ్ల అనుభవం']
              : ['Double Filtered', 'NOT Refined', 'NOT Cold-Pressed', 'NOT Organic', 'Zero Refining Chemicals', '20+ Years Mill Legacy']
            ).map((badge) => (
              <span
                key={badge}
                className="rounded-full border border-gold-400/50 bg-ivory-50 px-4 py-1.5 text-xs font-bold tracking-wide text-crimson-700 shadow-sm"
              >
                {badge}
              </span>
            ))}
          </div>
        </Reveal>
      </section>

      {/* 4-Step Real Process */}
      <section className="bg-[#F4EAD7] py-20 border-y border-gold-400/25">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <Reveal className="mb-12">
            <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-gold-600">
              {isTe ? 'దశల వారీ విధానం' : 'Step-By-Step Process'}
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-semibold">
              {isTe ? (
                <span className="font-telugu">పల్లీల నుండి <em className="italic text-crimson-600">స్వచ్ఛమైన నూనె</em> వరకు</span>
              ) : (
                <>From Groundnuts to <em className="italic text-crimson-600">Pure Filtered Oil</em></>
              )}
            </h2>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-2">
            {PROCESS_STEPS.map((step, idx) => (
              <Reveal key={step.num} delay={idx * 0.06}>
                <div className="flex h-full gap-5 rounded-3xl border border-gold-400/30 bg-ivory-50 p-6 sm:p-8 shadow-sm">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-crimson-600 text-ivory-50 shadow-sm">
                    <step.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold-600">
                      Step {step.num}
                    </span>
                    <h3 className={`mt-1 font-display text-2xl font-semibold text-obsidian-900 ${isTe ? 'font-telugu' : ''}`}>
                      {isTe ? step.titleTe : step.titleEn}
                    </h3>
                    <p className={`mt-2.5 text-sm leading-relaxed text-[#5C402D] ${isTe ? 'font-telugu' : ''}`}>
                      {isTe ? step.descTe : step.descEn}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Major Difference Comparison Table */}
      <section className="mx-auto max-w-[1280px] px-5 sm:px-8 py-20">
        <Reveal className="mb-10 text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-gold-600">
            {isTe ? 'స్పష్టమైన పోలిక' : 'Factual Comparison'}
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-5xl font-semibold">
            {isTe ? (
              <span className="font-telugu">ప్రధాన <em className="italic text-crimson-600">తేడాలు</em></span>
            ) : (
              <>The <em className="italic text-crimson-600">Major Difference</em></>
            )}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-[#5C402D]">
            {isTe
              ? 'ప్రతి విధానానికి దాని స్వంత ఖర్చు మరియు పద్ధతి ఉంటుంది. ఏది మీ కుటుంబానికి సరిపోతుందో అవగాహనతో ఎంచుకోండి.'
              : 'Every method has its own operating model and cost. We share these facts respectfully so you can decide with full clarity.'}
          </p>
        </Reveal>

        <Reveal>
          <div className="overflow-x-auto rounded-3xl border border-gold-400/35 bg-ivory-50 shadow-md">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="bg-[#321E12] text-ivory-50">
                <tr>
                  <th className="p-5 font-display text-base">Feature</th>
                  <th className="p-5 font-display text-base text-gold-200">
                    Laxmi Oil Mill (Double Filtered)
                  </th>
                  <th className="p-5 font-display text-base">Cold-Press / Wood-Press Shops</th>
                  <th className="p-5 font-display text-base">Chemically Refined Oils</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-obsidian-700/10">
                {[
                  ['Extraction System', 'Proven Expeller Mill (1950s tradition)', 'Wooden / Bullock / Small Press', 'Industrial Solvent Extraction'],
                  ['Chemical Refining', 'No — Zero chemicals', 'No', 'Yes — Bleached & Deodorized'],
                  ['Filtration', 'Natural Double Cloth-Plate Filter', 'Settling / Light Filter', 'Chemical Processing'],
                  ['Claims Cold-Press / Organic?', 'No — Honest Positioning', 'Usually marketed as such', 'No'],
                  ['Typical Price / KG', '₹280 / KG (₹140 / 500ml)', '₹400 – ₹450 / KG', 'Varies by brand'],
                  ['Maintenance & Crushing Cost', 'Low (bulk wholesale + efficient mill)', 'Higher crushing & upkeep cost', 'Large factory scale'],
                  ['Can You Watch It Live?', 'Yes — Visit Gangadhara X Road Mill', 'Depends on shop', 'No'],
                ].map(([label, laxmi, cold, ref]) => (
                  <tr key={label} className="hover:bg-[#FBF6EC]/70">
                    <td className="p-4 sm:p-5 font-semibold text-obsidian-900">{label}</td>
                    <td className="p-4 sm:p-5 font-semibold text-crimson-700 bg-gold-300/10">
                      <span className="inline-flex items-center gap-1.5">
                        <Check className="h-4 w-4 text-green-700 shrink-0" />
                        {laxmi}
                      </span>
                    </td>
                    <td className="p-4 sm:p-5 text-[#5C402D]">{cold}</td>
                    <td className="p-4 sm:p-5 text-[#6B4A33]">
                      <span className="inline-flex items-center gap-1.5">
                        {ref.startsWith('Yes') && <Minus className="h-3.5 w-3.5 text-amber-700" />}
                        {ref}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </section>

      {/* Why ₹280/KG (3 Honest Pillars) */}
      <section className="bg-[#EDE0C8] py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                titleEn: 'Bulk Wholesale Procurement',
                titleTe: 'హోల్‌సేల్ పల్లీల సేకరణ',
                descEn: 'Buying graded groundnuts in large wholesale quantities keeps our raw material cost genuinely lower.',
                descTe: 'గ్రేడింగ్ చేసిన మంచి పల్లీలను హోల్‌సేల్‌లో పెద్ద మొత్తంలో కొనడం వల్ల ఖర్చు తగ్గుతుంది.',
              },
              {
                titleEn: 'Higher Natural Oil Yield',
                titleTe: 'అధిక నూనె దిగుబడి',
                descEn: 'Our established expeller mill extracts oil efficiently from every batch of groundnuts.',
                descTe: 'మా ఎక్స్‌పెల్లర్ మిల్ సిస్టమ్ ప్రతి బ్యాచ్ నుండి సమర్థవంతమైన దిగుబడిని ఇస్తుంది.',
              },
              {
                titleEn: 'Low-Maintenance System',
                titleTe: 'తక్కువ నిర్వహణ ఖర్చు',
                descEn: 'Simple, reliable machinery means very low maintenance overhead — passed straight to you as fair ₹280/KG pricing.',
                descTe: 'నమ్మకమైన మిల్ సిస్టమ్ వల్ల నిర్వహణ ఖర్చు తక్కువ — అందుకే ₹280/KG కే అందించగలము.',
              },
            ].map((item, idx) => (
              <Reveal key={item.titleEn} delay={idx * 0.08}>
                <div className="h-full rounded-3xl border border-gold-400/35 bg-ivory-50 p-7 shadow-sm">
                  <CheckCircle2 className="h-7 w-7 text-crimson-600" />
                  <h3 className={`mt-4 font-display text-2xl font-semibold ${isTe ? 'font-telugu' : ''}`}>
                    {isTe ? item.titleTe : item.titleEn}
                  </h3>
                  <p className={`mt-2.5 text-sm leading-relaxed text-[#5C402D] ${isTe ? 'font-telugu' : ''}`}>
                    {isTe ? item.descTe : item.descEn}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* All 6 Real Owner–Customer Q&As (Interactive Text, NOT Image!) */}
      <section className="mx-auto max-w-4xl px-5 sm:px-8 py-20">
        <Reveal className="text-center mb-12">
          <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-gold-600">
            {isTe ? 'యజమాని - వినియోగదారుల మధ్య ప్రశ్నోత్తరాలు' : 'Owner & Customer Q&A'}
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-5xl font-semibold">
            {isTe ? (
              <span className="font-telugu">6 ముఖ్య <em className="italic text-crimson-600">ప్రశ్నలు & సమాధానాలు</em></span>
            ) : (
              <>6 Honest <em className="italic text-crimson-600">Questions & Answers</em></>
            )}
          </h2>
        </Reveal>

        <div className="space-y-3.5">
          {QA_ITEMS.map((item, idx) => {
            const isOpen = openQa === idx;
            return (
              <div
                key={item.num}
                className="overflow-hidden rounded-2xl border border-gold-400/35 bg-ivory-50 shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => setOpenQa(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <div className="flex items-start gap-3.5">
                    <span className="mt-0.5 rounded-lg bg-crimson-600 px-2.5 py-1 text-xs font-bold text-ivory-50">
                      Q{item.num}
                    </span>
                    <span className={`font-display text-lg sm:text-xl font-semibold text-obsidian-900 ${isTe ? 'font-telugu' : ''}`}>
                      {isTe ? item.qTe : item.qEn}
                    </span>
                  </div>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-crimson-600 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28 }}
                    >
                      <p className={`px-6 pb-6 pl-16 text-sm sm:text-base leading-relaxed text-[#4F3524] ${isTe ? 'font-telugu' : ''}`}>
                        {isTe ? item.aTe : item.aEn}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      {/* Final Visit Mill CTA */}
      <section className="mx-auto max-w-[1100px] px-5 sm:px-8">
        <Reveal>
          <div className="rounded-[2.5rem] bg-gradient-to-br from-[#7E161B] via-[#5E1114] to-[#3B1E11] p-8 sm:p-14 text-center text-ivory-50 shadow-xl">
            <h2 className={`font-display text-3xl sm:text-5xl font-semibold ${isTe ? 'font-telugu' : ''}`}>
              {isTe
                ? 'మాటలు కాదు — మా మిల్‌కు వచ్చి ప్రత్యక్షంగా చూడండి'
                : 'Don’t Just Take Our Word — Visit Our Running Mill'}
            </h2>
            <p className={`mx-auto mt-4 max-w-2xl text-sm sm:text-base text-ivory-100/85 ${isTe ? 'font-telugu' : ''}`}>
              {isTe
                ? 'గంగాధర ఎక్స్ రోడ్, కరీంనగర్, తెలంగాణ – 505445. ఎప్పుడు వీలైతే అప్పుడు వచ్చి స్వచ్ఛమైన పల్లినూనెను చూసి, మీ సందేహాలను అడిగి తెలుసుకోండి.'
                : 'Gangadhara X Road, Karimnagar, Telangana – 505445. Watch fresh groundnut oil flow directly from the expeller and decide with complete confidence.'}
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-full bg-gold-300 px-7 py-3.5 text-sm font-bold text-obsidian-950 hover:bg-gold-200"
              >
                Shop Oil Packs <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={BUSINESS.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-ivory-50/40 px-7 py-3.5 text-sm font-semibold text-ivory-50 hover:bg-ivory-50/10"
              >
                <MapPin className="h-4 w-4" /> Open Google Maps
              </a>
              <a
                href={`tel:${BUSINESS.phoneTel}`}
                className="inline-flex items-center gap-2 rounded-full border border-ivory-50/40 px-7 py-3.5 text-sm font-semibold text-ivory-50 hover:bg-ivory-50/10"
              >
                <Phone className="h-4 w-4" /> {BUSINESS.phoneDisplay}
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
