import { NextResponse } from "next/server";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "JSON invalide." }, { status: 400 });
  }

  const origin = new URL(request.url).origin;
  const response = await fetch(`${origin}/api/orders`, {
    method: "POST",
    headers: { "Content-Type": "application/json", cookie: request.headers.get("cookie") || "" },
    body: JSON.stringify(body),
    cache: "no-store",
  });

  const raw = await response.text();
  return new NextResponse(raw, {
    status: response.status,
    headers: { "Content-Type": "application/json" },
  });
}
