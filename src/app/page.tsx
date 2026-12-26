import type { Metadata } from "next";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import Hero from "@/components/Hero";
import MediSkipEcosystem from "@/components/MediSkipEcosystem";
import TrustAndFAQ from "@/components/TrustAndFAQ";
import {
  faqItems,
  SITE_URL,
  contact,
} from "@/lib/site";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
    languages: {
      "fr-CM": "/",
    },
  },
};

const plainText = (value: string) => value.replace(/\u00A0/g, " ");

const faqJsonLd = {
  "@type": "FAQPage",
  "@id": `${SITE_URL}/#faq`,
  mainEntity: faqItems.map((item) => ({
    "@type": "Question",
    name: plainText(item.question),
    acceptedAnswer: {
      "@type": "Answer",
      text: plainText(item.answer),
    },
  })),
};

const softwareJsonLd = {
  "@type": "SoftwareApplication",
  "@id": `${SITE_URL}/#mediskip`,
  name: "MediSkip",
  url: contact.mediskipUrl,
  description:
    "MediSkip, la solution de LYZYCAM Santé Numérique pour trouver les médicaments disponibles en officine au Cameroun : application mobile, portail patient mediskip.space et espace officine pro.mediskip.space.",
  applicationCategory: "HealthApplication",
  operatingSystem: "Android, iOS, Web",
  inLanguage: ["fr", "en"],
  publisher: { "@id": `${SITE_URL}/#organization` },
  sameAs: [contact.mediskipProUrl],
};

const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [faqJsonLd, softwareJsonLd],
};

export default function HomePage() {
  return (
    <>
      <main id="contenu">
        <Hero />
        <AboutSection />
        <MediSkipEcosystem />
        <TrustAndFAQ />
        <ContactSection />
      </main>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(homeJsonLd).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
