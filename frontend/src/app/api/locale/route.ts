import { NextResponse } from "next/server";

import { LANG_COOKIE, normalizeLang } from "@/lib/i18n-shared";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as { lang?: string };
  const lang = normalizeLang(body?.lang);

  const response = NextResponse.json({ ok: true, lang });
  response.cookies.set(LANG_COOKIE, lang, {
    httpOnly: false,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
  });

  return response;
}
