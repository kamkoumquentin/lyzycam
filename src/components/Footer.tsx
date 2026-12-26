import Link from "next/link";
import { ArrowUp, ArrowUpRight, ExternalLink, MapPin } from "lucide-react";
import Logo from "@/components/Logo";
import { contact, navLinks } from "@/lib/site";

const ecosystemLinks = [
  { label: "MediSkip Mobile", href: "/#mediskip", external: false },
  { label: "mediskip.space", href: contact.mediskipUrl, external: true },
  { label: "pro.mediskip.space", href: contact.mediskipProUrl, external: true },
];

const columnTitleClass =
  "text-[0.68rem] font-bold uppercase tracking-[0.2em] text-slate-300";
const footerLinkClass =
  "inline-flex items-center gap-1.5 rounded-sm text-sm text-slate-400 transition-colors hover:text-white";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/5 bg-ink-900 text-slate-400">
      <div className="mx-auto max-w-6xl px-5 pb-10 pt-16 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Marque */}
          <div className="lg:col-span-5">
            <Logo tone="onDark" />
            <p className="mt-6 max-w-sm text-[0.93rem] leading-[1.75]">
              Pôle santé numérique de LYZYCAM, basé à Djeleng V, Bafoussam.
              Nous concevons des solutions numériques utiles, fiables et
              proches du terrain.
            </p>
            <p className="mt-5 inline-flex items-center gap-2 text-sm text-slate-300">
              <MapPin
                className="h-4 w-4 shrink-0 text-slate-500"
                strokeWidth={2}
                aria-hidden="true"
              />
              Djeleng V, Bafoussam, Cameroun
            </p>
            <p className="mt-6 max-w-sm text-[0.82rem] leading-relaxed text-slate-500">
              MediSkip, première solution phare de LYZYCAM Santé Numérique,
              regroupe MediSkip Mobile, mediskip.space et pro.mediskip.space.
            </p>
          </div>

          {/* Colonnes de liens */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <nav aria-label="Explorer le site">
              <h2 className={columnTitleClass}>Explorer</h2>
              <ul className="mt-5 space-y-3">
                {navLinks.map((link) => (
                  <li key={link.id}>
                    <Link href={link.href} className={footerLinkClass}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Écosystème MediSkip">
              <h2 className={columnTitleClass}>Écosystème MediSkip</h2>
              <ul className="mt-5 space-y-3">
                {ecosystemLinks.map((link) => (
                  <li key={link.label}>
                    {link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={footerLinkClass}
                      >
                        {link.label}
                        <ExternalLink
                          className="h-3.5 w-3.5 shrink-0 text-slate-500"
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                        <span className="sr-only">(nouvelle fenêtre)</span>
                      </a>
                    ) : (
                      <Link href={link.href} className={footerLinkClass}>
                        {link.label}
                        <ArrowUpRight
                          className="h-3.5 w-3.5 shrink-0 text-slate-500"
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>

            <nav
              aria-label="Informations légales et contact"
              className="col-span-2 sm:col-span-1"
            >
              <h2 className={columnTitleClass}>Informations</h2>
              <ul className="mt-5 space-y-3">
                <li>
                  <Link href="/mentions-legales" className={footerLinkClass}>
                    Mentions légales
                  </Link>
                </li>
                <li>
                  <Link href="/confidentialite" className={footerLinkClass}>
                    Confidentialité
                  </Link>
                </li>
                <li>
                  <Link href="/#contact" className={footerLinkClass}>
                    Contact
                  </Link>
                </li>
                <li>
                  <a
                    href={`mailto:${contact.emailProduct}`}
                    className={`${footerLinkClass} break-all`}
                  >
                    {contact.emailProduct}
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        </div>

        {/* Mentions légales complètes */}
        <div className="mt-14 border-t border-white/10 pt-7">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <p className="text-[0.82rem] text-slate-400">
              © {year} LYZYCAM Santé Numérique. Tous droits réservés.
            </p>
            <a
              href="#top"
              className="inline-flex w-fit items-center gap-1.5 rounded-sm text-[0.82rem] text-slate-400 transition-colors hover:text-white"
            >
              Retour en haut de page
              <ArrowUp
                className="h-3.5 w-3.5"
                strokeWidth={2.2}
                aria-hidden="true"
              />
            </a>
          </div>
          <p className="mt-4 text-[0.8rem] leading-relaxed text-slate-500">
            LYZYCAM — Pôle Santé Numérique · RCCM&nbsp;: {contact.rccm} ·
            NIU&nbsp;: {contact.niu} · Siège social&nbsp;: Djeleng V,
            Bafoussam, Cameroun.
          </p>
        </div>
      </div>
    </footer>
  );
}
