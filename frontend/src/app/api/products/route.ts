import { NextResponse } from "next/server";

import { fetchProducts } from "@/lib/products";

export async function GET() {
  try {
    const products = await fetchProducts();
    return NextResponse.json(products);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Erreur inconnue du catalogue REST.";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
