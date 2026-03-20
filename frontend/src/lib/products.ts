import { Product } from "@/lib/types";
import { AERIS_FALLBACK_PRODUCTS } from "@/lib/aeris-catalog";

export async function fetchProducts(): Promise<Product[]> {
  const baseUrl = process.env.DJANGO_API_URL || "http://localhost:8000/api";
  try {
    const response = await fetch(`${baseUrl}/products/`, { cache: "no-store" });
    if (!response.ok) {
      return AERIS_FALLBACK_PRODUCTS;
    }
    const data = await response.json();
    return (data as Product[]).map((item) => ({
      ...item,
      price: String(item.price),
    }));
  } catch {
    return AERIS_FALLBACK_PRODUCTS;
  }
}

export async function fetchProductById(id: number): Promise<Product | null> {
  const baseUrl = process.env.DJANGO_API_URL || "http://localhost:8000/api";
  try {
    const response = await fetch(`${baseUrl}/products/${id}/`, { cache: "no-store" });
    if (response.status === 404) {
      const fallback = AERIS_FALLBACK_PRODUCTS.find((item) => item.id === id);
      return fallback ?? null;
    }
    if (!response.ok) {
      const fallback = AERIS_FALLBACK_PRODUCTS.find((item) => item.id === id);
      return fallback ?? null;
    }
    const data = (await response.json()) as Product;
    return {
      ...data,
      price: String(data.price),
    };
  } catch {
    const fallback = AERIS_FALLBACK_PRODUCTS.find((item) => item.id === id);
    return fallback ?? null;
  }
}
