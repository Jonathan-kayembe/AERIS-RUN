import Link from "next/link";

import { getDictionary } from "@/lib/dictionaries";
import { SiteLang } from "@/lib/i18n-shared";

type HeroProps = {
  lang: SiteLang;
};

export function Hero({ lang }: HeroProps) {
  const t = getDictionary(lang);

  return (
    <section className="overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#151b25] via-[#10151d] to-[#0b0d10] p-8 shadow-2xl md:p-12">
      <div className="grid gap-8 md:grid-cols-2 md:items-center">
        <div>
          <p className="mb-3 inline-block rounded-full border border-cyan-300/35 bg-cyan-300/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-cyan-200">
            {t.home.heroDrop}
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-white md:text-6xl">
            {t.home.heroTitle}
          </h1>
          <p className="mt-4 max-w-xl text-slate-300">{t.home.heroSubtitle}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/products"
              className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#0b0d10] transition hover:bg-slate-100"
            >
              {t.home.shopNow}
            </Link>
            <Link
              href="/checkout"
              className="rounded-full border border-white/30 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-white"
            >
              {t.home.goCheckout}
            </Link>
          </div>
        </div>
        <div className="rounded-2xl border border-white/15 bg-white/5 p-5">
          <div className="rounded-xl bg-gradient-to-br from-cyan-400/25 via-violet-500/20 to-pink-500/15 p-6 text-slate-100">
            <p className="text-sm uppercase tracking-[0.18em] text-cyan-200">
              {t.home.featured}
            </p>
            <p className="mt-2 text-2xl font-semibold">AERIS Velocity Pro</p>
            <p className="mt-2 text-sm text-slate-300">{t.home.featuredProductDesc}</p>
            <p className="mt-4 text-lg font-semibold">$189.00 CAD</p>
          </div>
        </div>
      </div>
    </section>
  );
}
