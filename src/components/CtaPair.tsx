import { BUY_LINK, TRIAL_LINK, waLink } from '@/lib/site';

export function PriceTagMark({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0l-8.2-8.2V3h9.4l8.8 8.8a2 2 0 0 1 0 2.8zM7.5 8a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z" />
    </svg>
  );
}
export const BoltMark = PriceTagMark;

/**
 * Stacked Buy + Free Trial CTA pair — Buy ALWAYS on top, Trial directly
 * underneath, same width. Used by every CTA group on the site (hero,
 * pricing, footer, article CTAs, install/reseller pages). The sticky
 * banner stays trial-only. buyMessage overrides the generic buy message
 * (plan-specific messages on pricing cards).
 */
export default function CtaPair({
  buyLabel = 'BUY NOW',
  trialLabel = 'START YOUR 24-HOUR FREE TRIAL',
  buyMessage,
  dark = false,
  className = '',
}: {
  buyLabel?: string;
  trialLabel?: string;
  buyMessage?: string;
  dark?: boolean;
  className?: string;
}) {
  const buyHref = buyMessage ? waLink(buyMessage) : BUY_LINK;
  return (
    <div className={`flex flex-col gap-2.5 ${className}`}>
      <a href={buyHref} className="btn-buy flex items-center justify-center gap-2 px-6 py-3 text-center text-sm font-bold">
        <PriceTagMark />
        {buyLabel}
      </a>
      <a
        href={TRIAL_LINK}
        className={`flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-center text-sm font-bold transition ${
          dark
            ? 'border-2 border-white/50 text-white hover:border-white hover:bg-white/10'
            : 'border-2 border-pine/25 bg-white text-pine hover:border-pine'
        }`}
      >
        {trialLabel}
      </a>
    </div>
  );
}
