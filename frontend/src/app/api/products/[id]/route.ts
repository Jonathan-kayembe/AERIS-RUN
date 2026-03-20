import { NextResponse } from "next/server";

import { fetchProductById } from "@/lib/products";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(_: Request, context: RouteContext) {
  const { id } = await context.params;
  const parsedId = Number(id);
  if (!Number.isFinite(parsedId) || parsedId <= 0) {
    return NextResponse.json({ error: "Identifiant produit invalide." }, { status: 400 });
  }

  try {
    const product = await fetchProductById(parsedId);
    if (!product) {
      return NextResponse.json({ error: "Produit introuvable." }, { status: 404 });
    }
    return NextResponse.json(product);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Erreur inconnue du produit REST.";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
