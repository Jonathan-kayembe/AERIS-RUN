"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

import { getDictionary } from "@/lib/dictionaries";
import { useSiteLang } from "@/lib/use-site-lang";
import { registerUser } from "@/services/auth.service";

export default function RegisterPage() {
  const lang = useSiteLang();
  const t = getDictionary(lang);
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");

    if (password !== confirmPassword) {
      setError(t.register.mismatch);
      return;
    }

    try {
      setLoading(true);
      await registerUser({ name, email, password });
      setMessage(t.register.successRedirect);
      setTimeout(() => router.push("/login"), 1000);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "";
      setError(msg === "Sign-up failed." ? t.register.signupError : msg || t.register.signupError);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto flex min-h-[70vh] w-full max-w-md items-center px-4 py-10">
      <section className="w-full rounded-2xl border border-white/10 bg-white/[0.03] p-6">
        <h1 className="text-2xl font-semibold text-white">{t.register.title}</h1>
        <p className="mt-2 text-sm text-slate-300">{t.register.subtitle}</p>
        <form onSubmit={onSubmit} className="mt-6 space-y-3">
          <input
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder={t.register.fullName}
            className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm"
          />
          <input
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder={t.register.email}
            className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm"
          />
          <input
            type="password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder={t.register.strongPassword}
            className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm"
          />
          <input
            type="password"
            required
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
            placeholder={t.register.confirmPassword}
            className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm"
          />
          {error ? <p className="text-sm text-rose-300">{error}</p> : null}
          {message ? <p className="text-sm text-emerald-300">{message}</p> : null}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#0b0d10] disabled:opacity-70"
          >
            {loading ? t.register.creating : t.register.create}
          </button>
        </form>
        <p className="mt-4 text-sm text-slate-300">
          {t.register.alreadyHave}{" "}
          <Link href="/login" className="text-cyan-200 hover:text-cyan-100">
            {t.register.signInLink}
          </Link>
        </p>
      </section>
    </div>
  );
}
