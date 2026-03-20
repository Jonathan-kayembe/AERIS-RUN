"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { OrderDraft } from "@/lib/types";

function decodeDraftFromQuery(rawDraft: string): OrderDraft {
  const binary = atob(rawDraft);
  const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
  const json = new TextDecoder().decode(bytes);
  return JSON.parse(json) as OrderDraft;
}

export default function RevisionPage() {
  const router = useRouter();
  const [statusMessage, setStatusMessage] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [draft, setDraft] = useState<OrderDraft | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const rawDraft = params.get("draft");
    if (!rawDraft) {
      setDraft(null);
      return;
    }
    try {
      setDraft(decodeDraftFromQuery(decodeURIComponent(rawDraft)));
    } catch {
      setDraft(null);
    }
  }, []);

  async function confirmOrder() {
    if (!draft) {
      setError("Aucune commande a confirmer.");
      return;
    }

    setIsSubmitting(true);
    setError("");
    setStatusMessage("");

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(draft),
      });
      const raw = await response.text();
      let data: { id?: string; error?: string } = {};
      if (raw) {
        try {
          data = JSON.parse(raw) as { id?: string; error?: string };
        } catch {
          data = {};
        }
      }
      if (!response.ok) {
        throw new Error(data.error || "Erreur de confirmation.");
      }
      setStatusMessage(`Commande confirmee. Identifiant: ${data.id}`);
      router.push(`/confirmation?id=${encodeURIComponent(data.id ?? "")}`);
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Erreur inconnue.");
    } finally {
      setIsSubmitting(false);
    }
  }

  if (!draft) {
    return (
      <main className="sitePage">
        <h1>Revision de commande</h1>
        <p className="error">Commande introuvable. Retourne au formulaire d&apos;achat.</p>
        <Link href="/achat">Retour a l&apos;achat</Link>
      </main>
    );
  }

  return (
    <main className="sitePage">
      <header className="siteHeader">
        <h1>Revision de l&apos;achat</h1>
        <Link href="/profil" className="headerProfileBtn" aria-label="Profil">
          <Image src="/profil-icon.png" alt="Profil" className="navProfileIcon" width={32} height={32} />
        </Link>
        <nav className="topNav">
          <div className="topNavMain">
            <Link href="/">Accueil</Link>
            <Link href="/catalogue">Catalogue</Link>
            <Link href="/achat">Panier</Link>
            <Link href="/profil">Mon compte</Link>
            <Link href="/api/auth/signout">Deconnexion</Link>
          </div>
        </nav>
      </header>

      <section className="formWrap">
        <div className="card revisionCard">
          <h2>Revision de l&apos;achat</h2>
          <div className="resumePanel">
            <p>
              <strong>Client :</strong> {draft.customerName}
            </p>
            <p>
              <strong>Produit :</strong> {draft.lines[0]?.productName}
            </p>
            <p>
              <strong>Description :</strong> {draft.lines[0]?.quantity} unite(s)
            </p>
            <p>
              <strong>Type :</strong> {draft.shipping.country}
            </p>
            <p>
              <strong>Livraison :</strong> {draft.shipping.label}
            </p>
            <p>
              <strong>Total estime :</strong> {draft.total.toFixed(2)} $
            </p>
          </div>

          <div className="actionsRow">
            <button type="button" className="secondaryBtn" onClick={() => router.push("/achat")}>
              Retour
            </button>
            <button type="button" onClick={confirmOrder} disabled={isSubmitting}>
              {isSubmitting ? "Confirmation..." : "Confirmer l'achat"}
            </button>
          </div>

          {statusMessage ? <p className="success">{statusMessage}</p> : null}
          {error ? <p className="error">{error}</p> : null}
        </div>
      </section>
    </main>
  );
}
