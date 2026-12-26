# LYZYCAM Santé Numérique — site institutionnel

Site vitrine officiel de **LYZYCAM Santé Numérique** (pôle santé numérique de
LYZYCAM, Djeleng V, Bafoussam, Cameroun), présentant sa première solution
phare **MediSkip** et ses trois plateformes : MediSkip Mobile, le portail
patient `mediskip.space` et l’espace officine `pro.mediskip.space`.

## Stack technique

- **Next.js 16.5** (App Router, Server Components) et **React 19**
- **TypeScript 5.9** (mode strict)
- **Tailwind CSS 4** (configuration CSS-first via `@theme` dans `src/app/globals.css`)
- **lucide-react** pour les icônes
- Polices **auto-hébergées** : Manrope (sans) et Source Serif 4 (titres), via
  `next/font/local` — aucun appel à Google Fonts au chargement
- **ESLint 9** avec `eslint-config-next` (Core Web Vitals + TypeScript)

## Démarrage

Prérequis : Node.js 20.9 ou supérieur (testé avec Node 22) et npm.

```bash
npm install
npm run dev        # serveur de développement : http://localhost:3000
npm run lint       # analyse ESLint
npm run typecheck  # vérification TypeScript
npm run build      # build de production
npm run start      # serveur de production (après build)
```

> Sous Windows PowerShell, si `npm` est bloqué par la politique d’exécution,
> utilisez `npm.cmd` (par exemple `npm.cmd run build`).

## Pages et routes

| Route | Description |
| --- | --- |
| `/` | Page d’accueil : hero, à propos & fondateur, écosystème MediSkip, engagements & FAQ, contact |
| `/mentions-legales` | Mentions légales (éditeur, hébergement, propriété intellectuelle, responsabilité…) |
| `/confidentialite` | Politique de confidentialité et de protection des données (loi camerounaise n° 2024/017) |
| `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest` | Générés automatiquement par Next.js |
| `/icon.svg`, `/apple-icon.png` | Favicon et icône Apple générés depuis `src/app` |

Une page 404 personnalisée (`src/app/not-found.tsx`) complète le dispositif.

## Structure du projet

```text
public/
  icons/                      icônes PWA (192, 512, maskable)
  images/
    og-image.png              image Open Graph / Twitter (1200 × 630)
    mediskip/                 captures des 3 plateformes (voir README du dossier)
    entreprise/               portrait du fondateur (voir README du dossier)
src/
  app/
    fonts/                    polices woff2 auto-hébergées
    mentions-legales/         page mentions légales
    confidentialite/          page politique de confidentialité
    globals.css               tokens de design, utilitaires, styles éditoriaux
    layout.tsx                métadonnées SEO, JSON-LD Organization, Navbar/Footer
    page.tsx                  page d’accueil + JSON-LD FAQPage
    sitemap.ts, robots.ts, manifest.ts, not-found.tsx, icon.svg, apple-icon.png
  components/
    Navbar, Hero, AboutSection, MediSkipEcosystem, PlatformShowcase,
    TrustAndFAQ, ContactSection, ContactForm, Footer, LegalShell, SafeImage,
    Logo, SectionLabel, FaqAccordion
    visuals/                  maquettes de repli (MobileMock, WebMock, ProMock, FounderFallback)
  lib/site.ts                 source unique des contenus, coordonnées, FAQ, liens
```

## Personnalisation

### 1. Remplacer les visuels

Les visuels sont **déjà intégrés**. Fichiers utilisés par le site :

| Fichier | Usage | Dimensions actuelles |
| --- | --- | --- |
| `public/images/mediskip/mediskip-mobile.jpg` | MediSkip Mobile (portrait, cadre téléphone) | 720 × 1520 px |
| `public/images/mediskip/mediskip-web.png` | Portail `mediskip.space` | 1359 × 545 px |
| `public/images/mediskip/mediskip-pro.png` | Espace `pro.mediskip.space` — tableau de bord | 1366 × 601 px |
| `public/images/mediskip/mediskip-pro-stock.png` | Espace `pro.mediskip.space` — gestion du stock | 1366 × 605 px |
| `public/images/entreprise/fondateur.jpeg` | Portrait de Kamkoum Quentin, fondateur | 810 × 1080 px (3:4) ; remplaçable par un portrait 4:5, ex. 1200 × 1500 px |

Les quatre captures MediSkip déposées à la racine du dossier (`portail
mobile.jpg`, `portail web.png`, `tableau de bord.png`, `stock.png`) sont
conservées comme sources, mais le site utilise les fichiers optimisés
ci-dessus (filigranes « Activer Windows » retirés, poids réduit). Voir
`public/images/mediskip/README.md` pour le détail.

Dans les cartes MediSkip, la capture mobile est présentée dans un cadre de
téléphone ; les captures paysage sont affichées en entier dans un cadre discret
(sans recadrage). L’espace officine propose un sélecteur accessible
« Tableau de bord » / « Gestion du stock ».

Si vous remplacez une image par un fichier de **même nom**, pensez à vider
`.next/cache/images` avant de reconstruire en production locale (sinon Next.js
peut servir l’ancienne version optimisée) ; mettez aussi à jour `width` et
`height` dans `src/lib/site.ts` si les dimensions changent. Si un fichier est
retiré, la maquette vectorielle de repli réapparaît automatiquement (et le
monogramme pour le portrait du fondateur).

Voir `public/images/mediskip/README.md` et
`public/images/entreprise/README.md` pour les bonnes pratiques (cadrage,
poids, absence de données personnelles, etc.).

### 2. Nom du fondateur

Le fondateur est déjà renseigné dans `src/lib/site.ts` :

- **Nom** : Kamkoum Quentin
- **Rôle** : ingénieur en informatique, option conception et développement des
  systèmes informatiques
- **Portrait** : `public/images/entreprise/fondateur.jpeg`

Ces informations alimentent le paragraphe de présentation, la légende sous la
citation, les mentions légales (fondateur et responsable de la publication) et
les données structurées JSON-LD (`founder`). Pour les modifier, éditez l’objet
`founder` dans `src/lib/site.ts`.

### 3. URL publique du site

Le site répond à l’adresse **https://lyzycam.mediskip.space**. C’est l’URL
canonique par défaut définie dans `src/lib/site.ts` : elle alimente les balises
canonical/Open Graph, le JSON-LD, le sitemap, `robots.txt` et le manifeste, sans
configuration supplémentaire.

La variable `NEXT_PUBLIC_SITE_URL` (voir `.env.example`) permet de la
remplacer ponctuellement, par exemple pour un domaine futur :

```bash
# .env.local — facultatif
NEXT_PUBLIC_SITE_URL=https://lyzycam.mediskip.space
```

### 4. Modifier les contenus

Tous les textes structurants (coordonnées, liens, plateformes, FAQ) sont
centralisés dans `src/lib/site.ts`. Les sections éditoriales sont dans
`src/components/`.

## Formulaire de contact

Le site n’a pas de backend : le formulaire est **validé côté client** (champs
obligatoires, format du téléphone et de l’e-mail, longueur du message, piège
anti-robot, messages d’erreur accessibles), puis il **ouvre le logiciel de
messagerie du visiteur** avec un e-mail prérempli à destination de
`contact@mediskip.space`. Le visiteur doit confirmer l’envoi dans sa messagerie.
Un message de confirmation et des coordonnées de repli (e-mail direct,
WhatsApp) sont affichés.

Pour recevoir les demandes sans dépendre de la messagerie du visiteur, il
faudra brancher un service d’envoi (API route, Resend, Brevo, etc.) ou un
formulaire tiers.

## SEO et accessibilité

- URL canonique de production : `https://lyzycam.mediskip.space` (surchargeable
  via `NEXT_PUBLIC_SITE_URL`), `metadataBase` et `lang="fr"`.
- Métadonnées complètes par page (`title`, `description`, `keywords`, canonical,
  `robots`, Open Graph `fr_CM` pour WhatsApp/LinkedIn, Twitter Cards
  `summary_large_image`, image de partage 1200 × 630).
- Données structurées JSON-LD :
  - `Organization` (coordonnées, RCCM/NIU, `sameAs` vers `https://mediskip.space`
    et `https://pro.mediskip.space`, `founder` Kamkoum Quentin) et `WebSite`
    sur toutes les pages ;
  - `FAQPage` (6 questions) et `SoftwareApplication` (MediSkip) sur l’accueil.
- `sitemap.xml` (3 URL, priorités et fréquences de mise à jour), `robots.txt`
  (host + sitemap, `/api/` exclu) et manifeste PWA générés par Next.js.
- Favicon (`icon.svg`) et icône Apple générés depuis `src/app`.
- Page 404 en `noindex`, sans canonical.
- Validation Google Search Console / Bing Webmaster : renseignez
  `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` ou
  `NEXT_PUBLIC_BING_SITE_VERIFICATION` dans Vercel (voir `.env.example`), puis
  redéployez ; la balise `meta` correspondante est ajoutée automatiquement.
- Images `next/image` avec textes alternatifs descriptifs, formats AVIF/WebP et
  sélecteur d’écran accessible sur la carte `pro.mediskip.space`.
- Accessibilité : lien d’évitement, contrastes, focus visibles, navigation au
  clavier (menu mobile, FAQ, onglets des captures, formulaire), `aria-*`,
  respect de `prefers-reduced-motion`.
- En-têtes de sécurité configurés dans `next.config.ts`.
- Typographie française : espaces insécables avant `:` `;` `!` `?` `%` et dans
  les nombres, apostrophes typographiques.

## Déploiement

Le projet est compatible avec **Vercel** (recommandé, aucune configuration
particulière) ou tout hébergeur Node.js :

1. Importer le dépôt dans Vercel.
2. Déployer — `next build` est exécuté automatiquement.
3. Dans Vercel → projet → *Settings* → *Domains*, ajouter
   `lyzycam.mediskip.space` ; chez le gestionnaire DNS de `mediskip.space`,
   créer l’enregistrement demandé par Vercel (généralement un `CNAME` pour le
   sous-domaine `lyzycam`). Aucune variable d’environnement n’est nécessaire,
   l’URL canonique étant déjà `https://lyzycam.mediskip.space`.

## Informations légales

LYZYCAM — Pôle Santé Numérique · Djeleng V, Bafoussam, Cameroun ·
RCCM : RC/BFM/2023/A/481 · NIU : P100118346791Q ·
Téléphone / WhatsApp : +237 650 355 326 / +237 692 848 948 ·
contact@mediskip.space (produit et partenariats) ·
lyzycam2024@gmail.com (administratif).

Les mentions légales et la politique de confidentialité sont accessibles
depuis le pied de page et directement via `/mentions-legales` et
`/confidentialite`.
