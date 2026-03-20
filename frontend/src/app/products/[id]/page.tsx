import { notFound } from "next/navigation";

import { AddToCartButton } from "@/components/product/add-to-cart-button";
import { ProductImage } from "@/components/product/product-image";
import { getDictionary, productTypeLabel } from "@/lib/dictionaries";
import { getServerLang } from "@/lib/i18n";
import { getProductDetailData } from "@/lib/product-details";
import { fetchProductById } from "@/lib/products";
import { toCurrency } from "@/lib/utils";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function ProductDetailsPage({ params }: PageProps) {
  const lang = await getServerLang();
  const t = getDictionary(lang);
  const { id } = await params;
  const parsedId = Number(id);
  if (!Number.isFinite(parsedId)) {
    notFound();
  }

  const product = await fetchProductById(parsedId);
  if (!product) {
    notFound();
  }

  const price = Number(product.price);
  const details = getProductDetailData(product, lang);

  return (
    <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-10 md:grid-cols-2 md:px-6">
      <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-[#1a2230] to-[#11161f] p-8">
        <ProductImage
          product={product}
          className="h-full min-h-80 rounded-2xl border border-white/10"
          alt={product.name}
          priority
        />
      </div>

      <section>
        <p className="text-sm uppercase tracking-[0.2em] text-cyan-200">
          {productTypeLabel(product.product_type, lang)}
        </p>
        <h1 className="mt-2 text-3xl font-semibold text-white md:text-4xl">{product.name}</h1>
        <p className="mt-2 text-sm text-cyan-100">{details.subtitle}</p>
        <p className="mt-4 text-slate-300">{product.description}</p>
        <p className="mt-6 text-2xl font-semibold text-white">{toCurrency(price)}</p>
        <p className="mt-1 text-sm text-slate-400">
          {t.product.stock}: {product.quantity} {t.product.available}
        </p>

        <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
          <p className="text-sm font-semibold text-white">{t.productDetail.highlights}</p>
          <ul className="mt-3 space-y-2 text-sm text-slate-300">
            {details.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-cyan-300" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-4 grid gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 md:grid-cols-3">
          {details.specs.map((spec) => (
            <div key={spec.label}>
              <p className="text-xs uppercase tracking-widest text-slate-400">{spec.label}</p>
              <p className="mt-1 text-sm text-white">{spec.value}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <AddToCartButton
            productId={product.id}
            name={product.name}
            description={product.description}
            productType={product.product_type}
            price={price}
          />
        </div>
      </section>
    </div>
  );
}
