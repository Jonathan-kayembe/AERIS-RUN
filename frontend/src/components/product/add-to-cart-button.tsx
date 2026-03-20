"use client";

import { useState } from "react";

import { getDictionary } from "@/lib/dictionaries";
import { useSiteLang } from "@/lib/use-site-lang";
import { CartItem } from "@/types/shop";

type AddToCartButtonProps = {
  productId: number;
  name: string;
  description: string;
  productType: string;
  price: number;
};

export function AddToCartButton({
  productId,
  name,
  description,
  productType,
  price,
}: AddToCartButtonProps) {
  const lang = useSiteLang();
  const t = getDictionary(lang);
  const [done, setDone] = useState(false);

  function addItem() {
    const raw = localStorage.getItem("aeris-cart");
    const cart = raw ? (JSON.parse(raw) as CartItem[]) : [];

    const existing = cart.find((item) => item.productId === productId);
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({
        productId,
        name,
        description,
        productType,
        price,
        quantity: 1,
      });
    }

    localStorage.setItem("aeris-cart", JSON.stringify(cart));
    setDone(true);
    window.setTimeout(() => setDone(false), 1300);
  }

  return (
    <button
      type="button"
      onClick={addItem}
      className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#0b0d10] transition hover:bg-slate-100"
    >
      {done ? t.addToCart.added : t.addToCart.add}
    </button>
  );
}
