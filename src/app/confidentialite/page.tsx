import type { Metadata } from "next";
import Link from "next/link";
import LegalShell, { type TocItem } from "@/components/LegalShell";
import { OG_IMAGE, SITE_NAME, contact } from "@/lib/site";

const description =
  "Politique de confidentialité et de protection des données de LYZYCAM Santé Numérique et de MediSkip\u00A0: données collectées, finalités, anonymisation des patients, durées de conservation, sécurité et vos droits.";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description,
  alternates: {
    canonical: "/confidentialite",
  },
  openGraph: {
    type: "website",
    locale: "fr_CM",
    url: "/confidentialite",
    siteName: SITE_NAME,
    title: "Politique de confidentialité | LYZYCAM Santé Numérique",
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
    title: "Politique de confidentialité | LYZYCAM Santé Numérique",
    description,
    images: [{ url: OG_IMAGE.url, alt: OG_IMAGE.alt }],
  },
};

const toc: TocItem[] = [
  { id: "preambule", label: "Préambule" },
  { id: "responsable", label: "Responsable du traitement" },
  { id: "donnees-collectees", label: "Données que nous collectons" },
  { id: "finalites", label: "Finalités et bases juridiques" },
  { id: "destinataires", label: "Destinataires et sous-traitants" },
  { id: "donnees-sante", label: "Données de santé et anonymisation" },
  { id: "transferts", label: "Transferts hors du Cameroun" },
  { id: "durees", label: "Durées de conservation" },
  { id: "securite", label: "Sécurité" },
  { id: "cookies", label: "Cookies et traceurs" },
  { id: "droits", label: "Vos droits" },
  { id: "mineurs", label: "Mineurs" },
  { id: "modification", label: "Modification de la politique" },
  { id: "contact", label: "Contact" },
];

const tableWrapClass = "-mx-1 overflow-x-auto px-1";

export default function ConfidentialitePage() {
  return (
    <LegalShell
      eyebrow="Politique de confidentialité"
      title="Politique de confidentialité et de protection des données"
      intro="Chez LYZYCAM Santé Numérique, la protection de votre vie privée et de celle des patients est une exigence de base. Cette politique explique, simplement et précisément, quelles données nous traitons, pourquoi, et quels sont vos droits."
      toc={toc}
      otherPage={{
        href: "/mentions-legales",
        label: "Mentions légales",
        description:
          "Éditeur, immatriculation, hébergement et propriété intellectuelle.",
      }}
    >
      <section aria-labelledby="preambule">
        <h2 id="preambule">1. Préambule</h2>
        <p>
          LYZYCAM Santé Numérique, pôle santé numérique de LYZYCAM
          («&nbsp;nous&nbsp;»), accorde une importance particulière à la
          protection de votre vie privée et de vos données à caractère
          personnel.
        </p>
        <p>
          La présente politique décrit quelles données nous collectons,
          pourquoi et comment nous les utilisons, combien de temps nous les
          conservons et quels sont vos droits. Elle s’applique au présent site
          institutionnel ainsi qu’aux services MediSkip (MediSkip Mobile,
          mediskip.space et pro.mediskip.space), sauf mention contraire.
        </p>
        <p>
          Elle est rédigée conformément à la loi camerounaise n°&nbsp;2024/017
          du 23 décembre 2024 relative à la protection des données à caractère
          personnel au Cameroun, ainsi qu’aux principes de minimisation, de
          loyauté, de transparence et de sécurité.
        </p>
      </section>

      <section aria-labelledby="responsable">
        <h2 id="responsable">2. Responsable du traitement</h2>
        <p>
          Le responsable du traitement des données décrites ci-dessous est{" "}
          <strong>LYZYCAM — Pôle Santé Numérique</strong> (LYZYCAM Santé
          Numérique), dont le siège social est situé à Djeleng V, Bafoussam,
          Cameroun.
        </p>
        <ul>
          <li>
            <strong>Immatriculation&nbsp;:</strong> RCCM n°&nbsp;
            {contact.rccm}.
          </li>
          <li>
            <strong>Identifiant unique (NIU)&nbsp;:</strong> {contact.niu}.
          </li>
          <li>
            <strong>Contact données personnelles&nbsp;:</strong>{" "}
            <a href={`mailto:${contact.emailAdmin}`}>
              {contact.emailAdmin}
            </a>{" "}
            (voie administrative) ou{" "}
            <a href={`mailto:${contact.emailProduct}`}>
              {contact.emailProduct}
            </a>{" "}
            (produit et partenariats).
          </li>
          <li>
            <strong>Téléphone / WhatsApp&nbsp;:</strong>{" "}
            <a href={`tel:${contact.phones[0].value}`}>
              {contact.phones[0].label}
            </a>{" "}
            /{" "}
            <a href={`tel:${contact.phones[1].value}`}>
              {contact.phones[1].label}
            </a>
            .
          </li>
        </ul>
      </section>

      <section aria-labelledby="donnees-collectees">
        <h2 id="donnees-collectees">3. Données que nous collectons</h2>
        <p>
          Nous ne collectons que les données strictement nécessaires aux
          finalités décrites à la section&nbsp;4.
        </p>

        <h3>a) Via le formulaire de contact de ce site</h3>
        <ul>
          <li>votre nom ou le nom de votre pharmacie&nbsp;;</li>
          <li>votre numéro de téléphone ou de WhatsApp&nbsp;;</li>
          <li>votre adresse e-mail&nbsp;;</li>
          <li>le contenu de votre message.</li>
        </ul>
        <p>
          Le formulaire de ce site prépare un e-mail dans votre logiciel de
          messagerie. Aucune donnée n’est enregistrée sur nos serveurs tant
          que vous n’avez pas envoyé cet e-mail.
        </p>

        <h3>b) Via les services MediSkip — espace officine (pro.mediskip.space)</h3>
        <ul>
          <li>
            <strong>Données d’identification professionnelle&nbsp;:</strong>{" "}
            nom de la pharmacie, adresse, localisation, horaires, numéro de
            téléphone, adresse e-mail et identifiants de connexion.
          </li>
          <li>
            <strong>Données de catalogue et de stock&nbsp;:</strong>{" "}
            dénominations des produits, prix, niveaux de disponibilité, ainsi
            que les photos ou documents (PDF) importés aux fins d’extraction
            assistée par intelligence artificielle.
          </li>
          <li>
            <strong>Échanges&nbsp;:</strong> contenu des demandes reçues des
            patients, réponses apportées par l’officine et messages adressés
            au support.
          </li>
          <li>
            <strong>Données techniques et journaux d’activité&nbsp;:</strong>{" "}
            date et heure de connexion, adresse IP, actions réalisées dans
            l’espace officine.
          </li>
        </ul>

        <h3>c) Via les services MediSkip — patients (MediSkip Mobile, mediskip.space)</h3>
        <ul>
          <li>
            <strong>Identifiant pseudonymisé&nbsp;:</strong> aucune identité
            civile n’est requise pour rechercher un médicament ou échanger
            avec une officine.
          </li>
          <li>
            <strong>Requêtes de recherche&nbsp;:</strong> nom du médicament
            recherché, ville ou zone géographique, date et heure.
          </li>
          <li>
            <strong>Demandes adressées aux officines&nbsp;:</strong> contenu
            des messages et des demandes de disponibilité.
          </li>
          <li>
            <strong>Coordonnées facultatives&nbsp;:</strong> celles que le
            patient choisit librement de communiquer dans ses échanges avec
            l’officine.
          </li>
        </ul>

        <h3>d) Via la navigation sur ce site</h3>
        <ul>
          <li>
            <strong>Données techniques de connexion&nbsp;:</strong> adresse
            IP, type de navigateur, date et heure de consultation, pages
            demandées, à des fins de sécurité et de mesure d’audience
            agrégée.
          </li>
        </ul>

        <div className="legal-note">
          <p>
            <strong>Important&nbsp;:</strong> merci de ne pas communiquer de
            données de santé détaillées (diagnostic, traitement, ordonnance)
            via le formulaire de contact de ce site. Ces informations relèvent
            de la relation confidentielle entre le patient et son pharmacien
            ou son médecin.
          </p>
        </div>
      </section>

      <section aria-labelledby="finalites">
        <h2 id="finalites">4. Finalités et bases juridiques</h2>
        <div className={tableWrapClass}>
          <table className="min-w-[580px]">
            <thead>
              <tr>
                <th scope="col">Finalité</th>
                <th scope="col">Données concernées</th>
                <th scope="col">Base juridique</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  Répondre à vos demandes de démonstration ou d’information
                </td>
                <td>Nom, téléphone, e-mail, message</td>
                <td>
                  Consentement, manifesté par l’envoi du message
                </td>
              </tr>
              <tr>
                <td>
                  Créer et gérer votre espace officine, afficher votre vitrine
                  et vos disponibilités
                </td>
                <td>
                  Données professionnelles, catalogue, stock, prix
                </td>
                <td>
                  Exécution du service (contrat ou mesures précontractuelles),
                  y compris pendant la phase pilote
                </td>
              </tr>
              <tr>
                <td>
                  Permettre les échanges entre patients et officines et traiter
                  les demandes clients
                </td>
                <td>
                  Identifiants pseudonymisés, contenu des messages
                </td>
                <td>Exécution du service</td>
              </tr>
              <tr>
                <td>
                  Produire l’observatoire anonymisé de la demande locale
                </td>
                <td>
                  Données de recherche agrégées et anonymisées
                </td>
                <td>
                  Intérêt légitime à mieux connaître la demande de santé&nbsp;;
                  données anonymes
                </td>
              </tr>
              <tr>
                <td>
                  Assurer la sécurité, la traçabilité et le bon fonctionnement
                  des services
                </td>
                <td>Journaux techniques et d’activité</td>
                <td>
                  Intérêt légitime à la sécurité des systèmes et à la
                  prévention des usages frauduleux
                </td>
              </tr>
              <tr>
                <td>
                  Respecter nos obligations légales et répondre aux demandes
                  des autorités
                </td>
                <td>Données strictement nécessaires</td>
                <td>Obligation légale</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Lorsque la base juridique est le consentement, vous pouvez le retirer
          à tout moment, sans que cela remette en cause la licéité des
          traitements déjà réalisés.
        </p>
      </section>

      <section aria-labelledby="destinataires">
        <h2 id="destinataires">5. Destinataires et sous-traitants</h2>
        <p>
          Vos données ne sont jamais vendues. Elles sont accessibles
          uniquement&nbsp;:
        </p>
        <ul>
          <li>
            aux membres habilités de l’équipe LYZYCAM Santé Numérique, dans la
            limite de leurs missions&nbsp;;
          </li>
          <li>
            aux prestataires techniques qui nous accompagnent (hébergement,
            base de données, messagerie transactionnelle, analyse technique),
            liés par des engagements contractuels de confidentialité et de
            sécurité&nbsp;;
          </li>
          <li>
            à l’officine destinataire, pour les seules demandes et informations
            qui la concernent&nbsp;;
          </li>
          <li>
            aux autorités compétentes, lorsque la loi l’exige ou sur
            réquisition légale.
          </li>
        </ul>
        <p>
          L’hébergement des applications web est assuré par Vercel Inc. Les
          bases de données applicatives peuvent recourir à Supabase Inc.&nbsp;;
          ces prestataires agissent sur nos instructions documentées et ne
          peuvent pas utiliser vos données pour leur propre compte.
        </p>
      </section>

      <section aria-labelledby="donnees-sante">
        <h2 id="donnees-sante">
          6. Données de santé, anonymisation et déontologie
        </h2>
        <p>
          Le secret professionnel et la protection de la vie privée des
          patients sont au cœur de notre conception des services.
        </p>
        <ul>
          <li>
            <strong>Pseudonymisation&nbsp;:</strong> dans l’espace officine,
            les patients qui échangent avec la pharmacie sont identifiés par
            des identifiants pseudonymisés (par exemple «&nbsp;Client
            n°&nbsp;7&nbsp;») et non par leur nom.
          </li>
          <li>
            <strong>Anonymisation&nbsp;:</strong> l’observatoire de la demande
            repose exclusivement sur des données agrégées et anonymisées. Il
            ne permet pas d’identifier un patient ni de reconstituer un profil
            individuel.
          </li>
          <li>
            <strong>Minimisation&nbsp;:</strong> nous ne collectons pas de
            données de santé identifiantes pour alimenter l’observatoire. Les
            recherches portent sur des noms de médicaments, des villes et des
            dates.
          </li>
          <li>
            <strong>Rôle du pharmacien&nbsp;:</strong> les échanges entre un
            patient et une officine s’inscrivent dans la relation de conseil
            et de délivrance qui relève de la compétence du pharmacien et
            respecte ses obligations déontologiques.
          </li>
          <li>
            <strong>Absence de décision automatisée&nbsp;:</strong> nous
            n’utilisons pas vos données pour prendre des décisions automatisées
            produisant des effets juridiques à votre égard.
          </li>
        </ul>
        <p>
          L’extraction assistée par intelligence artificielle des listes de
          stock (à partir d’une photo ou d’un PDF) est réalisée pour le compte
          de l’officine et sous sa responsabilité. Le pharmacien conserve la
          maîtrise des informations publiées dans sa vitrine et de ses
          disponibilités.
        </p>
      </section>

      <section aria-labelledby="transferts">
        <h2 id="transferts">7. Transferts hors du Cameroun</h2>
        <p>
          Les services MediSkip reposent sur des infrastructures cloud
          internationales. Certaines données peuvent donc être traitées dans
          des pays situés hors du Cameroun, notamment au sein de l’Union
          européenne et aux États-Unis.
        </p>
        <p>
          Conformément à la loi n°&nbsp;2024/017, ces transferts sont encadrés
          par des garanties appropriées&nbsp;: engagements contractuels de
          sécurité et de confidentialité, chiffrement des échanges et accès
          restreint aux seules personnes habilitées. Pour obtenir une
          information sur les garanties applicables, écrivez-nous à{" "}
          <a href={`mailto:${contact.emailAdmin}`}>{contact.emailAdmin}</a>.
        </p>
      </section>

      <section aria-labelledby="durees">
        <h2 id="durees">8. Durées de conservation</h2>
        <div className={tableWrapClass}>
          <table className="min-w-[540px]">
            <thead>
              <tr>
                <th scope="col">Type de données</th>
                <th scope="col">Durée de conservation</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Demandes envoyées via le formulaire de contact</td>
                <td>3&nbsp;ans à compter du dernier échange</td>
              </tr>
              <tr>
                <td>Compte et espace officine</td>
                <td>
                  Pendant la durée de la relation, puis archivage à des fins de
                  preuve pendant 5&nbsp;ans au plus
                </td>
              </tr>
              <tr>
                <td>Catalogue, stock et prix de l’officine</td>
                <td>
                  Pendant la relation, puis suppression ou anonymisation dans
                  un délai de 90&nbsp;jours après la clôture du compte
                </td>
              </tr>
              <tr>
                <td>Demandes clients et échanges avec les patients</td>
                <td>
                  24&nbsp;mois après le dernier échange, puis anonymisation
                </td>
              </tr>
              <tr>
                <td>Journaux techniques et de sécurité</td>
                <td>12&nbsp;mois</td>
              </tr>
              <tr>
                <td>Données de l’observatoire (anonymes)</td>
                <td>
                  Conservées sans limitation de durée, sous forme agrégée et
                  non identifiante
                </td>
              </tr>
              <tr>
                <td>Données nécessaires au respect d’une obligation légale</td>
                <td>Durée prévue par la réglementation applicable</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Lorsque la finalité d’un traitement est atteinte, les données sont
          supprimées ou anonymisées de manière irréversible.
        </p>
      </section>

      <section aria-labelledby="securite">
        <h2 id="securite">9. Sécurité</h2>
        <p>
          Nous mettons en œuvre des mesures techniques et organisationnelles
          raisonnables et appropriées pour protéger vos données contre la
          perte, l’altération, la divulgation non autorisée et l’accès
          illicite, notamment&nbsp;:
        </p>
        <ul>
          <li>le chiffrement des flux (HTTPS/TLS)&nbsp;;</li>
          <li>
            le contrôle d’accès et l’authentification individuelle des membres
            de l’équipe&nbsp;;
          </li>
          <li>le principe du moindre privilège&nbsp;;</li>
          <li>des sauvegardes régulières&nbsp;;</li>
          <li>la journalisation des activités sensibles&nbsp;;</li>
          <li>
            la sensibilisation de l’équipe à la confidentialité et à la
            protection des données&nbsp;;
          </li>
          <li>
            une procédure de notification en cas de violation de données,
            conformément à la loi n°&nbsp;2024/017.
          </li>
        </ul>
        <p>
          Aucun système n’est infaillible. Si vous constatez un comportement
          suspect ou une vulnérabilité, merci de nous en informer à{" "}
          <a href={`mailto:${contact.emailAdmin}`}>{contact.emailAdmin}</a>.
        </p>
      </section>

      <section aria-labelledby="cookies">
        <h2 id="cookies">10. Cookies et traceurs</h2>
        <p>
          Le présent site institutionnel n’utilise pas de cookies publicitaires
          ni de traceurs tiers à des fins de profilage ou de publicité ciblée.
          Aucun consentement préalable n’est donc requis pour le consulter.
        </p>
        <p>
          Des cookies ou stockages strictement nécessaires peuvent être
          utilisés pour assurer la sécurité et le bon fonctionnement de
          l’interface. Les services MediSkip utilisent les cookies de session
          nécessaires à l’authentification et à la sécurité des comptes.
        </p>
        <p>
          Si de nouveaux traceurs soumis à consentement étaient introduits, la
          présente politique serait mise à jour et un mécanisme de
          consentement serait mis en place.
        </p>
      </section>

      <section aria-labelledby="droits">
        <h2 id="droits">11. Vos droits</h2>
        <p>
          Conformément à la loi n°&nbsp;2024/017 du 23 décembre 2024, vous
          disposez notamment des droits suivants&nbsp;:
        </p>
        <ul>
          <li>
            <strong>Droit d’information&nbsp;:</strong> savoir si des données
            vous concernant sont traitées et obtenir des informations claires
            sur ces traitements.
          </li>
          <li>
            <strong>Droit d’accès&nbsp;:</strong> obtenir une copie des
            données vous concernant.
          </li>
          <li>
            <strong>Droit de rectification&nbsp;:</strong> faire corriger des
            données inexactes ou incomplètes.
          </li>
          <li>
            <strong>Droit d’effacement&nbsp;:</strong> demander la suppression
            de vos données lorsque leur conservation n’est plus justifiée.
          </li>
          <li>
            <strong>Droit d’opposition&nbsp;:</strong> vous opposer, pour des
            motifs légitimes, à certains traitements.
          </li>
          <li>
            <strong>Droit au retrait du consentement&nbsp;:</strong> retirer à
            tout moment votre consentement lorsque le traitement repose sur
            celui-ci.
          </li>
          <li>
            <strong>Droit de réclamation&nbsp;:</strong> introduire une
            réclamation auprès de l’Autorité de protection des données à
            caractère personnel compétente.
          </li>
        </ul>
        <p>
          Pour exercer vos droits, écrivez à{" "}
          <a href={`mailto:${contact.emailAdmin}`}>{contact.emailAdmin}</a> ou
          à LYZYCAM — Pôle Santé Numérique, Djeleng V, Bafoussam, Cameroun.
          Nous pouvons vous demander un justificatif d’identité en cas de
          doute raisonnable sur votre identité. Nous répondons dans les
          meilleurs délais et, en principe, sous 30&nbsp;jours.
        </p>
        <p>
          Les pharmaciens titulaires peuvent également mettre à jour ou
          supprimer eux-mêmes les informations de leur espace officine.
        </p>
      </section>

      <section aria-labelledby="mineurs">
        <h2 id="mineurs">12. Mineurs</h2>
        <p>
          Les services MediSkip s’adressent à des personnes majeures ou à des
          mineurs représentés par leur représentant légal. Nous ne collectons
          pas sciemment de données concernant des mineurs sans l’intervention
          de leur représentant légal. Si vous pensez qu’une telle collecte a
          eu lieu, contactez-nous pour y remédier.
        </p>
      </section>

      <section aria-labelledby="modification">
        <h2 id="modification">13. Modification de la politique</h2>
        <p>
          Nous pouvons mettre à jour la présente politique pour tenir compte
          de l’évolution de nos services, des usages ou de la réglementation.
          En cas de modification substantielle, nous vous en informerons par
          les moyens appropriés (notification dans l’espace officine ou
          message sur le site).
        </p>
        <p>
          La date de dernière mise à jour figure en en-tête de cette page.
          Nous vous invitons à la consulter régulièrement.
        </p>
      </section>

      <section aria-labelledby="contact">
        <h2 id="contact">14. Contact</h2>
        <p>
          Pour toute question, réclamation ou demande relative à vos données
          personnelles&nbsp;:
        </p>
        <ul>
          <li>
            <strong>LYZYCAM — Pôle Santé Numérique</strong>, Djeleng V,
            Bafoussam, Cameroun.
          </li>
          <li>
            E-mail&nbsp;:{" "}
            <a href={`mailto:${contact.emailAdmin}`}>
              {contact.emailAdmin}
            </a>{" "}
            (administratif) ou{" "}
            <a href={`mailto:${contact.emailProduct}`}>
              {contact.emailProduct}
            </a>{" "}
            (produit et partenariats).
          </li>
          <li>
            Téléphone / WhatsApp&nbsp;:{" "}
            <a href={`tel:${contact.phones[0].value}`}>
              {contact.phones[0].label}
            </a>{" "}
            /{" "}
            <a href={`tel:${contact.phones[1].value}`}>
              {contact.phones[1].label}
            </a>
            .
          </li>
          <li>
            Consultez également nos{" "}
            <Link href="/mentions-legales">mentions légales</Link>.
          </li>
        </ul>
      </section>
    </LegalShell>
  );
}
