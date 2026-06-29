# FLORYANA – Application Next.js 14+ & Supabase

Application web moderne pour **FLORYANA**, artisan fleuriste d'exception basé à Rabat (Hassan), livrant à Rabat, Témara et Salé. Ce projet migre l'ancien design vitrine statique vers une architecture performante avec **Next.js 16 (App Router)**, **Supabase** (backend base de données) et **Framer Motion** pour des animations botaniques immersives.

---

## 🌹 Fonctionnalités Clés

- **Page d'Accueil Premium** : Sections vitrines animées (Héros avec pétales flottants animés, processus en 3 étapes, à propos avec citation asymétrique, formulaire de contact).
- **Catalogue de Présentation** : Page `/catalogue` affichant les modèles disponibles sans option de paiement en ligne (conformément à l'activité de service).
- **Formulaire connecté** : Soumission d'une demande de création personnalisée directement insérée en base de données Supabase via une **Next.js Server Action**.
- **Redirection Dynamique** : Le bouton "Demander ce modèle" du catalogue redirige vers l'accueil, pré-remplit le formulaire et fait défiler la page jusqu'au formulaire de contact de manière transparente.
- **Animations Immédiates** : Transitions fluides, apparitions progressives au défilement et micro-interactions soignées.

---

## 🛠️ Stack Technique

- **Framework** : Next.js 16 (App Router & React 19)
- **Langage** : TypeScript
- **Styles** : Tailwind CSS v4 (Configuration de thèmes, clip-paths organiques et animations directement dans `globals.css`)
- **Animations** : Framer Motion
- **Base de Données** : Supabase

---

## 📂 Structure du Projet

```
floryana_rabat/
├── app/
│   ├── layout.tsx             # Polices Google (Playfair & Manrope), SEO, Header/Footer
│   ├── page.tsx               # Accueil (Hero, Processus, À Propos, Formulaire)
│   ├── catalogue/
│   │   └── page.tsx           # Catalogue de modèles avec recherche et filtres
│   ├── globals.css            # Base Tailwind v4, styles de clips organiques (.arch-clip, .organic-clip)
│   └── actions.ts             # Server Action pour insérer les demandes dans Supabase
├── components/
│   ├── Header.tsx             # Barre de navigation fixe & Menu mobile animé
│   ├── Footer.tsx             # Pied de page avec liens & contacts
│   ├── Hero.tsx               # Bannière d'accueil avec pétales de fleurs en suspension
│   ├── ProcessSection.tsx     # Section étapes révélées au scroll
│   ├── AboutSection.tsx       # Section de présentation
│   ├── QuoteBanner.tsx        # Citation signature sur fond vert forêt
│   ├── ContactForm.tsx        # Formulaire de contact client interactif
│   ├── FloralIllustrations.tsx # Composants SVG réutilisables (feuillages, pétales)
│   └── ui/
│       └── Toast.tsx          # Toast de notification succès/erreur animé
├── lib/
│   └── supabase.ts            # Clients Supabase SSR (Serveur, Client, Admin)
├── types/
│   └── supabase.ts            # Interfaces TypeScript de la base de données
├── supabase_schema.sql        # Schéma de tables et données initiales (seeds)
├── .env.local.example         # Fichier exemple de variables d'environnement
└── README.md                  # Documentation du projet
```

---

## 🚀 Installation et Lancement

### 1. Cloner et installer les dépendances
Dans votre terminal :
```bash
# Installer les dépendances
npm install
```

### 2. Configurer Supabase
1. Rendez-vous sur votre dashboard [Supabase](https://supabase.com).
2. Créez un nouveau projet (ou sélectionnez un projet existant).
3. Accédez à l'onglet **SQL Editor** dans le menu latéral gauche.
4. Créez une nouvelle requête, collez-y l'intégralité du fichier [`supabase_schema.sql`](file:///c:/Users/pc/Desktop/webs/floryana_rabat/supabase_schema.sql) et cliquez sur **Run**. Cela va :
   - Créer le type enum `inquiry_type` et `inquiry_status`.
   - Créer les tables `inquiries` (demandes) et `catalog_items` (catalogue).
   - Activer la sécurité RLS (Row Level Security).
   - Insérer des articles floraux de test pour le catalogue.

### 3. Variables d'environnement
Créez un fichier `.env.local` à la racine du projet en vous basant sur `.env.local.example` :
```env
NEXT_PUBLIC_SUPABASE_URL=https://votre-projet.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=votre-cle-anonyme
SUPABASE_SERVICE_ROLE_KEY=votre-cle-service-role
```

*(Vos clés de projet actuelles ont déjà été pré-configurées dans votre fichier `.env.local` local).*

### 4. Lancer le projet localement
```bash
npm run dev
```
Ouvrez [http://localhost:3000](http://localhost:3000) dans votre navigateur pour visualiser le site.

---

## 🧪 Vérification et Production

Pour tester la compilation stricte en vue d'une mise en production :
```bash
npm run build
```
Cette commande génère le dossier `.next` optimisé pour la production et valide l'absence d'erreurs TypeScript ou de l'App Router.
