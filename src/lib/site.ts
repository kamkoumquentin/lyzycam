/**
 * Données institutionnelles et contenus partagés du site
 * LYZYCAM Santé Numérique.
 *
 * Pour personnaliser le site (domaine, fondateur, etc.), modifiez
 * uniquement ce fichier.
 */

/**
 * URL canonique du site.
 *
 * Priorité : NEXT_PUBLIC_SITE_URL (domaine définitif) → URL Vercel du projet
 * (VERCEL_PROJECT_PRODUCTION_URL / VERCEL_URL, détectées automatiquement) →
 * domaine de repli « https://lyzycam.cm ». Aucun domaine n’étant encore
 * enregistré à ce jour, ce repli est provisoire : renseignez
 * NEXT_PUBLIC_SITE_URL dès qu’un domaine est disponible.
 */
const vercelHost =
  process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;
const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

export const SITE_URL = (
  configuredSiteUrl ||
  (vercelHost
    ? `https://${vercelHost.replace(/^https?:\/\//, "")}`
    : "https://lyzycam.cm")
).replace(/\/+$/, "");

export const SITE_NAME = "LYZYCAM Santé Numérique";

export const SITE_DESCRIPTION =
  "LYZYCAM Santé Numérique, le pôle santé numérique de LYZYCAM basé à Bafoussam, conçoit des solutions fiables pour l’accès aux soins au Cameroun. Découvrez notre première solution phare, MediSkip.";

export const OG_IMAGE = {
  url: "/images/og-image.png",
  width: 1200,
  height: 630,
  alt: "LYZYCAM Santé Numérique — L’ingénierie numérique au service de l’accès aux soins au Cameroun",
};

export const LEGAL_UPDATED_AT = "25 décembre 2026";

export const contact = {
  legalName: "LYZYCAM — Pôle Santé Numérique",
  brand: SITE_NAME,
  address: {
    street: "Djeleng V",
    city: "Bafoussam",
    region: "Région de l’Ouest",
    country: "Cameroun",
    full: "Djeleng V, Bafoussam, Cameroun",
  },
  rccm: "RC/BFM/2023/A/481",
  niu: "P100118346791Q",
  phones: [
    { label: "+237\u00A0650\u00A0355\u00A0326", value: "+237650355326" },
    { label: "+237\u00A0692\u00A0848\u00A0948", value: "+237692848948" },
  ],
  whatsapp: { label: "+237\u00A0650\u00A0355\u00A0326", value: "237650355326" },
  emailProduct: "contact@mediskip.space",
  emailAdmin: "lyzycam2024@gmail.com",
  mediskipUrl: "https://mediskip.space",
  mediskipProUrl: "https://pro.mediskip.space",
} as const;

export const WHATSAPP_URL = `https://wa.me/${contact.whatsapp.value}`;

export type NavItem = {
  id: string;
  label: string;
  href: string;
};

export const navLinks: NavItem[] = [
  { id: "a-propos", label: "À propos", href: "/#a-propos" },
  { id: "mediskip", label: "MediSkip", href: "/#mediskip" },
  { id: "engagements", label: "Engagements", href: "/#engagements" },
  { id: "faq", label: "FAQ", href: "/#faq" },
  { id: "contact", label: "Contact", href: "/#contact" },
];

/**
 * Portrait du fondateur : le fichier actuel est
 * public/images/entreprise/fondateur.jpeg (format 3:4, 810 × 1080 px).
 * Pour le remplacer, déposez un portrait 4:5 (ex. 1200 × 1500 px) sous le
 * même nom, ou sous fondateur.jpg en adaptant `image` ci-dessous.
 * Un visuel de repli élégant s’affiche automatiquement si le fichier
 * est absent.
 */
export const founder = {
  name: "Kamkoum Quentin",
  role: "Ingénieur en informatique, option conception et développement des systèmes informatiques",
  image: "/images/entreprise/fondateur.jpeg",
  imageAlt:
    "Portrait de Kamkoum Quentin, ingénieur en informatique et fondateur de LYZYCAM Santé Numérique, à Bafoussam",
};

export type PlatformImage = {
  /** Chemin public de la capture (dans /public/images/mediskip/). */
  src: string;
  /** Texte alternatif descriptif et localisé. */
  alt: string;
  /** Dimensions intrinsèques du fichier (servent au ratio d’affichage). */
  width: number;
  height: number;
  /** Libellé de l’onglet lorsque la plateforme présente plusieurs écrans. */
  label?: string;
};

export type Platform = {
  id: "mobile" | "web" | "pro";
  name: string;
  badge: string;
  description: string;
  /**
   * Captures officielles de la plateforme. Si un fichier est absent,
   * la maquette vectorielle de repli prend automatiquement le relais.
   */
  images: PlatformImage[];
  features: string[];
  href: string;
  ctaLabel: string;
  external: boolean;
};

export const platforms: Platform[] = [
  {
    id: "mobile",
    name: "MediSkip Mobile",
    badge: "Android & iOS",
    description:
      "L’application mobile pour rechercher un médicament, repérer les pharmacies qui en disposent et garder le lien avec son officine, où que l’on soit.",
    images: [
      {
        src: "/images/mediskip/mediskip-mobile.jpg",
        alt: "Aperçu de l’application mobile MediSkip sur Android et iOS\u00A0: recherche de paracétamol et carte des pharmacies à Bafoussam",
        width: 720,
        height: 1520,
      },
    ],
    features: [
      "Recherche de médicaments par nom",
      "Pharmacies ouvertes autour de vous",
      "Disponibilité indiquée par les officines",
      "Échanges directs avec la pharmacie",
    ],
    href: "/#contact",
    ctaLabel: "Rejoindre le pilote",
    external: false,
  },
  {
    id: "web",
    name: "mediskip.space",
    badge: "Portail web patient",
    description:
      "Le portail patient accessible depuis un simple navigateur, sans installation\u00A0: rechercher un médicament, explorer la carte et consulter les fiches des pharmacies.",
    images: [
      {
        src: "/images/mediskip/mediskip-web.png",
        alt: "Aperçu du portail web patient mediskip.space\u00A0: recherche de médicament, carte des pharmacies et fiches officines à Bafoussam",
        width: 1359,
        height: 545,
      },
    ],
    features: [
      "Aucune installation requise",
      "Recherche par médicament et par ville",
      "Carte des pharmacies et horaires",
      "Fiches officines claires et à jour",
    ],
    href: contact.mediskipUrl,
    ctaLabel: "Ouvrir le portail patient",
    external: true,
  },
  {
    id: "pro",
    name: "pro.mediskip.space",
    badge: "Espace officine",
    description:
      "Le poste de travail du pharmacien\u00A0: une vitrine à jour, un stock importé par photo ou PDF grâce à l’IA, les demandes des patients et une messagerie bilingue français–anglais.",
    images: [
      {
        src: "/images/mediskip/mediskip-pro.png",
        alt: "Aperçu du tableau de bord de l’espace officine pro.mediskip.space\u00A0: consultations, demande en ville et interactions clients",
        width: 1366,
        height: 601,
        label: "Tableau de bord",
      },
      {
        src: "/images/mediskip/mediskip-pro-stock.png",
        alt: "Aperçu de la gestion du stock sur pro.mediskip.space\u00A0: liste des médicaments, prix unitaires et disponibilités",
        width: 1366,
        height: 605,
        label: "Gestion du stock",
      },
    ],
    features: [
      "Vitrine et fiche pharmacie personnalisables",
      "Stock par photo ou PDF avec analyse IA",
      "Messagerie bilingue français / anglais",
      "Observatoire anonymisé de la demande",
    ],
    href: contact.mediskipProUrl,
    ctaLabel: "Accéder à l’espace officine",
    external: true,
  },
];

export type FaqItem = {
  question: string;
  answer: string;
};

export const faqItems: FaqItem[] = [
  {
    question: "Que faites-vous de mes données de stock et de prix\u00A0?",
    answer:
      "Elles restent votre propriété. Vos données de stock et de prix servent uniquement à montrer votre disponibilité aux patients et à alimenter l’observatoire de la demande sous forme agrégée et anonymisée. Elles ne sont jamais revendues, ni transmises à un tiers, ni visibles par une autre officine. Vous pouvez les corriger ou les retirer à tout moment.",
  },
  {
    question: "Remplacez-vous mon logiciel de caisse ou de comptabilité\u00A0?",
    answer:
      "Non. MediSkip ne remplace ni votre logiciel de caisse, ni votre comptabilité, ni votre gestion réglementaire des stocks. C’est un outil complémentaire, centré sur la relation patient, la visibilité de votre officine et la lecture de la demande locale. Vous gardez vos outils et vos habitudes de travail.",
  },
  {
    question: "Respectez-vous l’anonymat des patients et la déontologie\u00A0?",
    answer:
      "Oui. Les patients qui échangent avec votre officine sont identifiés par des identifiants pseudonymisés, et l’observatoire ne repose que sur des recherches agrégées et anonymisées\u00A0: aucun nom, aucun numéro, aucune donnée de santé identifiante. Les échanges restent dans le cadre de la plateforme, dans le respect du secret professionnel et de vos obligations déontologiques.",
  },
  {
    question: "Combien coûte la phase pilote et que se passe-t-il après\u00A0?",
    answer:
      "La phase pilote est proposée à 0\u00A0FCFA, sans engagement de durée. Elle sert à construire l’outil avec les premières officines, à partir de leurs retours réels. Après le pilote, les conditions d’abonnement seront annoncées clairement et à l’avance\u00A0: vous resterez libre de poursuivre ou d’arrêter.",
  },
  {
    question: "Combien de temps cela prend-il à mon équipe\u00A0?",
    answer:
      "Quelques minutes pour créer votre vitrine et importer votre stock à partir d’une photo ou d’un PDF grâce à l’IA. Au quotidien, tout se fait en quelques clics\u00A0: mettre à jour une disponibilité, répondre à une demande, ajuster un prix. L’outil est pensé pour s’intégrer à votre routine, pas pour la compliquer.",
  },
  {
    question: "Qui m’accompagne en cas de blocage technique\u00A0?",
    answer:
      "L’équipe de LYZYCAM Santé Numérique, basée à Bafoussam, vous accompagne directement\u00A0: prise en main, import initial, réponses à vos questions et suivi pendant toute la phase pilote. Joignez-nous au +237\u00A0650\u00A0355\u00A0326 ou au +237\u00A0692\u00A0848\u00A0948 (téléphone et WhatsApp), ou par e-mail à contact@mediskip.space.",
  },
];
