"use client";

import Link from "next/link";
import { signIn } from "next-auth/react";
import { FormEvent, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

import { getDictionary } from "@/lib/dictionaries";
import { useSiteLang } from "@/lib/use-site-lang";

export default function LoginPage() {
  const lang = useSiteLang();
  const t = getDictionary(lang);
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);

    const result = await signIn("credentials", {
      redirect: false,
      email,
      password,
      callbackUrl,
    });

    setLoading(false);
    if (!result || result.error) {
      setError(t.auth.invalidCredentials);
      return;
    }
    router.push(result.url || callbackUrl);
    router.refresh();
  }

  return (
    <div className="mx-auto flex min-h-[70vh] w-full max-w-md items-center px-4 py-10">
      <section className="w-full rounded-2xl border border-white/10 bg-white/[0.03] p-6">
        <h1 className="text-2xl font-semibold text-white">{t.auth.loginTitle}</h1>
        <p className="mt-2 text-sm text-slate-300">{t.auth.loginSubtitle}</p>
        <form onSubmit={onSubmit} className="mt-6 space-y-3">
          <input
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder={t.auth.email}
            className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm"
          />
          <input
            type="password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder={t.auth.password}
            className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm"
          />
          {error ? <p className="text-sm text-rose-300">{error}</p> : null}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#0b0d10] disabled:opacity-70"
          >
            {loading ? t.auth.signingIn : t.auth.signIn}
          </button>
        </form>
        <p className="mt-4 text-sm text-slate-300">
          {t.auth.newHere}{" "}
          <Link href="/register" className="text-cyan-200 hover:text-cyan-100">
            {t.auth.createAccount}
          </Link>
        </p>
      </section>
    </div>
  );
}
