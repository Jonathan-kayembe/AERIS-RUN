"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";

import { ProductCard } from "@/components/product/product-card";
import { getDictionary } from "@/lib/dictionaries";
import { useSiteLang } from "@/lib/use-site-lang";
import { getProducts } from "@/services/products.service";
import { Product } from "@/types/shop";

function ProductsContent() {
  const lang = useSiteLang();
  const t = getDictionary(lang);
  const searchParams = useSearchParams();
  const typeFilter = searchParams.get("type")?.trim() || "";

  const [products, setProducts] = useState<Product[]>([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const dict = getDictionary(lang);
    async function load() {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch {
        setError(dict.products.loadError);
      } finally {
        setLoading(false);
      }
    }
    void load();
  }, [lang]);

  const filtered = useMemo(() => {
    let list = products;

    if (typeFilter === "apparel") {
      list = list.filter(
        (item) => item.product_type === "apparel" || item.product_type === "streetwear",
      );
    } else if (typeFilter === "running-shoes" || typeFilter === "accessories") {
      list = list.filter((item) => item.product_type === typeFilter);
    }

    const q = query.trim().toLowerCase();
    if (!q) {
      return list;
    }
    return list.filter((item) => {
      return (
        item.name.toLowerCase().includes(q) ||
        item.product_type.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q)
      );
    });
  }, [products, query, typeFilter]);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 md:px-6">
      <div className="mb-6 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-cyan-200">{t.products.collectionTag}</p>
          <h1 className="mt-1 text-3xl font-semibold text-white md:text-4xl">{t.products.title}</h1>
        </div>
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={t.products.searchPlaceholder}
          className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-slate-100 outline-none ring-cyan-300/40 placeholder:text-slate-400 focus:ring md:w-72"
        />
      </div>

      {loading ? <p className="text-slate-300">{t.products.loading}</p> : null}
      {error ? <p className="text-rose-300">{error}</p> : null}

      {!loading && !error ? (
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </section>
      ) : null}
    </div>
  );
}

function ProductsFallback() {
  const lang = useSiteLang();
  const t = getDictionary(lang);
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 md:px-6">
      <p className="text-slate-300">{t.products.loading}</p>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<ProductsFallback />}>
      <ProductsContent />
    </Suspense>
  );
}
