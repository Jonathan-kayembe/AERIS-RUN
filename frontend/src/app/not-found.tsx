import Link from "next/link";

import { getDictionary } from "@/lib/dictionaries";
import { getServerLang } from "@/lib/i18n";

export default async function NotFound() {
  const lang = await getServerLang();
  const t = getDictionary(lang);

  return (
    <div className="mx-auto flex min-h-[65vh] w-full max-w-xl items-center px-4 py-10">
      <section className="w-full rounded-2xl border border-white/10 bg-white/[0.03] p-8 text-center">
        <h1 className="text-3xl font-semibold text-white">{t.notFound.title}</h1>
        <p className="mt-3 text-slate-300">{t.notFound.message}</p>
        <Link
          href="/"
          className="mt-6 inline-flex rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#0b0d10]"
        >
          {t.notFound.backHome}
        </Link>
      </section>
    </div>
  );
}
