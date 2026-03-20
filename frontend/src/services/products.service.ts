import { Product } from "@/types/shop";

export async function getProducts() {
  const response = await fetch("/api/products", { cache: "no-store" });
  if (!response.ok) {
    const body = (await response.json().catch(() => null)) as { error?: string } | null;
    throw new Error(body?.error || "Unable to fetch products.");
  }
  return (await response.json()) as Product[];
}

export async function getProductById(id: number) {
  const response = await fetch(`/api/products/${id}`, { cache: "no-store" });
  if (response.status === 404) {
    return null;
  }
  if (!response.ok) {
    const body = (await response.json().catch(() => null)) as { error?: string } | null;
    throw new Error(body?.error || "Unable to fetch product.");
  }
  return (await response.json()) as Product;
}
