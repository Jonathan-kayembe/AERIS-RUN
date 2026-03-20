"use client";

import Link from "next/link";
import { useState } from "react";

type Props = {
  initialName: string;
  initialEmail: string;
};

export default function ProfileForm({ initialName, initialEmail }: Props) {
  const [name, setName] = useState(initialName);
  const [email, setEmail] = useState(initialEmail);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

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
        setError(data.error || "Impossible de mettre a jour le profil.");
        return;
      }

      if (data.reauth) {
        setSuccess("Profil mis a jour. Reconnecte-toi pour appliquer le nouveau courriel.");
      } else {
        setSuccess(data.message || "Profil mis a jour avec succes.");
      }
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch {
      setError("Erreur reseau. Reessaie.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit}>
      <label>
        Nom
        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Nom complet"
          required
        />
      </label>

      <label>
        Courriel
        <input
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="nom@domaine.com"
          required
        />
      </label>

      <label>
        Mot de passe actuel (requis pour changer le mot de passe)
        <input
          type="password"
          value={currentPassword}
          onChange={(event) => setCurrentPassword(event.target.value)}
          placeholder="Mot de passe actuel"
        />
      </label>

      <div className="grid2">
        <label>
          Nouveau mot de passe
          <input
            type="password"
            value={newPassword}
            onChange={(event) => setNewPassword(event.target.value)}
            placeholder="Nouveau mot de passe"
          />
        </label>
        <label>
          Confirmer le nouveau mot de passe
          <input
            type="password"
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
            placeholder="Confirmer le mot de passe"
          />
        </label>
      </div>

      <p className="hint">
        Regles mot de passe: au moins 10 caracteres avec majuscule, minuscule, chiffre et
        caractere special.
      </p>

      {error ? <p className="error">{error}</p> : null}
      {success ? <p className="success">{success}</p> : null}

      <div className="actionsRow">
        <button type="submit" disabled={loading}>
          {loading ? "Mise a jour..." : "Enregistrer les modifications"}
        </button>
        <Link className="buttonLike compact secondaryBtnLink" href="/api/auth/signout">
          Deconnexion
        </Link>
      </div>
    </form>
  );
}
