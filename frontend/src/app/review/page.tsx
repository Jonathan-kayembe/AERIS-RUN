"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";

import { getDictionary, productTypeLabel } from "@/lib/dictionaries";
import {
  CheckoutDraftPayload,
  clearCheckoutDraft,
  readCheckoutDraft,
} from "@/lib/checkout-draft";
import { useSiteLang } from "@/lib/use-site-lang";
import { checkoutOrder } from "@/services/orders.service";
import { toCurrency } from "@/lib/utils";

function maskCardNumber(digits: string) {
  const clean = digits.replace(/\D/g, "");
  if (clean.length < 4) {
    return "****";
  }
  return `**** **** **** ${clean.slice(-4)}`;
}

export default function ReviewPage() {
  const lang = useSiteLang();
  const t = getDictionary(lang);
  const router = useRouter();
  const [draft, setDraft] = useState<CheckoutDraftPayload | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setDraft(readCheckoutDraft());
    setHydrated(true);
  }, []);

  const subtotal = useMemo(
    () => (draft ? draft.items.reduce((s, i) => s + i.price * i.quantity, 0) : 0),
    [draft],
  );
  const total = useMemo(
    () => subtotal + (draft?.shipping.price ?? 0),
    [draft, subtotal],
  );

  async function handleConfirm() {
    if (!draft) {
      return;
    }
    setLoading(true);
    setError("");
    try {
      const result = await checkoutOrder({
        customerName: draft.customerName,
        shippingAddress: draft.shippingAddress,
        items: draft.items,
        shipping: draft.shipping,
        card: draft.card,
      });
      clearCheckoutDraft();
      localStorage.removeItem("aeris-cart");
      router.push(`/confirmation?orderId=${result.id}`);
    } catch {
      setError(t.checkout.paymentError);
    } finally {
      setLoading(false);
    }
  }

  if (!hydrated) {
    return (
      <div className="mx-auto w-full max-w-3xl px-4 py-10 md:px-6">
        <p className="text-slate-300">{t.checkout.processing}</p>
      </div>
    );
  }

  if (!draft) {
    return (
      <div className="mx-auto w-full max-w-3xl px-4 py-10 md:px-6">
        <h1 className="text-2xl font-semibold text-white">{t.review.title}</h1>
        <p className="mt-4 text-slate-300">{t.review.missing}</p>
        <Link
          href="/checkout"
          className="mt-6 inline-flex rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#0b0d10]"
        >
          {t.review.back}
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-10 md:px-6">
      <h1 className="text-3xl font-semibold text-white">{t.review.title}</h1>
      <p className="mt-2 text-sm text-slate-400">{t.review.subtitle}</p>

      {error ? <p className="mt-4 text-sm text-rose-300">{error}</p> : null}

      <section className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
        <h2 className="text-lg font-semibold text-white">{t.review.yourItems}</h2>
        <ul className="mt-4 space-y-4">
          {draft.items.map((item) => (
            <li
              key={item.productId}
              className="rounded-xl border border-white/10 bg-white/[0.02] p-4 text-sm"
            >
              <p className="font-medium text-white">{item.name}</p>
              <p className="mt-1 text-xs text-slate-500">{t.cart.description}</p>
              <p className="text-slate-300">{item.description || "—"}</p>
              <p className="mt-2 text-slate-400">
                {t.cart.type}: {productTypeLabel(item.productType, lang)}
              </p>
              <p className="text-slate-400">
                {t.cart.quantity}: {item.quantity}
              </p>
              <p className="mt-2 text-xs text-slate-500">{t.review.lineSubtotal}</p>
              <p className="font-medium text-white">{toCurrency(item.price * item.quantity)}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
        <h2 className="text-lg font-semibold text-white">{t.review.billing}</h2>
        <p className="mt-3 text-sm text-slate-300">
          <span className="text-slate-500">{t.checkout.fullName}: </span>
          {draft.customerName}
        </p>
        <p className="mt-2 text-sm text-slate-300">
          <span className="text-slate-500">{t.checkout.address}: </span>
          {draft.shippingAddress}
        </p>
        <p className="mt-4 text-sm font-medium text-cyan-200">{t.review.delivery}</p>
        <p className="text-sm text-slate-300">
          {draft.shipping.label} — {toCurrency(draft.shipping.price)} ({draft.shipping.etaDays}{" "}
          {t.checkout.days})
        </p>
        <p className="mt-4 text-sm text-slate-500">{t.review.cardEnds}</p>
        <p className="text-sm text-slate-200">{maskCardNumber(draft.card.cardNumber)}</p>
        <p className="text-xs text-slate-500">{draft.card.cardHolder}</p>
      </section>

      <div className="mt-6 rounded-2xl border border-cyan-400/20 bg-cyan-950/20 p-5">
        <p className="text-sm text-slate-400">{t.checkout.subtotal}</p>
        <p className="text-lg text-white">{toCurrency(subtotal)}</p>
        <p className="mt-2 text-sm text-slate-400">{t.checkout.shipping}</p>
        <p className="text-lg text-white">{toCurrency(draft.shipping.price)}</p>
        <p className="mt-4 text-sm text-slate-400">{t.checkout.total}</p>
        <p className="text-2xl font-semibold text-white">{toCurrency(total)}</p>
      </div>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <button
          type="button"
          disabled={loading}
          onClick={() => void handleConfirm()}
          className="rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-[#0b0d10] disabled:opacity-60"
        >
          {loading ? t.checkout.processing : t.review.confirm}
        </button>
        <Link
          href="/checkout"
          className="inline-flex items-center justify-center rounded-full border border-white/25 px-6 py-2.5 text-sm font-semibold text-white"
        >
          {t.review.back}
        </Link>
      </div>
    </div>
  );
}
