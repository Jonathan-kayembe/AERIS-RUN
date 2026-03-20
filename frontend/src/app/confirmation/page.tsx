"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";

import { getDictionary } from "@/lib/dictionaries";
import { useSiteLang } from "@/lib/use-site-lang";

export default function ConfirmationPage() {
  const lang = useSiteLang();
  const t = getDictionary(lang);
  const params = useSearchParams();
  const orderId = params.get("orderId");

  return (
    <div className="mx-auto flex min-h-[70vh] w-full max-w-xl items-center px-4 py-10">
      <section className="w-full rounded-2xl border border-emerald-400/20 bg-emerald-400/5 p-8 text-center">
        <h1 className="text-3xl font-semibold text-white">{t.confirmation.title}</h1>
        <p className="mt-3 text-slate-200">{t.confirmation.thanks}</p>
        {orderId ? (
          <p className="mt-2 text-sm text-emerald-200">
            {t.confirmation.orderNumber}: {orderId}
          </p>
        ) : null}
        <Link
          href="/products"
          className="mt-6 inline-flex rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#0b0d10]"
        >
          {t.confirmation.continue}
        </Link>
      </section>
    </div>
  );
}
