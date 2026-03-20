import { Hero } from "@/components/home/hero";
import { getDictionary } from "@/lib/dictionaries";
import { getServerLang } from "@/lib/i18n";

const SUPPORT_EMAIL = "support@aeris.run";

export default async function Home() {
  const lang = await getServerLang();
  const t = getDictionary(lang);

  return (
    <div className="mx-auto w-full max-w-6xl space-y-8 px-4 py-10 md:px-6 md:py-12">
      <Hero lang={lang} />

      <section className="grid gap-4 md:grid-cols-3">
        <article className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
          <p className="text-sm text-cyan-200">{t.home.card1Tag}</p>
          <h2 className="mt-2 text-xl font-semibold text-white">{t.home.card1Title}</h2>
          <p className="mt-2 text-sm text-slate-300">{t.home.card1Desc}</p>
        </article>
        <article className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
          <p className="text-sm text-cyan-200">{t.home.card2Tag}</p>
          <h2 className="mt-2 text-xl font-semibold text-white">{t.home.card2Title}</h2>
          <p className="mt-2 text-sm text-slate-300">{t.home.card2Desc}</p>
        </article>
        <article className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
          <p className="text-sm text-cyan-200">{t.home.card3Tag}</p>
          <h2 className="mt-2 text-xl font-semibold text-white">{t.home.card3Title}</h2>
          <p className="mt-2 text-sm text-slate-300">{t.home.card3Desc}</p>
        </article>
      </section>

      <section
        id="about"
        className="scroll-mt-24 rounded-2xl border border-white/10 bg-gradient-to-r from-[#151d2b] to-[#11151d] p-6 md:p-8"
      >
        <p className="text-sm uppercase tracking-[0.2em] text-cyan-200">{t.home.identityTag}</p>
        <h2 className="mt-2 text-2xl font-semibold text-white">{t.home.identityTitle}</h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-300">{t.home.identityBody}</p>
      </section>

      <div className="grid gap-4 md:grid-cols-3">
        <section
          id="faq"
          tabIndex={-1}
          className="scroll-mt-24 rounded-2xl border border-white/10 bg-white/[0.03] p-5 md:p-6"
        >
          <h2 className="text-lg font-semibold text-white">{t.footer.faq}</h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400">{t.home.supportFaqText}</p>
        </section>
        <section
          id="shipping"
          tabIndex={-1}
          className="scroll-mt-24 rounded-2xl border border-white/10 bg-white/[0.03] p-5 md:p-6"
        >
          <h2 className="text-lg font-semibold text-white">{t.footer.shipping}</h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400">{t.home.supportShippingText}</p>
        </section>
        <section
          id="returns"
          tabIndex={-1}
          className="scroll-mt-24 rounded-2xl border border-white/10 bg-white/[0.03] p-5 md:p-6"
        >
          <h2 className="text-lg font-semibold text-white">{t.footer.returns}</h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400">{t.home.supportReturnsText}</p>
        </section>
      </div>

      <section
        id="contact"
        tabIndex={-1}
        className="scroll-mt-24 rounded-2xl border border-cyan-400/15 bg-gradient-to-br from-cyan-950/30 to-[#11151d] p-6 md:p-8"
      >
        <h2 className="text-lg font-semibold text-white">{t.footer.contact}</h2>
        <p className="mt-2 text-sm text-slate-400">{t.home.contactEmailLabel}</p>
        <a
          href={`mailto:${SUPPORT_EMAIL}`}
          className="mt-4 inline-flex items-center justify-center rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-[#0b0d10] transition hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60"
        >
          {SUPPORT_EMAIL}
        </a>
      </section>
    </div>
  );
}
