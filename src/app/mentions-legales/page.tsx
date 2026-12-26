import type { Metadata } from "next";
import Link from "next/link";
import LegalShell, { type TocItem } from "@/components/LegalShell";
import { OG_IMAGE, SITE_NAME, contact, founder } from "@/lib/site";

const description =
  "Mentions légales de LYZYCAM Santé Numérique\u00A0: éditeur du site, immatriculation (RCCM, NIU), hébergement, propriété intellectuelle, responsabilité et droit applicable.";

export const metadata: Metadata = {
  title: "Mentions légales",
  description,
  alternates: {
    canonical: "/mentions-legales",
  },
  openGraph: {
    type: "website",
    locale: "fr_CM",
    url: "/mentions-legales",
    siteName: SITE_NAME,
    title: "Mentions légales | LYZYCAM Santé Numérique",
    description,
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
    title: "Mentions légales | LYZYCAM Santé Numérique",
    description,
    images: [{ url: OG_IMAGE.url, alt: OG_IMAGE.alt }],
  },
};

const toc: TocItem[] = [
  { id: "editeur", label: "Éditeur du site" },
  { id: "hebergement", label: "Hébergement et infrastructures" },
  { id: "nature", label: "Nature du site et des services" },
  { id: "propriete-intellectuelle", label: "Propriété intellectuelle" },
  { id: "donnees-personnelles", label: "Données personnelles et cookies" },
  { id: "liens", label: "Liens et services tiers" },
  { id: "responsabilite", label: "Responsabilité et disponibilité" },
  { id: "droit-applicable", label: "Droit applicable et litiges" },
  { id: "contact", label: "Contact" },
  { id: "mise-a-jour", label: "Mise à jour" },
];

const phoneHref = (value: string) => `tel:${value}`;

export default function MentionsLegalesPage() {
  return (
    <LegalShell
      eyebrow="Mentions légales"
      title="Mentions légales"
      intro="Informations relatives à l’éditeur du site, à son hébergement, à la propriété intellectuelle et aux conditions d’utilisation du site institutionnel de LYZYCAM Santé Numérique."
      toc={toc}
      otherPage={{
        href: "/confidentialite",
        label: "Politique de confidentialité",
        description:
          "Comment nous protégeons vos données et celles des patients.",
      }}
    >
      <section aria-labelledby="editeur">
        <h2 id="editeur">1. Éditeur du site</h2>
        <p>
          Le présent site institutionnel est édité par&nbsp;:
        </p>
        <ul>
          <li>
            <strong>Dénomination&nbsp;:</strong> LYZYCAM — Pôle Santé
            Numérique, exerçant sous la dénomination{" "}
            <strong>LYZYCAM Santé Numérique</strong>.
          </li>
          <li>
            <strong>Siège social&nbsp;:</strong> Djeleng V, Bafoussam,
            Cameroun.
          </li>
          <li>
            <strong>Immatriculation&nbsp;:</strong> RCCM n°&nbsp;
            {contact.rccm}.
          </li>
          <li>
            <strong>Identifiant unique (NIU)&nbsp;:</strong>{" "}
            {contact.niu}.
          </li>
          <li>
            <strong>Téléphone / WhatsApp&nbsp;:</strong>{" "}
            <a href={phoneHref(contact.phones[0].value)}>
              {contact.phones[0].label}
            </a>{" "}
            /{" "}
            <a href={phoneHref(contact.phones[1].value)}>
              {contact.phones[1].label}
            </a>
            .
          </li>
          <li>
            <strong>E-mail produit et partenariats&nbsp;:</strong>{" "}
            <a href={`mailto:${contact.emailProduct}`}>
              {contact.emailProduct}
            </a>
            .
          </li>
          <li>
            <strong>E-mail administratif&nbsp;:</strong>{" "}
            <a href={`mailto:${contact.emailAdmin}`}>
              {contact.emailAdmin}
            </a>
            .
          </li>
          <li>
            <strong>Fondateur&nbsp;:</strong> {founder.name}, {founder.role.toLowerCase()}.
          </li>
          <li>
            <strong>Responsable de la publication&nbsp;:</strong> {founder.name},
            fondateur de LYZYCAM, joignable aux coordonnées ci-dessus.
          </li>
        </ul>
        <p>
          LYZYCAM Santé Numérique est l’activité santé numérique de LYZYCAM.
          Elle porte la solution <strong>MediSkip</strong>, qui regroupe les
          services MediSkip Mobile, mediskip.space et pro.mediskip.space.
        </p>
      </section>

      <section aria-labelledby="hebergement">
        <h2 id="hebergement">2. Hébergement et infrastructures</h2>
        <p>
          Le présent site ainsi que les applications web de MediSkip sont
          hébergés par <strong>Vercel Inc.</strong>, 440 N Barranca Ave #4133,
          Covina, CA 91723, États-Unis (
          <a
            href="https://vercel.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            vercel.com
          </a>
          ). Les bases de données et services backend associés peuvent recourir
          à <strong>Supabase Inc.</strong> (
          <a
            href="https://supabase.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            supabase.com
          </a>
          ).
        </p>
        <p>
          Ces infrastructures peuvent être localisées hors du Cameroun. Les
          transferts de données qui en résultent sont encadrés conformément à
          notre{" "}
          <Link href="/confidentialite">politique de confidentialité</Link> et à la
          loi n°&nbsp;2024/017 du 23 décembre 2024 relative à la protection des
          données à caractère personnel au Cameroun.
        </p>
      </section>

      <section aria-labelledby="nature">
        <h2 id="nature">3. Nature du site et des services</h2>
        <p>
          Le présent site est un site vitrine institutionnel. Il présente
          l’activité de LYZYCAM Santé Numérique, sa vision, ses engagements
          envers les pharmacies d’officine et sa première solution phare,
          MediSkip.
        </p>
        <p>
          Les informations publiées sont fournies à titre purement informatif.
          Elles ne constituent ni un avis médical, ni une prescription, ni une
          offre de vente de médicaments. MediSkip met en relation des patients
          et des pharmacies d’officine&nbsp;; les médicaments sont délivrés
          exclusivement par les officines, dans le respect de la réglementation
          camerounaise en vigueur. Aucun médicament n’est vendu ni expédié
          depuis ce site.
        </p>
        <p>
          Les fonctionnalités et les modalités de MediSkip présentées sur ce
          site sont susceptibles d’évoluer, notamment dans le cadre de sa
          phase pilote.
        </p>
      </section>

      <section aria-labelledby="propriete-intellectuelle">
        <h2 id="propriete-intellectuelle">4. Propriété intellectuelle</h2>
        <p>
          L’ensemble des éléments du site — structure, textes, illustrations,
          schémas, identité visuelle, logos, marques et bases de données — est
          la propriété exclusive de LYZYCAM ou de ses partenaires, et est
          protégé par les lois relatives à la propriété intellectuelle.
        </p>
        <p>
          Toute reproduction, représentation, adaptation, diffusion ou
          exploitation, totale ou partielle, sans autorisation écrite préalable
          de LYZYCAM est interdite. Les dénominations MediSkip, MediSkip
          Mobile, mediskip.space et pro.mediskip.space, ainsi que les logos
          associés, sont utilisés par LYZYCAM Santé Numérique.
        </p>
      </section>

      <section aria-labelledby="donnees-personnelles">
        <h2 id="donnees-personnelles">
          5. Données personnelles et cookies
        </h2>
        <p>
          Le traitement des données à caractère personnel collectées via ce
          site et via les services MediSkip est décrit en détail dans notre{" "}
          <Link href="/confidentialite">
            politique de confidentialité et de protection des données
          </Link>
          .
        </p>
        <p>
          Ce site n’utilise pas de cookies publicitaires ni de traceurs tiers
          à des fins de profilage. Seuls des cookies ou stockages strictement
          nécessaires au fonctionnement et à la sécurité du site peuvent être
          utilisés. Pour toute question relative à vos données&nbsp;:{" "}
          <a href={`mailto:${contact.emailAdmin}`}>{contact.emailAdmin}</a>.
        </p>
      </section>

      <section aria-labelledby="liens">
        <h2 id="liens">6. Liens et services tiers</h2>
        <p>
          Le site contient des liens vers des plateformes et services tiers,
          notamment{" "}
          <a
            href={contact.mediskipUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            mediskip.space
          </a>{" "}
          et{" "}
          <a
            href={contact.mediskipProUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            pro.mediskip.space
          </a>
          . Ces liens sont fournis pour faciliter l’accès aux services de
          MediSkip.
        </p>
        <p>
          LYZYCAM Santé Numérique n’exerce aucun contrôle sur les contenus,
          politiques ou pratiques de sites tiers autres que les siens et
          décline toute responsabilité à leur égard. Les liens externes
          s’ouvrent dans une nouvelle fenêtre.
        </p>
      </section>

      <section aria-labelledby="responsabilite">
        <h2 id="responsabilite">7. Responsabilité et disponibilité</h2>
        <p>
          LYZYCAM Santé Numérique s’efforce d’assurer l’exactitude et la mise
          à jour des informations publiées sur ce site, sans garantir l’absence
          d’erreurs, d’omissions ou d’interruptions. Le site est accessible
          24&nbsp;h/24 et 7&nbsp;j/7, sous réserve des opérations de
          maintenance, des mises à jour ou de tout événement indépendant de sa
          volonté.
        </p>
        <p>
          L’éditeur ne saurait être tenu responsable des dommages directs ou
          indirects résultant de l’utilisation ou de l’impossibilité
          d’utiliser le site. Les informations relatives à MediSkip sont
          susceptibles d’évoluer, en particulier pendant la phase pilote.
        </p>
      </section>

      <section aria-labelledby="droit-applicable">
        <h2 id="droit-applicable">
          8. Droit applicable et règlement des litiges
        </h2>
        <p>
          Le présent site et les présentes mentions légales sont soumis au
          droit camerounais. En cas de différend, les parties s’efforceront
          d’abord de trouver une solution amiable. À défaut, le litige sera
          porté devant les juridictions compétentes de Bafoussam, Cameroun,
          sauf disposition légale impérative contraire.
        </p>
      </section>

      <section aria-labelledby="contact">
        <h2 id="contact">9. Contact</h2>
        <p>
          Pour toute question relative au site ou aux présentes mentions
          légales&nbsp;:
        </p>
        <ul>
          <li>
            <strong>LYZYCAM — Pôle Santé Numérique</strong>, Djeleng V,
            Bafoussam, Cameroun.
          </li>
          <li>
            Téléphone / WhatsApp&nbsp;:{" "}
            <a href={phoneHref(contact.phones[0].value)}>
              {contact.phones[0].label}
            </a>{" "}
            /{" "}
            <a href={phoneHref(contact.phones[1].value)}>
              {contact.phones[1].label}
            </a>
            .
          </li>
          <li>
            E-mail&nbsp;:{" "}
            <a href={`mailto:${contact.emailProduct}`}>
              {contact.emailProduct}
            </a>{" "}
            (produit et partenariats) ou{" "}
            <a href={`mailto:${contact.emailAdmin}`}>
              {contact.emailAdmin}
            </a>{" "}
            (administratif).
          </li>
        </ul>
      </section>

      <section aria-labelledby="mise-a-jour">
        <h2 id="mise-a-jour">10. Mise à jour</h2>
        <p>
          Les présentes mentions légales peuvent être modifiées à tout moment
          afin de tenir compte des évolutions du site, des services ou de la
          réglementation applicable. La version applicable est celle publiée
          sur cette page, dont la date de dernière mise à jour figure en
          en-tête.
        </p>
      </section>
    </LegalShell>
  );
}
