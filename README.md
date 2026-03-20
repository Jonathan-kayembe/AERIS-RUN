# AERIS RUN — E-commerce microservices

Boutique en ligne **running & streetwear** : application **Next.js** (App Router) qui sert de façade utilisateur, branchée sur une architecture **microservices** : catalogue **Django REST** (SQLite), options de livraison **SOAP** (Spring Boot / Java, fourni au cours), persistance des **utilisateurs** et des **commandes** dans **MongoDB**, authentification **Auth.js** (NextAuth) avec mots de passe **hashés** (bcrypt).

---

## Sommaire

- [Le site (fonctionnalités)](#le-site-fonctionnalités)
- [Architecture technique](#architecture-technique)
- [Structure du dépôt](#structure-du-dépôt)
- [Prérequis](#prérequis)
- [Installation et exécution](#installation-et-exécution)
- [Variables d’environnement](#variables-denvironnement)
- [API & flux de données](#api--flux-de-données)
- [Sécurité](#sécurité)
- [Publication (GitHub)](#publication-github)

---

## Le site (fonctionnalités)

| Zone | Description |
|------|-------------|
| **Accueil** | Hero AERIS RUN, mise en avant produit, sections identité / avantages, liens vers catalogue et paiement. |
| **Catalogue** (`/products`) | Liste des produits chargée via **REST Django** (proxy Next `/api/products`). Filtre par recherche et par type (`?type=running-shoes`, `apparel`, `accessories`). |
| **Fiche produit** (`/products/[id]`) | Nom, description, type, prix, stock, visuels (`public/products/`), points forts, spécifications, **ajout au panier** (nom + description + type + prix). |
| **Panier** (`/cart`) | Lignes avec **nom, description, type, quantité**, prix ; ajuster quantité, **retirer** une ligne, sous-total. |
| **Paiement** (`/checkout`) | Coordonnées, adresse, choix **livraison** (données **SOAP** via `/api/soap/livraison`, fallback si service indisponible), saisie carte. |
| **Révision** (`/review`) | Relecture complète avant validation : articles, livraison, totaux, carte masquée ; puis **confirmation** enregistrée en **MongoDB**. |
| **Confirmation** | Récapitulatif avec numéro de commande. |
| **Authentification** | Inscription (mot de passe fort), connexion **Auth.js** ; session JWT. |
| **Profil** | Mise à jour nom / courriel / mot de passe ; liste des commandes MongoDB. |
| **Internationalisation** | Interface **FR / EN** (cookie `site_lang`, dictionnaires centralisés). |

> Pages historiques de démo (`/achat`, `/catalogue`, `/profil`, `/revision` à l’ancienne structure) peuvent coexister ; le parcours principal recommandé est celui ci-dessus.

---

## Architecture technique

```
┌─────────────────────────────────────────────────────────────┐
│                    Navigateur (client)                       │
└─────────────────────────────┬───────────────────────────────┘
                              │
┌─────────────────────────────▼───────────────────────────────┐
│  Next.js 16 (frontend) — SSR / RSC / API Routes             │
│  • Auth.js • MongoDB (users, orders) • proxy REST / SOAP     │
└─────┬───────────────────┬─────────────────────┬─────────────┘
      │                   │                     │
      ▼                   ▼                     ▼
┌───────────┐     ┌───────────────┐     ┌─────────────────┐
│  MongoDB  │     │ Django REST   │     │ SOAP Java       │
│  Atlas /  │     │ SQLite        │     │ (Spring Boot)   │
│  local    │     │ Catalogue     │     │ Livraison       │
└───────────┘     └───────────────┘     └─────────────────┘
```

- **Produit (REST)** : champs alignés avec l’énoncé cours — `name`, `description`, `product_type`, `price`, `quantity`.
- **Commande** : lignes avec `productName`, `productDescription`, `productType`, quantités, totaux, livraison ; paiement optionnel avec **chiffrement AES-256-GCM** du numéro de carte (clé `CARD_ENCRYPTION_KEY`).

---

## Structure du dépôt

```
Projet 3/
├── README.md                 # Ce fichier
├── .gitignore
├── frontend/                 # Next.js (boutique)
│   ├── .env.example          # Modèle des variables (copier → .env)
│   ├── public/products/      # Images produits (noms alignés catalogue)
│   └── src/
│       ├── app/              # Pages App Router + API routes
│       ├── components/
│       └── lib/              # i18n, MongoDB, SOAP client, crypto, etc.
└── backend/                  # Django
    ├── catalog/              # Modèle Product + API REST
    ├── project/              # settings, urls
    └── manage.py
```

---

## Prérequis

- **Node.js** 18+ (recommandé 20+)
- **Python** 3.11+ (3.13 OK)
- **MongoDB** (local ou [MongoDB Atlas](https://www.mongodb.com/atlas))
- **Django** : dépendances dans `backend/requirements.txt`
- **Service SOAP** (optionnel) : projet **Maven / Spring Boot** du cours, URL par défaut souvent `http://localhost:8080/ws`

---

## Installation et exécution

### 1. Backend Django

```powershell
cd backend
python -m venv .venv
# Si l’activation est bloquée : utilise le Python du venv directement
& .\.venv\Scripts\python.exe -m pip install -r requirements.txt
& .\.venv\Scripts\python.exe manage.py migrate
# Peupler le catalogue (produits AERIS)
& .\.venv\Scripts\python.exe manage.py seed_products
& .\.venv\Scripts\python.exe manage.py runserver
```

L’API catalogue est disponible sous **`http://127.0.0.1:8000/api/products/`** (voir `catalog/urls.py`).

### 2. Frontend Next.js

```powershell
cd frontend
npm install
copy .env.example .env
# Éditer .env (voir section suivante)
npm run dev
```

Application : **`http://localhost:3000`**.

### 3. Build production (frontend)

```powershell
cd frontend
npm run build
npm start
```

---

## Variables d’environnement

Fichier **`frontend/.env`** (ne pas commiter — déjà dans `.gitignore`). Modèle : **`frontend/.env.example`**.

| Variable | Rôle |
|----------|------|
| `NEXTAUTH_URL` | URL du site (ex. `http://localhost:3000`) |
| `NEXTAUTH_SECRET` | Secret pour signer les sessions (chaîne longue aléatoire) |
| `MONGODB_URI` | URI de connexion MongoDB |
| `DJANGO_API_URL` | Base URL de l’API Django (ex. `http://localhost:8000/api`) |
| `SOAP_SERVICE_URL` | Endpoint SOAP livraison (ex. `http://localhost:8080/ws`) |
| `CARD_ENCRYPTION_KEY` | (Optionnel / bonus) Clé pour chiffrer le numéro de carte côté serveur |

---

## API & flux de données

| Route Next (exemple) | Rôle |
|----------------------|------|
| `GET /api/products` | Proxy vers Django — liste catalogue REST |
| `GET /api/products/[id]` | Détail produit |
| `GET /api/soap/livraison` | Appels SOAP + options de livraison (fallback possible) |
| `POST /api/register` | Création compte MongoDB + hash bcrypt |
| `POST /api/checkout` | Délègue à `POST /api/orders` (commande authentifiée) |
| `GET/POST .../api/auth/*` | NextAuth |

Les **commandes** nécessitent un utilisateur **connecté** (`POST /api/orders`).

---

## Sécurité

- Mots de passe : **hash bcrypt** (pas de stockage en clair).
- Inscription : règles de **mot de passe fort** (longueur, majuscule, minuscule, chiffre, caractère spécial).
- Carte : numéro chiffré si `CARD_ENCRYPTION_KEY` est défini ; **CVV** non stocké en base.
- Ne jamais commiter **`.env`**, **`db.sqlite3`** avec données réelles, ni clés secrètes.

---

## Publication (GitHub)

```powershell
cd "chemin\vers\Projet 3"
git init
git add .
git commit -m "Initial commit: AERIS RUN e-commerce microservices"
git branch -M main
git remote add origin https://github.com/VOTRE_USER/VOTRE_REPO.git
git push -u origin main
```

---

## Auteurs & contexte

Projet réalisé dans le cadre d’un cours d’**introduction à la programmation distribuée** — intégration **Next.js**, **MongoDB**, **Django REST**, **SOAP** (Spring Boot / Maven), selon les exigences pédagogiques du programme.

**Marque fictive** : **AERIS RUN** — démonstration technique, sans lien avec une entreprise réelle.

---

## Licence

Usage **éducatif**. Vérifier les conditions du cours / de l’institution pour la réutilisation et la citation du code.
