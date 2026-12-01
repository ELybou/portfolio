# Portfolio — Elybou Wedad

Portfolio personnel premium construit avec **Next.js 16 (App Router)**, **React 19**,
**TypeScript**, **Tailwind CSS 4**, **Framer Motion** et **Lucide**.

- Thème sombre, accents bleu électrique, dégradés et effets de verre.
- Interface **français / anglais / arabe** avec prise en charge complète du **RTL**.
- Visuels abstraits générés en CSS/SVG — aucune photo personnelle.
- Formulaire de contact validé côté client et côté serveur, avec stockage dans
  Supabase, notifications e-mail facultatives via Resend et **repli mailto honnête**.
- SEO : titre, description, Open Graph, Twitter Card, icône et données structurées.

## Démarrage

```bash
npm install
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000).

Autres commandes :

```bash
npm run lint
npm run build
npm run start
```

## Personnaliser le contenu

Tout le contenu éditable se trouve dans `lib/content.ts` :

- `siteConfig` : e-mail, GitHub, LinkedIn, WhatsApp, URL du site.
- `stats` : chiffres affichés dans la section À propos.
- `skillCategories` : catégories et technologies (aucun pourcentage inventé).
- `projects` : projets, fonctionnalités, stack et liens.
- `education` : parcours et établissements.
- `experiences` : l’entrée actuelle décrit une **opportunité recherchée**,
  pas une expérience passée inventée.

Les textes d’interface sont dans `lib/i18n/dictionaries/` (`fr.ts`, `en.ts`,
`ar.ts`). Le français est la langue par défaut ; le choix est mémorisé dans
`localStorage`.

> Les liens de contact et les URL de projet livrés sont des **placeholders**.
> Remplacez-les avant toute mise en ligne.

## Formulaire de contact

La route `POST /api/contact` :

1. limite la taille du corps de requête et applique une limite de 5 envois
   par IP et par tranche de 10 minutes (mémoire du processus) ;
2. valide les champs avec les règles partagées de `lib/validation.ts` ;
3. ignore silencieusement les soumissions du champ piège (anti-spam) ;
4. enregistre le message dans la table `contact_messages` de Supabase ;
5. envoie une notification via Resend si les variables sont présentes.

Avant le premier envoi, exécutez le SQL de
[`supabase/migrations/20261201200000_create_contact_messages.sql`](./supabase/migrations/20261201200000_create_contact_messages.sql)
dans **Supabase → SQL Editor**. La migration active RLS, autorise uniquement
l’insertion publique des champs du formulaire et n’autorise pas la lecture des
messages depuis le navigateur.

Configurez les variables Supabase ci-dessous dans `.env.local` et dans les
variables d’environnement de l’hébergeur. N’utilisez pas de clé `sb_secret_`
dans l’application : la clé publishable et la politique RLS suffisent.
Si Supabase n’est pas configuré, l’interface propose un lien `mailto:` prérempli.
**Aucun faux succès n’est affiché.**

Variables d’environnement (voir `.env.example`) :

| Variable | Rôle |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | URL du projet Supabase. |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Clé publishable Supabase. |
| `RESEND_API_KEY` | Clé API Resend. |
| `CONTACT_TO_EMAIL` | Adresse qui reçoit les messages. |
| `CONTACT_FROM_EMAIL` | Expéditeur vérifié dans Resend. |
| `NEXT_PUBLIC_SITE_URL` | URL canonique du site. |

Sur Vercel, ajoutez ces variables dans *Project Settings → Environment Variables*.

## Structure

```text
app/
  api/contact/route.ts   API de contact
  globals.css            thème, utilitaires et styles RTL
  layout.tsx             polices, métadonnées, navigation, pied de page
  page.tsx               sections et JSON-LD
components/
  layout/                navbar, footer, fond, lien d’évitement
  sections/              Hero, About, Skills, Projects, Education, Experience, Contact
  ui/                    boutons, titres, révélation, icônes de marque
  visuals/               visuel de code abstrait et aperçu PharmaPlus
lib/
  content.ts             contenu éditable
  supabase.ts            client Supabase côté serveur
  i18n/                  configuration et dictionnaires FR / EN / AR
  validation.ts          règles du formulaire
supabase/
  migrations/            schéma SQL versionné
```

## Accessibilité et performance

- Lien « Aller au contenu », navigation clavier, libellés ARIA et focus visibles.
- `prefers-reduced-motion` respecté par CSS et Framer Motion.
- Images/Aperçus entièrement CSS/SVG, sans photo personnelle.
- Polices chargées avec `next/font` et affichage `swap`.
