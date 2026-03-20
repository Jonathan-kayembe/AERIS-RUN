"use client";

import Link from "next/link";
import { motion } from "framer-motion";

import { ProductImage } from "@/components/product/product-image";
import { getDictionary, productTypeLabel } from "@/lib/dictionaries";
import { toCurrency } from "@/lib/utils";
import { useSiteLang } from "@/lib/use-site-lang";
import { Product } from "@/types/shop";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const lang = useSiteLang();
  const t = getDictionary(lang);
  const price = Number(product.price);

  return (
    <motion.article
      whileHover={{ y: -5 }}
      transition={{ type: "spring", stiffness: 280, damping: 18 }}
      className="group rounded-2xl border border-white/10 bg-white/[0.03] p-4 shadow-lg"
    >
      <ProductImage
        product={product}
        className="mb-4 h-44 rounded-xl ring-1 ring-white/10"
        alt={product.name}
      />
      <div className="flex items-center justify-between">
        <p className="text-xs uppercase tracking-widest text-cyan-200/80">
          {productTypeLabel(product.product_type, lang)}
        </p>
        <span className="rounded-full border border-cyan-200/25 px-2 py-0.5 text-[10px] uppercase tracking-wider text-cyan-100">
          {t.product.newBadge}
        </span>
      </div>
      <h3 className="mt-2 text-lg font-semibold text-white">{product.name}</h3>
      <p className="mt-2 line-clamp-2 text-sm text-slate-300">{product.description}</p>
      <div className="mt-4 flex items-center justify-between">
        <span className="text-base font-semibold text-white">{toCurrency(price)}</span>
        <Link
          href={`/products/${product.id}`}
          className="rounded-full border border-white/25 px-4 py-2 text-xs font-semibold text-white transition group-hover:border-white"
        >
          {t.product.view}
        </Link>
      </div>
    </motion.article>
  );
}
