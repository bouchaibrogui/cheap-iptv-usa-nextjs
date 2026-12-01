import Image from 'next/image';
import Link from 'next/link';
import { EMAIL, TRIAL_LINK, WHATSAPP_DISPLAY, waLink } from '@/lib/site';
import CtaPair, { PriceTagMark } from '@/components/CtaPair';

export default function Footer() {
  return (
    <footer className="bg-pine-deep text-emerald-100/80">
      <div className="border-b border-white/10">
        <div className="mx-auto max-w-3xl px-4 py-12 text-center">
          <PriceTagMark className="mx-auto h-10 w-10 text-accent" />
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white">Try before you pay</h2>
          <p className="mx-auto mt-2 max-w-xl text-emerald-100/85">
            Test every channel, every movie and every game free for 24 hours — no card details needed. Pay only when you are 100% convinced.
          </p>
          <CtaPair dark buyLabel="BUY NOW — SUBSCRIBE" trialLabel="START MY FREE 24-HOUR TRIAL" className="mx-auto mt-6 max-w-sm" />
          <p className="mt-4 text-xs text-emerald-100/60">No card details needed &nbsp;•&nbsp; 24 hours of full access &nbsp;•&nbsp; The trial simply stops — nothing is charged</p>
        </div>
      </div>
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <span className="inline-block rounded-xl bg-white px-3 py-2">
            <Image src="/logo-cheap-iptv-usa.svg" alt="Cheap IPTV USA logo" width={210} height={44} className="h-11 w-auto" loading="lazy" />
          </span>
          <p className="mt-4 text-sm leading-relaxed text-emerald-100/70">
            Budget IPTV for the USA: live channels, movies and series from $14.99 a month — with a free 24-hour trial first, so you can check the quality on your own TV before you spend anything.
          </p>
        </div>
        <nav aria-label="Explore">
          <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white">Explore</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link href="/about" className="hover:text-white">About Cheap IPTV USA</Link></li>
            <li><Link href="/plans" className="hover:text-white">Plans &amp; pricing</Link></li>
            <li><Link href="/reseller" className="hover:text-white">Reseller program</Link></li>
            <li><Link href="/blog" className="hover:text-white">Blog</Link></li>
            <li><Link href="/4kmedia-tv" className="hover:text-white">4K IPTV TV</Link></li>
            <li><Link href="/disclaimer" className="hover:text-white">Disclaimer</Link></li>
          </ul>
        </nav>
        <nav aria-label="Support">
          <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white">Support</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
            <li><a href={TRIAL_LINK} className="font-bold text-accent hover:text-white">Start your free 24-hour trial</a></li>
            <li><Link href="/installation-help" className="hover:text-white">Installation help</Link></li>
            <li><Link href="/refund-policy" className="hover:text-white">Refund policy</Link></li>
            <li><Link href="/privacy-policy" className="hover:text-white">Privacy policy</Link></li>
            <li><Link href="/terms-of-service" className="hover:text-white">Terms of service</Link></li>
          </ul>
        </nav>
        <div>
          <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white">Contact us</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><a href={waLink('hello cheap-iptv-usa.com, I need help.')} className="hover:text-white">WhatsApp — free trial &amp; support</a></li>
            <li>{WHATSAPP_DISPLAY}</li>
            <li><a href={`mailto:${EMAIL}`} className="hover:text-white">{EMAIL}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-xs text-emerald-100/60">
        © 2026 Cheap IPTV USA. All rights reserved. Cheap IPTV USA is an independent review and guide website and is not affiliated with any channel owner, broadcaster, or IPTV provider brand mentioned on this site. All trademarks belong to their respective owners.
      </div>
    </footer>
  );
}
