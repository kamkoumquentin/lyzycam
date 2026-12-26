# Images MediSkip

Ce dossier accueille les captures officielles des plateformes MediSkip.
Tant qu’un fichier attendu est absent, un aperçu stylisé (maquette vectorielle)
s’affiche automatiquement à sa place : le site reste complet et fonctionnel.

## Fichiers utilisés par le site

| Fichier | Plateforme | Dimensions | Remarque |
| --- | --- | --- | --- |
| `mediskip-mobile.jpg` | MediSkip Mobile (Android & iOS) | 720 × 1520 px (portrait) | présenté dans un cadre de téléphone |
| `mediskip-web.png` | Portail patient `mediskip.space` | 1359 × 545 px | capture paysage |
| `mediskip-pro.png` | Espace officine `pro.mediskip.space` — tableau de bord | 1366 × 601 px | 1er écran (onglet par défaut) |
| `mediskip-pro-stock.png` | Espace officine `pro.mediskip.space` — gestion du stock | 1366 × 605 px | 2e écran, affiché via l’onglet « Gestion du stock » |

Ces fichiers sont référencés dans `platforms` (`src/lib/site.ts`). Ils sont
présentés dans un cadre stylisé par le composant `PlatformShowcase`
(`src/components/PlatformShowcase.tsx`) : cadre de téléphone pour le portrait
mobile, capture flottante pour les écrans paysage, et sélecteur accessible
(onglets `aria-pressed`) lorsque la plateforme possède plusieurs écrans.

## Captures d’origine conservées

Les fichiers déposés dans ce dossier sont conservés tels quels comme sources
(ils ne sont **pas** affichés par le site et peuvent être supprimés si vous le
souhaitez) :

| Capture d’origine | Fichier du site | Traitement appliqué |
| --- | --- | --- |
| `portail mobile.jpg` | `mediskip-mobile.jpg` | recodage JPEG (580 Ko → 168 Ko), mêmes dimensions |
| `portail web.png` | `mediskip-web.png` | recadrage du bas (retire le filigrane « Activer Windows » et la bulle d’aide) |
| `tableau de bord.png` | `mediskip-pro.png` | filigrane « Activer Windows » effacé |
| `stock.png` | `mediskip-pro-stock.png` | filigrane « Activer Windows » effacé |

## Remplacer une capture

- Déposez votre nouvelle image sous le même nom de fichier (format et ratio
  proches de ceux du tableau ci-dessus), puis relancez `npm run build` (ou
  rechargez la page en développement).
- En production locale, pensez à vider le cache d’images de Next.js
  (`.next/cache/images`) après avoir remplacé un fichier par un autre de même
  nom, sinon l’ancienne version optimisée peut rester servie. Sur un nouvel
  hébergement, le cache est vide.
- Pour ajouter un écran à une plateforme, ajoutez une entrée dans
  `platforms[i].images` (`src/lib/site.ts`) avec son `label` : un onglet
  supplémentaire apparaîtra automatiquement.
- Les dimensions (`width`, `height`) doivent correspondre au fichier réel : elles
  définissent le ratio d’affichage.

## Bonnes pratiques

- Utilisez des captures **propres** : sans filigrane ni message système
  (« Activer Windows », etc.), idéalement sans barre d’adresse de navigateur.
- N’utilisez que des données fictives ou anonymisées (pas de nom de patient,
  pas de numéro de téléphone réel, pas de données de stock sensibles).
- Optimisez les images : Next.js se charge ensuite de servir des versions
  AVIF/WebP adaptées aux écrans.
- Après ajout, vérifiez le rendu sur mobile et sur ordinateur.

> Les textes alternatifs (`alt`) sont rédigés dans `src/lib/site.ts` ; pensez à
> les adapter si le contenu de vos captures change.
