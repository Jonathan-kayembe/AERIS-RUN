"use client";

import { useState } from "react";

import { getDictionary } from "@/lib/dictionaries";
import { SiteLang } from "@/lib/i18n-shared";

type ProfileSettingsFormProps = {
  initialName: string;
  initialEmail: string;
  lang: SiteLang;
};

export function ProfileSettingsForm({
  initialName,
  initialEmail,
  lang,
}: ProfileSettingsFormProps) {
  const t = getDictionary(lang);
  const [name, setName] = useState(initialName);
  const [email, setEmail] = useState(initialEmail);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const response = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          currentPassword,
          newPassword,
          confirmPassword,
        }),
      });

      const data = (await response.json()) as { error?: string; message?: string; reauth?: boolean };
      if (!response.ok) {
        setError(data.error || t.profileForm.updateFailed);
        return;
      }

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");

      if (data.reauth) {
        setSuccess(t.profileForm.reauthEmail);
      } else {
        setSuccess(data.message || t.profileForm.updated);
      }
    } catch {
      setError(t.profileForm.networkError);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="mt-5 space-y-3">
      <div className="grid gap-3 md:grid-cols-2">
        <input
          required
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder={t.checkout.fullName}
          className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm"
        />
        <input
          required
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder={t.auth.email}
          className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm"
        />
      </div>

      <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
        <p className="text-sm font-medium text-white">{t.profileForm.changePassword}</p>
        <p className="mt-1 text-xs text-slate-400">{t.profileForm.changePasswordHint}</p>
        <div className="mt-3 grid gap-3">
          <input
            type="password"
            value={currentPassword}
            onChange={(event) => setCurrentPassword(event.target.value)}
            placeholder={t.profileForm.currentPassword}
            className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm"
          />
          <div className="grid gap-3 md:grid-cols-2">
            <input
              type="password"
              value={newPassword}
              onChange={(event) => setNewPassword(event.target.value)}
              placeholder={t.profileForm.newPassword}
              className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm"
            />
            <input
              type="password"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              placeholder={t.profileForm.confirmPassword}
              className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm"
            />
          </div>
        </div>
      </div>

      {error ? <p className="text-sm text-rose-300">{error}</p> : null}
      {success ? <p className="text-sm text-emerald-300">{success}</p> : null}

      <button
        type="submit"
        disabled={loading}
        className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#0b0d10] disabled:opacity-70"
      >
        {loading ? t.profileForm.saving : t.profileForm.save}
      </button>
    </form>
  );
}
