"use client";

import { useEffect, useState } from "react";

import { SiteLang, normalizeLang } from "@/lib/i18n-shared";

export function useSiteLang() {
  const [lang, setLang] = useState<SiteLang>("fr");

  useEffect(() => {
    setLang(normalizeLang(document.documentElement.lang));
  }, []);

  return lang;
}
