export type SiteLang = "fr" | "en";

export function normalizeLang(value: string | null | undefined): SiteLang {
  return value === "en" ? "en" : "fr";
}

export const LANG_COOKIE = "site_lang";
