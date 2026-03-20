import Link from "next/link";
import { getServerSession } from "next-auth";
import { ShoppingBag, User } from "lucide-react";

import { authOptions } from "@/lib/authOptions";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { getDictionary } from "@/lib/dictionaries";
import { getServerLang } from "@/lib/i18n";

export async function Navbar() {
  const session = await getServerSession(authOptions);
  const lang = await getServerLang();
  const t = getDictionary(lang);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0b0d10]/85 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 md:px-6">
        <Link href="/" className="text-lg font-semibold tracking-wide text-white">
          AERIS RUN
        </Link>

        <nav className="hidden items-center gap-6 text-sm text-slate-200 md:flex">
          <Link href="/" className="hover:text-white">
            {t.nav.home}
          </Link>
          <Link href="/products" className="hover:text-white">
            {t.nav.products}
          </Link>
          <Link href="/cart" className="hover:text-white">
            {t.nav.cart}
          </Link>
          <Link href="/checkout" className="hover:text-white">
            {t.nav.checkout}
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <LanguageSwitcher lang={lang} />
          <Link
            href="/cart"
            className="rounded-full border border-white/15 p-2 text-slate-200 transition hover:border-white/40 hover:text-white"
            aria-label={t.nav.cartAria}
          >
            <ShoppingBag size={18} />
          </Link>
          <Link
            href={session?.user ? "/profile" : "/login"}
            className="rounded-full border border-white/15 p-2 text-slate-200 transition hover:border-white/40 hover:text-white"
            aria-label={t.nav.profileAria}
          >
            <User size={18} />
          </Link>
        </div>
      </div>
    </header>
  );
}
