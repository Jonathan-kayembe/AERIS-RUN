"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

import { Product, ShippingOption } from "@/lib/types";

function encodeDraftForQuery(value: unknown) {
  const json = JSON.stringify(value);
  const utf8Bytes = new TextEncoder().encode(json);
  let binary = "";
  utf8Bytes.forEach((byte) => {
    binary += String.fromCharCode(byte);
  });
  return btoa(binary);
}

export default function AchatPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [shippingOptions, setShippingOptions] = useState<ShippingOption[]>([]);
  const [customerName, setCustomerName] = useState("");
  const [shippingAddress, setShippingAddress] = useState("");
  const [selectedProductId, setSelectedProductId] = useState<number | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedShipping, setSelectedShipping] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cardEnabled, setCardEnabled] = useState(false);
  const [cardHolder, setCardHolder] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiryMonth, setExpiryMonth] = useState("");
  const [expiryYear, setExpiryYear] = useState("");
  const [cvv, setCvv] = useState("");

  useEffect(() => {
    async function loadData() {
      try {
        const [productsRes, shippingRes] = await Promise.all([
          fetch("/api/products"),
          fetch("/api/soap/livraison"),
        ]);

        const productData = await productsRes.json();
        const shippingData = await shippingRes.json();

        if (!productsRes.ok) {
          throw new Error(productData.error || "Erreur catalogue.");
        }
        if (!shippingRes.ok) {
          throw new Error(shippingData.error || "Erreur service livraison SOAP.");
        }

        setProducts(productData);
        const queryProductId = Number(searchParams.get("productId"));
        if (queryProductId && productData.some((item: Product) => item.id === queryProductId)) {
          setSelectedProductId(queryProductId);
        } else {
          setSelectedProductId(null);
        }
        const normalizedShipping: ShippingOption[] = Array.isArray(shippingData)
          ? shippingData
          : shippingData.options;
        if (!Array.isArray(normalizedShipping)) {
          throw new Error("Format invalide pour les options de livraison.");
        }
        setShippingOptions(normalizedShipping);
        setSelectedShipping("");
        if (!Array.isArray(shippingData) && shippingData.warning) {
          setError(String(shippingData.warning));
        }
      } catch (loadError) {
        setError(loadError instanceof Error ? loadError.message : "Erreur de chargement.");
      } finally {
        setLoading(false);
      }
    }

    void loadData();
  }, [searchParams]);

  const selectedProduct = useMemo(
    () => products.find((product) => product.id === selectedProductId) ?? null,
    [products, selectedProductId],
  );

  const selectedLines = useMemo(() => {
    if (!selectedProduct) {
      return [];
    }
    const unitPrice = Number(selectedProduct.price);
    return [
      {
        productId: selectedProduct.id,
        productName: selectedProduct.name,
        unitPrice,
        quantity,
        lineTotal: Number((unitPrice * quantity).toFixed(2)),
      },
    ];
  }, [selectedProduct, quantity]);

  const selectedShippingOption = useMemo(
    () => shippingOptions.find((option) => option.id === selectedShipping),
    [shippingOptions, selectedShipping],
  );

  const subtotal = useMemo(
    () => selectedLines.reduce((sum, line) => sum + line.lineTotal, 0),
    [selectedLines],
  );
  const shippingCost = selectedShippingOption?.price ?? 0;
  const total = Number((subtotal + shippingCost).toFixed(2));

  function buildRevisionPayload() {
    if (!customerName.trim()) {
      throw new Error("Le nom du client est requis.");
    }
    if (!shippingAddress.trim()) {
      throw new Error("L'adresse de livraison est requise.");
    }
    if (!selectedProduct) {
      throw new Error("Selectionne un produit.");
    }
    if (quantity < 1 || quantity > selectedProduct.quantity) {
      throw new Error("La quantite doit etre valide et inferieure au stock.");
    }
    if (!selectedShippingOption) {
      throw new Error("Selectionne une option de livraison.");
    }
    if (cardEnabled) {
      if (!cardHolder.trim()) {
        throw new Error("Le nom du titulaire est requis.");
      }
      if (!/^\d{13,19}$/.test(cardNumber)) {
        throw new Error("Le numero de carte doit contenir entre 13 et 19 chiffres.");
      }
      if (!/^(0[1-9]|1[0-2])$/.test(expiryMonth)) {
        throw new Error("Le mois d'expiration doit etre au format MM.");
      }
      if (!/^\d{2,4}$/.test(expiryYear)) {
        throw new Error("L'annee d'expiration doit etre au format AA ou AAAA.");
      }
      if (!/^\d{3,4}$/.test(cvv)) {
        throw new Error("Le CVV doit contenir 3 ou 4 chiffres.");
      }
    }

    return {
      customerName: customerName.trim(),
      shippingAddress: shippingAddress.trim(),
      lines: selectedLines,
      shipping: selectedShippingOption,
      subtotal,
      shippingCost,
      total,
      card: cardEnabled
        ? { cardHolder, cardNumber, expiryMonth, expiryYear, cvv }
        : undefined,
    };
  }

  function goToRevision() {
    try {
      const payload = buildRevisionPayload();
      const encoded = encodeDraftForQuery(payload);
      router.push(`/revision?draft=${encodeURIComponent(encoded)}`);
    } catch (buildError) {
      setError(buildError instanceof Error ? buildError.message : "Donnees invalides.");
    }
  }

  if (loading) {
    return (
      <main className="sitePage">
        <p>Chargement du formulaire d&apos;achat...</p>
      </main>
    );
  }

  return (
    <main className="sitePage">
      <header className="siteHeader">
        <h1>Mini eCommerce</h1>
        <p>Demo d&apos;une application e-commerce en architecture microservices</p>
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
        <div className="card formCard">
          <h2>Formulaire d&apos;achat</h2>
          <div className="noteBox">
            <strong>Note pedagogique :</strong> dans le projet, les produits viendront de
            Django REST et les services de livraison de Spring Boot SOAP. Il faut que
            l&apos;utilisateur soit authentifie avant de faire un achat.
          </div>

          {error ? <p className="error">{error}</p> : null}

          <label>
            Nom du client
            <input value={customerName} onChange={(event) => setCustomerName(event.target.value)} />
          </label>

          <label>
            Produit
            <select
              value={selectedProductId ?? ""}
              onChange={(event) => setSelectedProductId(Number(event.target.value))}
            >
              <option value="" disabled>
                -- Choisir un produit --
              </option>
              {products.map((product) => (
                <option key={product.id} value={product.id}>
                  {product.name}
                </option>
              ))}
            </select>
          </label>

          <label>
            Description
            <input
              value={selectedProduct?.description ?? ""}
              placeholder="Produit selectionne (demo)"
              readOnly
            />
          </label>

          <label>
            Type de produit
            <input
              value={selectedProduct?.product_type ?? ""}
              placeholder="Categorie produit (demo)"
              readOnly
            />
          </label>

          <label>
            Quantite a acheter
            <input
              type="number"
              min={1}
              max={selectedProduct?.quantity ?? 1}
              value={quantity}
              onChange={(event) => setQuantity(Number(event.target.value) || 1)}
              disabled={!selectedProduct}
            />
          </label>

          <label>
            Service de livraison
            <select
              value={selectedShipping}
              onChange={(event) => setSelectedShipping(event.target.value)}
            >
              <option value="" disabled>
                -- Choisir un service de livraison --
              </option>
              {shippingOptions.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label} - {option.price}$ ({option.etaDays} jours)
                </option>
              ))}
            </select>
          </label>

          <label>
            Adresse de livraison
            <textarea
              rows={3}
              value={shippingAddress}
              onChange={(event) => setShippingAddress(event.target.value)}
            />
          </label>

          <label className="checkbox">
            <input
              type="checkbox"
              checked={cardEnabled}
              onChange={(event) => setCardEnabled(event.target.checked)}
            />
            Capturer une carte de credit (point boni)
          </label>
          {cardEnabled ? (
            <div className="grid2">
              <input
                placeholder="Nom du titulaire"
                value={cardHolder}
                onChange={(event) => setCardHolder(event.target.value)}
              />
              <input
                placeholder="Numero de carte"
                value={cardNumber}
                onChange={(event) => setCardNumber(event.target.value.replace(/\D/g, ""))}
              />
              <input
                placeholder="MM"
                value={expiryMonth}
                onChange={(event) => setExpiryMonth(event.target.value)}
              />
              <input
                placeholder="AAAA"
                value={expiryYear}
                onChange={(event) => setExpiryYear(event.target.value)}
              />
              <input
                placeholder="CVV"
                value={cvv}
                onChange={(event) => setCvv(event.target.value.replace(/\D/g, ""))}
              />
            </div>
          ) : null}

          <div className="resumeBox">
            <p>Sous-total: {subtotal.toFixed(2)} $</p>
            <p>Livraison: {shippingCost.toFixed(2)} $</p>
            <p>
              <strong>Total: {total.toFixed(2)} $</strong>
            </p>
          </div>

          <button type="button" onClick={goToRevision}>
            Passer a la revision
          </button>
        </div>
      </section>
    </main>
  );
}
