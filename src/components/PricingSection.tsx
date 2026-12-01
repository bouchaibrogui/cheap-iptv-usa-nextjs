'use client';

import { useState } from 'react';
import { BASIC_FEATURES, BASIC_PLANS, PREMIUM_FEATURES, PREMIUM_PLANS, TRIAL_LINK, buyLinkForPlan } from '@/lib/site';
import { PriceTagMark } from '@/components/CtaPair';

function savingsPct(price: number, months: number, monthly: number): number {
  if (months <= 1) return 0;
  return Math.round((1 - price / (monthly * months)) * 100);
}

function PlanCard({ tier, name, price, perMonth, baseMonthly, features, badge }: {
  tier: 'Basic' | 'Premium'; name: string; price: number; perMonth?: string; baseMonthly: string; features: string[]; badge?: string;
}) {
  const [whole, cents] = price.toFixed(2).split('.');
  const popular = badge === 'MOST POPULAR';
  const months = name.startsWith('12') ? 12 : name.startsWith('6') ? 6 : name.startsWith('3') ? 3 : 1;
  const save = savingsPct(price, months, parseFloat(baseMonthly));
  return (
    <article className={`deal-card flex flex-col overflow-hidden ${popular ? 'ring-2 ring-accent' : ''}`}>
      <div className={`flex items-center justify-between px-5 py-3 ${popular ? 'bg-accent text-[#231303]' : 'bg-pine text-white'}`}>
        <h3 className="font-display text-base font-extrabold uppercase tracking-wider">{tier} — {name}</h3>
        {badge && (
          <span className={`flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-black ${popular ? 'bg-pine-deep text-white' : 'bg-white/15 text-white'}`}>
            <PriceTagMark className="h-3 w-3" />{badge}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        {save > 0 && <p className="w-fit rounded-full bg-deal-soft px-3 py-1 text-xs font-black text-pine">SAVE {save}% VS MONTHLY</p>}
        {perMonth && <p className="mt-2 text-xs text-slate-500">{perMonth} (instead of {'$'}{baseMonthly}/mo)</p>}
        <p className="mt-2 flex items-start text-pine-deep">
          <span className="mt-2 text-lg font-bold">$</span>
          <span className="font-display text-5xl font-extrabold leading-none">{whole}</span>
          <span className="mt-2 text-lg font-bold">.{cents}</span>
        </p>
        <p className="mt-1 text-xs font-semibold text-slate-500">{name.includes('devices') || name.includes('—') ? 'For the whole year' : `One-time payment for ${name}`}</p>
        <ul className="mt-5 flex-1 space-y-2 text-sm text-slate-600">
          {features.map((f) => (
            <li key={f} className="flex gap-2">
              <PriceTagMark className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
              <span>{f}</span>
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-col gap-2.5">
          <a href={buyLinkForPlan(tier, name, price)} className="btn-buy flex items-center justify-center gap-2 px-4 py-3 text-center text-sm font-bold">
            <PriceTagMark />
            BUY NOW — SUBSCRIBE
          </a>
          <a href={TRIAL_LINK} className="rounded-xl border-2 border-pine/25 bg-white px-4 py-3 text-center text-sm font-bold text-pine hover:border-pine">
            START FREE TRIAL — 24H FREE
          </a>
        </div>
        <p className="mt-3 text-center text-xs text-slate-500">
          Trial: full Premium access, no card needed. Pay only if convinced.
        </p>
      </div>
    </article>
  );
}

export default function PricingSection() {
  const [premium, setPremium] = useState(true);
  const tierGrid = (isPremium: boolean) => {
    const plans = isPremium ? PREMIUM_PLANS : BASIC_PLANS;
    const features = isPremium ? PREMIUM_FEATURES : BASIC_FEATURES;
    const tier = isPremium ? 'Premium' : 'Basic';
    const baseMonthly = isPremium ? '19.99' : '14.99';
    return (
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {plans.map((p) => (
          <PlanCard key={`${tier}-${p.name}`} tier={tier} name={p.name} price={p.price} perMonth={p.perMonth} baseMonthly={baseMonthly} features={features} badge={p.name === '12 months' ? 'MOST POPULAR' : p.name === '6 months' ? 'BEST VALUE' : undefined} />
        ))}
      </div>
    );
  };
  return (
    <section aria-label="Pricing plans">
      <div className="mb-8 flex justify-center">
        <div className="inline-flex rounded-xl border-2 border-pine/15 bg-emerald-50 p-1">
          <button onClick={() => setPremium(false)} className={`rounded-lg px-6 py-2.5 font-display text-sm font-extrabold uppercase tracking-wider ${!premium ? 'bg-pine-deep text-white' : 'text-slate-600'}`} aria-pressed={!premium}>Basic</button>
          <button onClick={() => setPremium(true)} className={`flex items-center gap-1.5 rounded-lg px-6 py-2.5 font-display text-sm font-extrabold uppercase tracking-wider ${premium ? 'btn-buy' : 'text-slate-600'}`} aria-pressed={premium}><PriceTagMark className="h-4 w-4" />Premium</button>
        </div>
      </div>
      <div className={premium ? '' : 'hidden'} aria-hidden={!premium}>
        {tierGrid(true)}
      </div>
      <div className={!premium ? '' : 'hidden'} aria-hidden={premium}>
        {tierGrid(false)}
      </div>
    </section>
  );
}
