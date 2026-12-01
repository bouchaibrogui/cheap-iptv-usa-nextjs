import CtaPair, { PriceTagMark } from '@/components/CtaPair';

export default function TrialBanner({
  title = 'Try before you pay',
  text = 'Get 24 hours free — every channel, every movie, every game. No card needed, no risk, no pressure: see it with your own eyes first, and pay only when you are 100% convinced.',
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10" aria-label="Free trial">
      <div className="coupon-strip rounded-3xl p-1.5">
        <div className="coupon-dash rounded-2xl bg-pine-deep px-6 py-10 text-center text-white sm:px-10">
          <PriceTagMark className="mx-auto h-9 w-9 text-accent" />
          <p className="mt-3 text-sm font-black uppercase tracking-[0.25em] text-accent">Try before you pay</p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight">{title}</h2>
          <p className="mx-auto mt-2 max-w-xl text-emerald-100/90">{text}</p>
          <CtaPair dark buyLabel="BUY NOW — SUBSCRIBE" trialLabel="START MY FREE 24-HOUR TRIAL — NO CARD NEEDED" className="mx-auto mt-6 max-w-sm" />
          <p className="mt-4 text-xs text-emerald-100/70">
            No card details needed &nbsp;•&nbsp; 24 hours of full access &nbsp;•&nbsp; Cancel anytime — the trial simply stops
          </p>
          <p className="mt-2 text-xs text-emerald-100/60">
            Prefer to look first? <a href="/plans" className="font-bold text-accent">See all plans &amp; prices</a> — every plan includes the free trial.
          </p>
        </div>
      </div>
    </section>
  );
}
