# Projet 3 — E-commerce microservices (AERIS RUN)

Application **Next.js** (boutique, panier, checkout, Auth.js, MongoDB) + **Django REST** (catalogue SQLite) + consommation **SOAP** (livraison).

## Structure

- `frontend/` — Next.js (App Router)
- `backend/` — Django + Django REST Framework

## Prérequis

- Node.js 18+
- Python 3.11+ (ou 3.13)
- MongoDB (local ou Atlas)
- Service SOAP Java (optionnel ; fallback livraison si indisponible)

## Démarrage rapide

### Backend

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

### Frontend

```powershell
cd frontend
npm install
# Copier .env.example vers .env et renseigner les variables
npm run dev
```

Variables typiques (voir `.env.example` si présent) : `MONGODB_URI`, `NEXTAUTH_SECRET`, `NEXTAUTH_URL`, `DJANGO_API_URL`, `SOAP_SERVICE_URL`, `CARD_ENCRYPTION_KEY`.

## Publier sur GitHub

1. Crée un dépôt vide sur [github.com/new](https://github.com/new) (sans README si tu initialises ici).

2. Dans le dossier du projet :

```powershell
cd "C:\Technologie du genie informatique\Session 4\Intro programmation distribuée\Projet 3"
git init
git add .
git commit -m "Initial commit: Next.js + Django e-commerce microservices"
git branch -M main
git remote add origin https://github.com/TON_UTILISATEUR/TON_REPO.git
git push -u origin main
```

Remplace `TON_UTILISATEUR/TON_REPO` par ton compte et le nom du dépôt.

> **Important :** ne commite jamais `.env`, mots de passe, ni `db.sqlite3` avec des données sensibles — ils sont listés dans `.gitignore`.
