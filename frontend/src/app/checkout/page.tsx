"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";

import { getDictionary, productTypeLabel } from "@/lib/dictionaries";
import { normalizeCartItem, readCheckoutDraft, saveCheckoutDraft } from "@/lib/checkout-draft";
import { useSiteLang } from "@/lib/use-site-lang";
import { getShippingOptions } from "@/services/payment.service";
import { toCurrency } from "@/lib/utils";
import { CartItem, ShippingOption } from "@/types/shop";

function loadCartFromStorage(): CartItem[] {
  if (typeof window === "undefined") {
    return [];
  }
  const raw = localStorage.getItem("aeris-cart");
  if (!raw) {
    return [];
  }
  try {
    const arr = JSON.parse(raw) as unknown[];
    return arr.map(normalizeCartItem).filter(Boolean) as CartItem[];
  } catch {
    return [];
  }
}

export default function CheckoutPage() {
  const lang = useSiteLang();
  const t = getDictionary(lang);
  const router = useRouter();
  const [items, setItems] = useState<CartItem[]>([]);
  const [shipping, setShipping] = useState<ShippingOption[]>([]);
  const [shippingId, setShippingId] = useState("");
  const [warning, setWarning] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [customerName, setCustomerName] = useState("");
  const [shippingAddress, setShippingAddress] = useState("");
  const [cardHolder, setCardHolder] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiryMonth, setExpiryMonth] = useState("");
  const [expiryYear, setExpiryYear] = useState("");
  const [cvv, setCvv] = useState("");

  useEffect(() => {
    const fromCart = loadCartFromStorage();
    const draft = readCheckoutDraft();
    if (draft?.items?.length) {
      setItems(draft.items);
      localStorage.setItem("aeris-cart", JSON.stringify(draft.items));
      setCustomerName(draft.customerName);
      setShippingAddress(draft.shippingAddress);
      setCardHolder(draft.card.cardHolder);
      setCardNumber(draft.card.cardNumber);
      setExpiryMonth(draft.card.expiryMonth);
      setExpiryYear(draft.card.expiryYear);
      setCvv(draft.card.cvv);
      setShippingId(draft.shipping.id);
    } else {
      setItems(fromCart);
    }
  }, []);

  useEffect(() => {
    const dict = getDictionary(lang);
    async function loadShipping() {
      try {
        const data = await getShippingOptions();
        setShipping(data.options);
        setWarning(data.warning);
        setShippingId((prev) => {
          if (prev && data.options.some((o) => o.id === prev)) {
            return prev;
          }
          return data.options[0]?.id ?? "";
        });
      } catch {
        setError(dict.checkout.shippingError);
      }
    }
    void loadShipping();
  }, [lang]);

  const selectedShipping = useMemo(
    () => shipping.find((option) => option.id === shippingId) || shipping[0],
    [shipping, shippingId],
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items],
  );
  const total = subtotal + (selectedShipping?.price || 0);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selectedShipping) {
      setError(t.checkout.noShipping);
      return;
    }

    setLoading(true);
    setError("");

    try {
      saveCheckoutDraft({
        version: 1,
        items,
        customerName,
        shippingAddress,
        shipping: selectedShipping,
        card: {
          cardHolder,
          cardNumber: cardNumber.replace(/\s+/g, ""),
          expiryMonth,
          expiryYear,
          cvv,
        },
      });
      router.push("/review");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 md:px-6">
      <h1 className="text-3xl font-semibold text-white">{t.checkout.title}</h1>
      {warning ? <p className="mt-3 text-sm text-amber-200">{warning}</p> : null}
      {error ? <p className="mt-3 text-sm text-rose-300">{error}</p> : null}

      <form onSubmit={handleSubmit} className="mt-6 grid gap-6 md:grid-cols-[1.5fr,1fr]">
        <section className="space-y-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
          <h2 className="text-xl font-semibold text-white">{t.checkout.cartLinesTitle}</h2>
          <ul className="space-y-4 border-b border-white/10 pb-6">
            {items.map((item) => (
              <li
                key={item.productId}
                className="rounded-xl border border-white/10 bg-white/[0.02] p-3 text-sm"
              >
                <p className="font-medium text-white">{item.name}</p>
                <p className="mt-1 text-xs text-slate-500">{t.cart.description}</p>
                <p className="text-slate-300 line-clamp-2">{item.description || "—"}</p>
                <p className="mt-2 text-slate-400">
                  {t.cart.type}: {productTypeLabel(item.productType, lang)}
                </p>
                <p className="text-slate-400">
                  {t.cart.quantity}: {item.quantity}
                </p>
                <p className="mt-1 text-white">{toCurrency(item.price * item.quantity)}</p>
              </li>
            ))}
          </ul>

          <h2 className="text-xl font-semibold text-white">{t.checkout.details}</h2>
          <input
            required
            value={customerName}
            onChange={(event) => setCustomerName(event.target.value)}
            placeholder={t.checkout.fullName}
            className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm outline-none placeholder:text-slate-400"
          />
          <textarea
            required
            value={shippingAddress}
            onChange={(event) => setShippingAddress(event.target.value)}
            placeholder={t.checkout.address}
            className="min-h-24 w-full rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm outline-none placeholder:text-slate-400"
          />
          <select
            value={shippingId}
            onChange={(event) => setShippingId(event.target.value)}
            className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm"
          >
            {shipping.map((option) => (
              <option key={option.id} value={option.id} className="bg-[#10151d]">
                {option.label} - {toCurrency(option.price)} ({option.etaDays} {t.checkout.days})
              </option>
            ))}
          </select>

          <h3 className="pt-3 text-lg font-semibold text-white">{t.checkout.payment}</h3>
          <input
            required
            value={cardHolder}
            onChange={(event) => setCardHolder(event.target.value)}
            placeholder={t.checkout.cardholder}
            className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm"
          />
          <input
            required
            value={cardNumber}
            onChange={(event) => setCardNumber(event.target.value)}
            placeholder={t.checkout.cardNumber}
            className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm"
          />
          <div className="grid gap-3 md:grid-cols-3">
            <input
              required
              value={expiryMonth}
              onChange={(event) => setExpiryMonth(event.target.value)}
              placeholder={t.checkout.mm}
              className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm"
            />
            <input
              required
              value={expiryYear}
              onChange={(event) => setExpiryYear(event.target.value)}
              placeholder={t.checkout.yy}
              className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm"
            />
            <input
              required
              value={cvv}
              onChange={(event) => setCvv(event.target.value)}
              placeholder={t.checkout.cvv}
              className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm"
            />
          </div>
        </section>

        <aside className="h-fit rounded-2xl border border-white/10 bg-white/[0.03] p-5">
          <h2 className="text-lg font-semibold text-white">{t.checkout.summary}</h2>
          <p className="mt-4 text-sm text-slate-300">
            {t.checkout.items}: {items.length}
          </p>
          <p className="mt-2 text-sm text-slate-300">
            {t.checkout.subtotal}: {toCurrency(subtotal)}
          </p>
          <p className="mt-2 text-sm text-slate-300">
            {t.checkout.shipping}: {toCurrency(selectedShipping?.price || 0)}
          </p>
          <p className="mt-4 text-xl font-semibold text-white">
            {t.checkout.total}: {toCurrency(total)}
          </p>
          <button
            type="submit"
            disabled={loading || items.length === 0}
            className="mt-5 w-full rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#0b0d10] disabled:opacity-60"
          >
            {loading ? t.checkout.processing : t.checkout.continueToReview}
          </button>
        </aside>
      </form>
    </div>
  );
}
