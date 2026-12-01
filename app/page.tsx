import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import { Particles } from '@/components/Effects';
import PricingSection from '@/components/PricingSection';
import ArticleCard from '@/components/ArticleCard';
import CtaPair, { PriceTagMark } from '@/components/CtaPair';
import TrialBanner from '@/components/TrialBanner';
import { ARTICLES, FULL_ARTICLES } from '@/lib/articles';
import { CHANNELS, HOME_FAQ } from '@/lib/site';

export const metadata: Metadata = {
  title: {
    absolute: 'Cheap IPTV USA | Budget IPTV from $14.99/mo',
  },
  description:
    'Cheap IPTV in the USA from $14.99 a month: live channels, movies and series in HD and 4K, sports and PPV on Premium. Free 24-hour trial before you pay.',
  alternates: { canonical: 'https://cheap-iptv-usa.com/', languages: { en: 'https://cheap-iptv-usa.com/' } },
};

const digitalDelivery = {
  '@type': 'OfferShippingDetails',
  shippingRate: { '@type': 'MonetaryAmount', value: '0', currency: 'USD' },
  shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'US' },
  deliveryTime: {
    '@type': 'ShippingDeliveryTime',
    handlingTime: { '@type': 'QuantitativeValue', minValue: 0, maxValue: 0, unitCode: 'DAY' },
    transitTime: { '@type': 'QuantitativeValue', minValue: 0, maxValue: 1, unitCode: 'DAY' },
  },
};

const productJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: 'Cheap IPTV USA Budget IPTV Subscription',
  description: 'Budget IPTV subscription with live channels, movies and series in HD and 4K for viewers in the USA.',
  image: 'https://cheap-iptv-usa.com/hero-cheap-usa.jpg',
  brand: { '@type': 'Brand', name: 'Cheap IPTV USA' },
  offers: [
    { '@type': 'Offer', name: 'Basic 1 month', price: '14.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 3 months', price: '24.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 6 months', price: '39.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 months', price: '59.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 months 2 devices', price: '109.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 months 3 devices', price: '159.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 months 4 devices', price: '199.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 1 month', price: '19.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 3 months', price: '49.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 6 months', price: '79.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 months', price: '99.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 months 2 devices', price: '159.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 months 3 devices', price: '224.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 months 4 devices', price: '269.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
  ],
};

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://cheap-iptv-usa.com/' }],
};

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: HOME_FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

const TICKER = ['Basic 1 month — $14.99', 'Premium 1 month — $19.99', 'Premium 12 months — $99.99', 'Basic 12 months — $59.99', 'Premium 12 months, 2 devices — $159.99', 'Free 24-hour trial — no card needed'];

export default function HomePage() {
  const latest = FULL_ARTICLES.slice(0, 6);
  return (
    <div>
      <JsonLd data={[productJsonLd, faqJsonLd, breadcrumbJsonLd]} />
      {/* 1 — Coupon-strip hero */}
      <section className="relative overflow-hidden bg-pine-deep text-white">
        <Particles count={14} />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-14 lg:grid-cols-2 lg:py-20">
          <div>
            <p className="coupon-dash inline-block rounded-lg px-4 py-2 text-xs font-black uppercase tracking-[0.2em] text-accent">Deal of the day — free 24h trial</p>
            <h1 className="mt-5 font-display text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
              Cheap IPTV in the USA, <span className="text-accent">without the cheap feeling.</span>
            </h1>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-emerald-100/90">
              Live TV, movies and series from $14.99 a month. Premium — the full service with sports, PPV and 4K — from $19.99 a month, or $99.99 for the whole year. Start with a free 24-hour trial and check it on your own TV before you spend a dollar.
            </p>
            <div className="mt-7 grid max-w-md grid-cols-3 gap-3 text-center">
              <div className="rounded-xl bg-white/10 px-2 py-3"><p className="font-display text-2xl font-extrabold text-accent">$14.99</p><p className="mt-0.5 text-xs text-emerald-100/80">Basic / month</p></div>
              <div className="rounded-xl bg-white/10 px-2 py-3"><p className="font-display text-2xl font-extrabold text-accent">$99.99</p><p className="mt-0.5 text-xs text-emerald-100/80">Premium / year</p></div>
              <div className="rounded-xl bg-white/10 px-2 py-3"><p className="font-display text-2xl font-extrabold text-accent">24h</p><p className="mt-0.5 text-xs text-emerald-100/80">Free trial</p></div>
            </div>
            <CtaPair buyLabel="BUY NOW — FROM $14.99/MO" trialLabel="START MY FREE 24-HOUR TRIAL — NO CARD NEEDED" className="mt-7 max-w-md" />
            <p className="mt-3 text-sm text-emerald-100/70">No card details needed &nbsp;•&nbsp; Full access for 24 hours &nbsp;•&nbsp; Pay only when you are 100% convinced</p>
          </div>
          <div className="relative">
            <div className="overflow-hidden rounded-3xl border-4 border-accent/60 shadow-2xl">
              <Image src="/hero-cheap-usa.jpg" alt="Cheap IPTV USA — budget IPTV with live channels, movies and sports in the USA" width={1600} height={900} className="kenburns h-full w-full object-cover" priority />
            </div>
            <div className="coupon-dash absolute -bottom-5 left-4 rounded-2xl bg-white px-5 py-4 text-slate-900 shadow-xl sm:left-8">
              <p className="flex items-center gap-2 text-sm font-black uppercase tracking-wider text-pine"><PriceTagMark className="h-5 w-5 text-brand" /> Premium 12 months</p>
              <p className="mt-1 font-display text-3xl font-extrabold">$99.99 <span className="text-base font-bold text-slate-500">/ year — about $8.33 a month</span></p>
            </div>
          </div>
        </div>
      </section>

      {/* 2 — Deal ticker */}
      <div className="overflow-hidden border-y-2 border-accent/50 bg-accent py-2.5" aria-hidden="true">
        <div className="deal-ticker flex w-max gap-10 whitespace-nowrap font-display text-sm font-extrabold uppercase tracking-wider text-[#231303]">
          {[...TICKER, ...TICKER, ...TICKER].map((t, i) => (
            <span key={i} className="flex items-center gap-2"><PriceTagMark className="h-4 w-4" />{t}</span>
          ))}
        </div>
      </div>

      {/* 3 — Deal grid: what the money buys */}
      <section className="mx-auto max-w-7xl px-4 py-14">
        <h2 className="text-center font-display text-3xl font-extrabold tracking-tight text-pine-deep sm:text-4xl">What your money actually buys</h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600">No vague promises. These are the numbers on the plans page — the same ones you can test free for 24 hours.</p>
        <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { t: '57,000+ live channels', d: 'Premium: local US networks — ABC, NBC, CBS, FOX — plus ESPN, NFL Network, NBA TV, TNT, TBS, AMC, FX and international channels.', price: 'Premium' },
            { t: '185,000+ movies & series', d: 'Premium video-on-demand: new releases, classics, box sets and full seasons, ready to stream in up to 4K.', price: 'Premium' },
            { t: '10,000+ channels on Basic', d: 'Basic keeps the price at $14.99 a month with 10,000+ channels and 80,000 movies and series in HD and Full HD.', price: 'Basic' },
            { t: 'Sports & PPV included', d: 'Premium covers NFL, NBA, UFC pay-per-view, boxing, the Champions League, HBO, Showtime and Starz.', price: 'Premium' },
          ].map((c) => (
            <article key={c.t} className="deal-card flex flex-col p-6">
              <p className="w-fit rounded-full bg-deal-soft px-3 py-1 text-xs font-black uppercase tracking-wider text-pine">{c.price}</p>
              <h3 className="mt-3 text-lg font-bold text-slate-900">{c.t}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{c.d}</p>
            </article>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {CHANNELS.map((c) => (
            <span key={c} className="rounded-full border border-emerald-600/40 bg-emerald-50 px-4 py-1.5 text-sm font-semibold text-brand-dark">{c}</span>
          ))}
        </div>
      </section>

      {/* 4 — Budget math */}
      <section className="bg-emerald-50/70 py-14">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-pine-deep sm:text-4xl">Do the maths before you pay for cable again</h2>
              <p className="mt-4 leading-relaxed text-slate-600">
                A yearly Premium plan costs $99.99 — about $8.33 a month. A monthly Premium plan is $19.99. Basic is $14.99 a month, or $59.99 for a year — about $4.99 a month. Pull up your last cable or streaming bills, add them up, and compare them with those four numbers. For a lot of households in the USA, the gap is the whole point of a budget service.
              </p>
              <p className="mt-3 leading-relaxed text-slate-600">
                The longer plans are where the saving sits: 12 months of Premium at $99.99 costs less than five months at the $19.99 monthly price. If you are not sure the service suits you, do not buy a year first — take the free 24-hour trial, watch your own channels in the evening, and only then pick a length.
              </p>
              <p className="mt-4"><Link href="/blog/cheap-iptv-vs-cable-cost-usa" className="font-bold text-brand-dark">Read the full cable-cost comparison →</Link></p>
            </div>
            <div className="deal-card overflow-hidden">
              <table className="w-full text-sm">
                <thead><tr className="bg-pine text-left text-white"><th className="p-3">Plan</th><th className="p-3">You pay</th><th className="p-3">Per month</th></tr></thead>
                <tbody className="text-slate-700">
                  <tr><td className="border-t border-slate-200 p-3 font-bold">Basic — 1 month</td><td className="border-t border-slate-200 p-3">$14.99</td><td className="border-t border-slate-200 p-3">$14.99</td></tr>
                  <tr><td className="border-t border-slate-200 p-3 font-bold">Basic — 12 months</td><td className="border-t border-slate-200 p-3">$59.99</td><td className="border-t border-slate-200 p-3">$4.99</td></tr>
                  <tr><td className="border-t border-slate-200 p-3 font-bold">Premium — 1 month</td><td className="border-t border-slate-200 p-3">$19.99</td><td className="border-t border-slate-200 p-3">$19.99</td></tr>
                  <tr><td className="border-t border-slate-200 p-3 font-bold">Premium — 12 months</td><td className="border-t border-slate-200 p-3">$99.99</td><td className="border-t border-slate-200 p-3">$8.33</td></tr>
                  <tr><td className="border-t border-slate-200 p-3 font-bold">Premium — 12 mo, 4 devices</td><td className="border-t border-slate-200 p-3">$269.99</td><td className="border-t border-slate-200 p-3">$22.50</td></tr>
                </tbody>
              </table>
              <p className="border-t border-slate-200 bg-emerald-50 px-4 py-3 text-xs text-slate-500">Per-month figures are the plan price divided by its length. See the full list on the <Link href="/plans" className="font-bold text-brand-dark">plans page</Link>.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5 — Pricing */}
      <section className="mx-auto max-w-7xl px-4 py-14">
        <h2 className="text-center font-display text-3xl font-extrabold tracking-tight text-pine-deep sm:text-4xl">Deals &amp; prices</h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600">Basic or Premium — flip the switch and every price updates. Every plan starts with a free 24-hour trial, no card details needed.</p>
        <div className="mt-10"><PricingSection /></div>
        <p className="mt-6 text-center text-sm text-slate-500">Worried about paying first? <Link href="/blog/cheap-iptv-with-free-trial-usa" className="font-bold text-brand-dark">Read how the free trial works</Link> — or start one now.</p>
      </section>

      {/* 6 — Honest answers: scam / buffering fears */}
      <section className="mx-auto max-w-7xl px-4 pb-14">
        <div className="grid gap-5 lg:grid-cols-3">
          {[
            { t: '“Is this a scam?”', d: 'Fair question — cheap IPTV has earned the suspicion. That is why the trial exists: you pay nothing first, you test the real service free for 24 hours with no card details, and you see the channels and the quality on your own TV before you decide. If it does not work for you, you walk away and pay nothing.' },
            { t: '“Will it buffer every evening?”', d: 'Buffering is the fear that kills most budget services — and the one thing a review cannot prove. Test it yourself: start the trial, watch your most-watched channel at peak evening time, try a 4K movie, and check a live game. One evening on your own internet tells you more than any promise on this page.' },
            { t: '“What if I need help setting it up?”', d: 'Setup takes about five minutes on most devices — Firestick, Smart TV, Android, iPhone, Apple TV, Windows and Mac. The install page walks through every device, and if you get stuck, message us on WhatsApp and we walk you through it, step by step, free.' },
          ].map((c) => (
            <article key={c.t} className="deal-card p-6">
              <h3 className="text-lg font-bold text-slate-900">{c.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{c.d}</p>
            </article>
          ))}
        </div>
      </section>

      <TrialBanner />

      {/* 7 — Latest deals (articles) */}
      <section className="mx-auto max-w-7xl px-4 pb-14">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-pine-deep">Latest budget guides</h2>
            <p className="mt-2 text-slate-600">Cheap IPTV, compared honestly — prices, devices, sports, and the traps to avoid.</p>
          </div>
          <Link href="/blog" className="hidden shrink-0 font-bold text-brand-dark sm:block">All articles →</Link>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {latest.map((a) => <ArticleCard key={a.slug} article={a} />)}
        </div>
        <p className="mt-6 sm:hidden"><Link href="/blog" className="font-bold text-brand-dark">All articles →</Link></p>
      </section>

      {/* 8 — FAQ */}
      <section className="mx-auto max-w-4xl px-4 pb-16">
        <h2 className="text-center font-display text-3xl font-extrabold tracking-tight text-pine-deep">Frequently asked questions</h2>
        <div className="mt-8 space-y-4">
          {HOME_FAQ.slice(0, 6).map((f) => (
            <details key={f.q} className="deal-card p-5">
              <summary className="cursor-pointer font-semibold text-slate-900">{f.q}</summary>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.a}</p>
            </details>
          ))}
        </div>
        <p className="mt-6 text-center text-sm text-slate-500">More answers on the <Link href="/plans" className="font-bold text-brand-dark">plans page</Link> and the <Link href="/blog" className="font-bold text-brand-dark">blog</Link>.</p>
      </section>
    </div>
  );
}
