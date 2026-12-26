import Link from "next/link";
import {
  ArrowUpRight,
  FileText,
  Hash,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import ContactForm from "@/components/ContactForm";
import SectionLabel from "@/components/SectionLabel";
import { WHATSAPP_URL, contact } from "@/lib/site";

const itemIconClass =
  "mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/[0.05] text-slate-200";
const dtClass =
  "text-[0.68rem] font-bold uppercase tracking-[0.16em] text-slate-400";
const ddClass = "mt-1 min-w-0 font-medium leading-relaxed text-white";
const linkClass =
  "rounded-sm underline decoration-white/25 underline-offset-4 transition-colors hover:text-slate-200 hover:decoration-white/60";

export default function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="contact-surface relative isolate scroll-mt-24 overflow-hidden py-24 text-white md:py-32"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-grid-dark opacity-40 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_35%,black_20%,transparent_100%)]"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="max-w-3xl">
          <SectionLabel index="04" tone="dark">
            Contact
          </SectionLabel>
          <h2
            id="contact-title"
            className="mt-5 text-balance font-serif text-[2.1rem] leading-[1.12] tracking-[-0.02em] text-white sm:text-[2.75rem] lg:text-[3.05rem]"
          >
            Parlons de votre officine,{" "}
            <span className="italic text-slate-300">
              prenons le temps d’échanger.
            </span>
          </h2>
          <p className="mt-5 text-pretty text-[1.04rem] leading-[1.8] text-slate-300">
            Une question, une démonstration ou l’envie de rejoindre la phase
            pilote&nbsp;? Écrivez-nous&nbsp;: nous vous répondons dans les
            meilleurs délais.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Formulaire */}
          <div className="lg:col-span-7">
            <div className="rounded-[1.75rem] bg-white p-6 text-ink shadow-[0_40px_80px_-40px_rgba(0,0,0,0.7)] sm:p-8 lg:p-10">
              <div className="mb-7 flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-serif text-[1.55rem] leading-tight tracking-[-0.015em] text-ink">
                    Demander une démonstration
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-500">
                    Réponse rapide, sans engagement. Les champs marqués d’un
                    astérisque (*) sont obligatoires.
                  </p>
                </div>
                <span className="hidden h-11 w-11 shrink-0 place-items-center rounded-2xl bg-paper text-ink sm:grid">
                  <MessageCircle
                    className="h-5 w-5"
                    strokeWidth={1.9}
                    aria-hidden="true"
                  />
                </span>
              </div>

              <ContactForm />
            </div>
          </div>

          {/* Fiche d’identité légale */}
          <div className="lg:col-span-5">
            <div className="flex h-full flex-col rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm sm:p-8">
              <p className="text-[0.66rem] font-bold uppercase tracking-[0.22em] text-slate-400">
                Fiche d’identité légale
              </p>
              <h3 className="mt-3 font-serif text-[1.55rem] leading-tight tracking-[-0.015em] text-white">
                LYZYCAM — Pôle Santé Numérique
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                LYZYCAM Santé Numérique est l’activité santé numérique de
                LYZYCAM, immatriculée au Cameroun.
              </p>

              <dl className="mt-7 space-y-5 text-sm">
                <div className="flex gap-3.5">
                  <span className={itemIconClass}>
                    <MapPin
                      className="h-4 w-4"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                  </span>
                  <div className="min-w-0">
                    <dt className={dtClass}>Siège social</dt>
                    <dd className={ddClass}>Djeleng V, Bafoussam, Cameroun</dd>
                  </div>
                </div>

                <div className="flex gap-3.5">
                  <span className={itemIconClass}>
                    <FileText
                      className="h-4 w-4"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                  </span>
                  <div className="min-w-0">
                    <dt className={dtClass}>RCCM</dt>
                    <dd className={ddClass}>{contact.rccm}</dd>
                  </div>
                </div>

                <div className="flex gap-3.5">
                  <span className={itemIconClass}>
                    <Hash
                      className="h-4 w-4"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                  </span>
                  <div className="min-w-0">
                    <dt className={dtClass}>NIU</dt>
                    <dd className={ddClass}>{contact.niu}</dd>
                  </div>
                </div>

                <div className="flex gap-3.5">
                  <span className={itemIconClass}>
                    <Phone
                      className="h-4 w-4"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                  </span>
                  <div className="min-w-0">
                    <dt className={dtClass}>Tél. / WhatsApp</dt>
                    <dd className={ddClass}>
                      <span className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                        <a
                          href={`tel:${contact.phones[0].value}`}
                          className={`${linkClass} whitespace-nowrap`}
                        >
                          {contact.phones[0].label}
                        </a>
                        <span className="inline-flex items-baseline gap-x-2 whitespace-nowrap">
                          <span aria-hidden="true" className="text-slate-500">
                            /
                          </span>
                          <a
                            href={`tel:${contact.phones[1].value}`}
                            className={linkClass}
                          >
                            {contact.phones[1].label}
                          </a>
                        </span>
                      </span>
                    </dd>
                  </div>
                </div>

                <div className="flex gap-3.5">
                  <span className={itemIconClass}>
                    <Mail
                      className="h-4 w-4"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                  </span>
                  <div className="min-w-0">
                    <dt className={dtClass}>Email produit / partenariats</dt>
                    <dd className={`${ddClass} break-words`}>
                      <a
                        href={`mailto:${contact.emailProduct}`}
                        className={linkClass}
                      >
                        {contact.emailProduct}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex gap-3.5">
                  <span className={itemIconClass}>
                    <Mail
                      className="h-4 w-4"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                  </span>
                  <div className="min-w-0">
                    <dt className={dtClass}>Email administratif</dt>
                    <dd className={`${ddClass} break-words`}>
                      <a
                        href={`mailto:${contact.emailAdmin}`}
                        className={linkClass}
                      >
                        {contact.emailAdmin}
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="mt-auto pt-8">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-white/30 hover:bg-white/[0.1]"
                >
                  Écrire sur WhatsApp
                  <ArrowUpRight
                    className="h-4 w-4"
                    strokeWidth={2.2}
                    aria-hidden="true"
                  />
                  <span className="sr-only">(nouvelle fenêtre)</span>
                </a>

                <p className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[0.82rem] text-slate-400">
                  <Link
                    href="/mentions-legales"
                    className="rounded-sm underline decoration-white/20 underline-offset-4 transition-colors hover:text-white hover:decoration-white/60"
                  >
                    Mentions légales
                  </Link>
                  <Link
                    href="/confidentialite"
                    className="rounded-sm underline decoration-white/20 underline-offset-4 transition-colors hover:text-white hover:decoration-white/60"
                  >
                    Politique de confidentialité
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
