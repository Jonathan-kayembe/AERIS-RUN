"use client";

import { useState } from "react";

import { SiteLang } from "@/lib/i18n-shared";

type LanguageSwitcherProps = {
  lang: SiteLang;
};

export function LanguageSwitcher({ lang }: LanguageSwitcherProps) {
  const [loading, setLoading] = useState(false);

  async function switchLang(nextLang: SiteLang) {
    if (nextLang === lang) {
      return;
    }
    setLoading(true);
    await fetch("/api/locale", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ lang: nextLang }),
    });
    window.location.reload();
  }

  return (
    <div className="flex items-center rounded-full border border-white/15 p-0.5 text-xs">
      <button
        type="button"
        onClick={() => void switchLang("fr")}
        disabled={loading}
        className={`rounded-full px-2 py-1 ${lang === "fr" ? "bg-white text-black" : "text-slate-300"}`}
      >
        FR
      </button>
      <button
        type="button"
        onClick={() => void switchLang("en")}
        disabled={loading}
        className={`rounded-full px-2 py-1 ${lang === "en" ? "bg-white text-black" : "text-slate-300"}`}
      >
        EN
      </button>
    </div>
  );
}
