"use client";

import { getDictionary } from "@/lib/dictionaries";
import { useSiteLang } from "@/lib/use-site-lang";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const lang = useSiteLang();
  const t = getDictionary(lang);

  return (
    <div className="mx-auto flex min-h-[65vh] w-full max-w-xl items-center px-4 py-10">
      <section className="w-full rounded-2xl border border-rose-400/20 bg-rose-400/5 p-8 text-center">
        <h2 className="text-2xl font-semibold text-white">{t.errorPage.title}</h2>
        <p className="mt-3 text-sm text-rose-100">{error.message}</p>
        <button
          type="button"
          onClick={reset}
          className="mt-6 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#0b0d10]"
        >
          {t.errorPage.retry}
        </button>
      </section>
    </div>
  );
}
