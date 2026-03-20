import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { getDictionary } from "@/lib/dictionaries";
import { getServerLang } from "@/lib/i18n";

const SUPPORT_EMAIL = "support@aeris.run";

const footerLinkClass =
  "group flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-slate-400 transition-all duration-200 hover:bg-white/[0.08] hover:text-white hover:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.1)] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b0d10]";

export async function Footer() {
  const lang = await getServerLang();
  const t = getDictionary(lang);

  return (
    <footer className="border-t border-white/10 bg-[#0b0d10]">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-12 text-sm md:grid-cols-4 md:gap-12 md:px-6">
        <div className="md:pr-2">
          <Link
            href="/"
            className="inline-flex rounded-lg text-base font-semibold tracking-tight text-white transition hover:text-cyan-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/50"
          >
            AERIS RUN
          </Link>
          <p className="mt-3 max-w-xs leading-relaxed text-slate-400">{t.footer.baseline}</p>
        </div>

        <nav aria-label={t.footer.shop} className="flex flex-col">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.15em] text-slate-500">{t.footer.shop}</p>
          <ul className="flex flex-col gap-1">
            <li>
              <Link href="/products?type=running-shoes" className={footerLinkClass}>
                <span>{t.footer.shoes}</span>
                <ChevronRight
                  className="h-4 w-4 shrink-0 text-slate-600 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-cyan-300/90"
                  aria-hidden
                />
              </Link>
            </li>
            <li>
              <Link href="/products?type=apparel" className={footerLinkClass}>
                <span>{t.footer.apparel}</span>
                <ChevronRight className="h-4 w-4 shrink-0 text-slate-600 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-cyan-300/90" aria-hidden />
              </Link>
            </li>
            <li>
              <Link href="/products?type=accessories" className={footerLinkClass}>
                <span>{t.footer.accessories}</span>
                <ChevronRight className="h-4 w-4 shrink-0 text-slate-600 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-cyan-300/90" aria-hidden />
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label={t.footer.support} className="flex flex-col">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.15em] text-slate-500">{t.footer.support}</p>
          <ul className="flex flex-col gap-1">
            <li>
              <Link href="/#faq" className={footerLinkClass} scroll>
                <span>{t.footer.faq}</span>
                <ChevronRight className="h-4 w-4 shrink-0 text-slate-600 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-cyan-300/90" aria-hidden />
              </Link>
            </li>
            <li>
              <Link href="/#shipping" className={footerLinkClass} scroll>
                <span>{t.footer.shipping}</span>
                <ChevronRight className="h-4 w-4 shrink-0 text-slate-600 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-cyan-300/90" aria-hidden />
              </Link>
            </li>
            <li>
              <Link href="/#returns" className={footerLinkClass} scroll>
                <span>{t.footer.returns}</span>
                <ChevronRight className="h-4 w-4 shrink-0 text-slate-600 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-cyan-300/90" aria-hidden />
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label={t.footer.company} className="flex flex-col">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.15em] text-slate-500">{t.footer.company}</p>
          <ul className="flex flex-col gap-1">
            <li>
              <Link href="/#about" className={footerLinkClass} scroll>
                <span>{t.footer.about}</span>
                <ChevronRight className="h-4 w-4 shrink-0 text-slate-600 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-cyan-300/90" aria-hidden />
              </Link>
            </li>
            <li>
              <Link href="/#contact" className={footerLinkClass} scroll>
                <span>{t.footer.contact}</span>
                <ChevronRight className="h-4 w-4 shrink-0 text-slate-600 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-cyan-300/90" aria-hidden />
              </Link>
            </li>
            <li>
              <a href={`mailto:${SUPPORT_EMAIL}`} className={footerLinkClass}>
                <span>{t.home.contactEmailLabel}</span>
                <ChevronRight className="h-4 w-4 shrink-0 text-slate-600 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-cyan-300/90" aria-hidden />
              </a>
            </li>
          </ul>
          <p className="mt-8 text-xs text-slate-600">© 2026 AERIS RUN</p>
        </nav>
      </div>
    </footer>
  );
}
