"use client";

import { useEffect, useState } from "react";

import { getDictionary, translateOrderStatus } from "@/lib/dictionaries";
import { useSiteLang } from "@/lib/use-site-lang";
import { toCurrency } from "@/lib/utils";
import { getMyOrders } from "@/services/orders.service";

type OrderItem = {
  id: string;
  total: number;
  createdAt: string;
  status: string;
  linesCount: number;
};

export function OrdersList() {
  const lang = useSiteLang();
  const t = getDictionary(lang);
  const [orders, setOrders] = useState<OrderItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const dict = getDictionary(lang);
    async function loadOrders() {
      try {
        const data = await getMyOrders();
        setOrders(data);
      } catch {
        setError(dict.orders.loadError);
      } finally {
        setLoading(false);
      }
    }
    void loadOrders();
  }, [lang]);

  if (loading) {
    return <p className="text-sm text-slate-300">{t.orders.loading}</p>;
  }

  if (error) {
    return <p className="text-sm text-rose-300">{error}</p>;
  }

  if (orders.length === 0) {
    return <p className="text-sm text-slate-300">{t.orders.empty}</p>;
  }

  return (
    <div className="space-y-3">
      {orders.map((order) => (
        <article key={order.id} className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm text-slate-400">
                {t.orders.orderRef} #{order.id.slice(-6)}
              </p>
              <p className="text-xs text-slate-500">
                {new Date(order.createdAt).toLocaleDateString(lang === "fr" ? "fr-CA" : "en-CA")} -{" "}
                {order.linesCount} {t.orders.itemsSuffix}
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm font-semibold text-white">{toCurrency(order.total)}</p>
              <p className="text-xs text-cyan-200">{translateOrderStatus(order.status, lang)}</p>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
