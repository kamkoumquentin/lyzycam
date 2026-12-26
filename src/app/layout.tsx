import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import "./globals.css";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import {
  OG_IMAGE,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  contact,
  founder,
} from "@/lib/site";

const manrope = localFont({
  src: "./fonts/Manrope-latin.woff2",
  variable: "--font-manrope",
  weight: "200 800",
  style: "normal",
  display: "swap",
  fallback: ["system-ui", "Segoe UI", "sans-serif"],
});

const sourceSerif = localFont({
  src: [
    {
      path: "./fonts/SourceSerif4-latin.woff2",
      weight: "200 900",
      style: "normal",
    },
    {
      path: "./fonts/SourceSerif4-Italic-latin.woff2",
      weight: "200 900",
      style: "italic",
    },
  ],
  variable: "--font-source-serif",
  display: "swap",
  fallback: ["Georgia", "Times New Roman", "serif"],
});

const DEFAULT_TITLE =
  "LYZYCAM Santé Numérique — Ingénierie numérique et MediSkip au Cameroun";

const OG_TITLE = DEFAULT_TITLE;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: "%s | LYZYCAM Santé Numérique",
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: contact.legalName,
  category: "santé",
  keywords: [
    "LYZYCAM",
    "LYZYCAM Santé Numérique",
    "santé numérique Cameroun",
    "MediSkip",
    "MediSkip Cameroun",
    "pharmacie Bafoussam",
    "disponibilité médicaments Cameroun",
    "trouver un médicament en pharmacie",
    "espace officine",
    "Bafoussam",
  ],
  openGraph: {
    type: "website",
    locale: "fr_CM",
    url: "/",
    siteName: SITE_NAME,
    title: OG_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: OG_IMAGE.url,
        width: OG_IMAGE.width,
        height: OG_IMAGE.height,
        alt: OG_IMAGE.alt,
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: OG_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: OG_IMAGE.url,
        alt: OG_IMAGE.alt,
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  manifest: "/manifest.webmanifest",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  // Codes de validation Search Console / Bing Webmaster (facultatifs).
  // À renseigner dans les variables d’environnement du projet, puis à redéployer.
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION }
      : undefined,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0F172A",
  colorScheme: "light",
};

/** Données structurées schema.org — Organization & WebSite LYZYCAM Santé Numérique */
const organizationNode = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  legalName: contact.legalName,
  alternateName: ["LYZYCAM Pôle Santé Numérique", "LYZYCAM — Pôle Santé Numérique"],
  url: SITE_URL,
  logo: {
    "@type": "ImageObject",
    "@id": `${SITE_URL}/#logo`,
    url: `${SITE_URL}/icons/icon-512.png`,
    width: 512,
    height: 512,
    caption: SITE_NAME,
  },
  image: {
    "@type": "ImageObject",
    url: `${SITE_URL}${OG_IMAGE.url}`,
    width: OG_IMAGE.width,
    height: OG_IMAGE.height,
  },
  description: SITE_DESCRIPTION,
  email: contact.emailProduct,
  telephone: contact.phones[0].value,
  address: {
    "@type": "PostalAddress",
    streetAddress: contact.address.street,
    addressLocality: contact.address.city,
    addressRegion: contact.address.region,
    addressCountry: "CM",
  },
  areaServed: {
    "@type": "Country",
    name: "Cameroun",
  },
  identifier: [
    {
      "@type": "PropertyValue",
      propertyID: "RCCM",
      value: contact.rccm,
    },
    {
      "@type": "PropertyValue",
      propertyID: "NIU",
      value: contact.niu,
    },
  ],
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: contact.phones[0].value,
      email: contact.emailProduct,
      contactType: "customer service",
      areaServed: "CM",
      availableLanguage: ["fr", "en"],
    },
    {
      "@type": "ContactPoint",
      telephone: contact.phones[1].value,
      email: contact.emailAdmin,
      contactType: "customer service",
      areaServed: "CM",
      availableLanguage: ["fr", "en"],
    },
  ],
  sameAs: [contact.mediskipUrl, contact.mediskipProUrl],
  founder: {
    "@type": "Person",
    "@id": `${SITE_URL}/#fondateur`,
    name: founder.name,
    jobTitle: founder.role,
    image: {
      "@type": "ImageObject",
      url: `${SITE_URL}${founder.image}`,
    },
    worksFor: { "@id": `${SITE_URL}/#organization` },
  },
  brand: {
    "@type": "Brand",
    name: "MediSkip",
    url: contact.mediskipUrl,
  },
};

const websiteNode = {
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: SITE_NAME,
  alternateName: "LYZYCAM",
  description: SITE_DESCRIPTION,
  inLanguage: "fr-CM",
  publisher: { "@id": `${SITE_URL}/#organization` },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@graph": [organizationNode, websiteNode],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="fr" className={`${manrope.variable} ${sourceSerif.variable}`}>
      <body
        id="top"
        className="flex min-h-screen flex-col bg-paper font-sans text-body antialiased"
      >
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
        >
          Aller au contenu principal
        </a>

        <Navbar />
        {children}
        <Footer />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
