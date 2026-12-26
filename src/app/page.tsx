import type { Metadata } from "next";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import Hero from "@/components/Hero";
import MediSkipEcosystem from "@/components/MediSkipEcosystem";
import TrustAndFAQ from "@/components/TrustAndFAQ";
import { faqItems } from "@/lib/site";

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
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((item) => ({
    "@type": "Question",
    name: plainText(item.question),
    acceptedAnswer: {
      "@type": "Answer",
      text: plainText(item.answer),
    },
  })),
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
          __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
