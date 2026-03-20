"use client";

import Image from "next/image";
import { useMemo, useState } from "react";

import { getProductImageCandidates } from "@/lib/product-images";
import { Product } from "@/types/shop";

type ProductImageProps = {
  product: Product;
  alt?: string;
  priority?: boolean;
  className?: string;
};

export function ProductImage({ product, alt, priority = false, className = "" }: ProductImageProps) {
  const candidates = useMemo(() => getProductImageCandidates(product), [product]);
  const [index, setIndex] = useState(0);
  const currentSrc = candidates[index];
  const imageAlt = alt || product.name;

  if (!currentSrc) {
    return <FallbackPlaceholder label={product.product_type} className={className} />;
  }

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image
        src={currentSrc}
        alt={imageAlt}
        fill
        priority={priority}
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover"
        onError={() => {
          if (index < candidates.length - 1) {
            setIndex((value) => value + 1);
          }
        }}
      />
      {index >= candidates.length - 1 ? null : (
        <span className="pointer-events-none absolute inset-0 border border-white/10" />
      )}
    </div>
  );
}

function FallbackPlaceholder({ label, className }: { label: string; className: string }) {
  return (
    <div
      className={`grid place-items-center bg-gradient-to-br from-[#1b2230] to-[#121720] ring-1 ring-white/10 ${className}`}
    >
      <span className="rounded-full border border-cyan-200/30 px-3 py-1 text-xs uppercase tracking-widest text-cyan-100/80">
        {label}
      </span>
    </div>
  );
}
