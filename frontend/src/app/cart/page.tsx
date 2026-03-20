"use client";

import Link from "next/link";
import { Trash2 } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import { getDictionary, productTypeLabel } from "@/lib/dictionaries";
import { normalizeCartItem } from "@/lib/checkout-draft";
import { useSiteLang } from "@/lib/use-site-lang";
import { toCurrency } from "@/lib/utils";
import { CartItem } from "@/types/shop";

function loadCartFromStorage(): CartItem[] {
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

export default function CartPage() {
  const lang = useSiteLang();
  const t = getDictionary(lang);
  /** Toujours [] au premier rendu (serveur = client) pour eviter erreur d'hydratation. */
  const [items, setItems] = useState<CartItem[]>([]);
  const [cartReady, setCartReady] = useState(false);

  useEffect(() => {
    setItems(loadCartFromStorage());
    setCartReady(true);
  }, []);

  function save(nextItems: CartItem[]) {
    setItems(nextItems);
    localStorage.setItem("aeris-cart", JSON.stringify(nextItems));
  }

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items],
  );

  if (!cartReady) {
    return (
      <div className="mx-auto w-full max-w-6xl px-4 py-10 md:px-6">
        <h1 className="text-3xl font-semibold text-white">{t.cart.title}</h1>
        <p className="mt-6 text-slate-400">{t.cart.loading}</p>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 md:px-6">
      <h1 className="text-3xl font-semibold text-white">{t.cart.title}</h1>

      {items.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <p className="text-slate-300">{t.cart.empty}</p>
          <Link
            href="/products"
            className="mt-4 inline-block rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#0b0d10]"
          >
            {t.cart.browse}
          </Link>
        </div>
      ) : (
        <div className="mt-6 grid gap-6 md:grid-cols-[1.6fr,1fr]">
          <section className="space-y-3">
            {items.map((item) => (
              <article
                key={item.productId}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-4"
              >
                <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                  <div className="min-w-0 flex-1 space-y-1">
                    <p className="font-medium text-white">{item.name}</p>
                    <p className="text-xs uppercase tracking-wider text-slate-500">{t.cart.description}</p>
                    <p className="text-sm text-slate-300 line-clamp-3">{item.description || "—"}</p>
                    <p className="text-xs text-slate-500">
                      <span className="font-medium text-slate-400">{t.cart.type}: </span>
                      {productTypeLabel(item.productType, lang)}
                    </p>
                    <p className="text-xs text-slate-500">
                      <span className="font-medium text-slate-400">{t.cart.quantity}: </span>
                      {item.quantity}
                    </p>
                    <p className="text-sm font-medium text-white">{toCurrency(item.price)}</p>
                  </div>
                  <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:items-end">
                    <div
                      className="inline-flex items-center gap-0.5 self-start rounded-xl border border-white/15 bg-white/[0.04] p-1 sm:self-end"
                      role="group"
                      aria-label={t.cart.quantity}
                    >
                      <button
                        type="button"
                        aria-label={`${t.cart.quantity} −1`}
                        onClick={() =>
                          save(
                            items
                              .map((entry) =>
                                entry.productId === item.productId
                                  ? { ...entry, quantity: entry.quantity - 1 }
                                  : entry,
                              )
                              .filter((entry) => entry.quantity > 0),
                          )
                        }
                        className="flex h-9 w-9 items-center justify-center rounded-lg text-sm font-medium text-slate-200 transition hover:bg-white/10 hover:text-white"
                      >
                        −
                      </button>
                      <span className="min-w-[2.25rem] text-center text-sm font-semibold tabular-nums text-white">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        aria-label={`${t.cart.quantity} +1`}
                        onClick={() =>
                          save(
                            items.map((entry) =>
                              entry.productId === item.productId
                                ? { ...entry, quantity: entry.quantity + 1 }
                                : entry,
                            ),
                          )
                        }
                        className="flex h-9 w-9 items-center justify-center rounded-lg text-sm font-medium text-slate-200 transition hover:bg-white/10 hover:text-white"
                      >
                        +
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => save(items.filter((entry) => entry.productId !== item.productId))}
                      className="inline-flex items-center justify-center gap-2 self-start rounded-full border border-white/15 bg-white/[0.03] px-4 py-2 text-xs font-semibold text-slate-300 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.04)] transition hover:border-rose-400/25 hover:bg-rose-500/[0.12] hover:text-rose-100 active:scale-[0.99] sm:self-end"
                    >
                      <Trash2 className="h-3.5 w-3.5 opacity-80" aria-hidden />
                      {t.cart.remove}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </section>

          <aside className="h-fit rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <p className="text-sm text-slate-400">{t.cart.subtotal}</p>
            <p className="mt-1 text-2xl font-semibold text-white">{toCurrency(subtotal)}</p>
            <p className="mt-2 text-xs text-slate-400">{t.cart.shippingNote}</p>
            <Link
              href="/checkout"
              className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#0b0d10]"
            >
              {t.cart.continue}
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}
