import { cookies } from "next/headers";

import { LANG_COOKIE, SiteLang, normalizeLang } from "@/lib/i18n-shared";

export async function getServerLang(): Promise<SiteLang> {
  const cookieStore = await cookies();
  return normalizeLang(cookieStore.get(LANG_COOKIE)?.value);
}

export function getLangCookieName() {
  return LANG_COOKIE;
}
