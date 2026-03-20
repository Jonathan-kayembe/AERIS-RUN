"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";

import { Product } from "@/lib/types";

export default function CataloguePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadProducts() {
      try {
        const response = await fetch("/api/products");
        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.error || "Erreur de chargement des produits.");
        }
        setProducts(data);
      } catch (loadError) {
        setError(loadError instanceof Error ? loadError.message : "Erreur inconnue.");
      }
    }

    void loadProducts();
  }, []);

  return (
    <main className="sitePage">
      <header className="siteHeader">
        <h1>Catalogue des produits</h1>
        <p>Version pour demonstration</p>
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

      {error ? <p className="error">{error}</p> : null}

      <section className="catalogGrid">
        {products.map((product) => (
          <article key={product.id} className="card productCard">
            <h3>{product.name}</h3>
            <p>
              <strong>Description :</strong> {product.description}
            </p>
            <p>
              <strong>Type :</strong> {product.product_type}
            </p>
            <p>
              <strong>Prix :</strong> {product.price} $
            </p>
            <p>
              <strong>Quantite disponible :</strong> {product.quantity}
            </p>
            <Link className="buttonLike compact" href={`/achat?productId=${product.id}`}>
              Acheter
            </Link>
          </article>
        ))}
      </section>
    </main>
  );
}
