import Link from "next/link";
import type { JSX } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  ExternalLink,
  Globe,
  ShieldCheck,
  Smartphone,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import PlatformShowcase from "@/components/PlatformShowcase";
import SectionLabel from "@/components/SectionLabel";
import {
  MobileMock,
  ProMock,
  WebMock,
} from "@/components/visuals/ProductMocks";
import { hasPublicFile } from "@/lib/media";
import { platforms, type Platform } from "@/lib/site";

const visuals: Record<Platform["id"], () => JSX.Element> = {
  mobile: MobileMock,
  web: WebMock,
  pro: ProMock,
};

const badgeIcons: Record<Platform["id"], LucideIcon> = {
  mobile: Smartphone,
  web: Globe,
  pro: Building2,
};

const steps = [
  {
    number: "1",
    title: "L’officine se présente",
    text: "La pharmacie publie sa vitrine, ses horaires et son stock — saisis à la main ou importés depuis une photo ou un PDF grâce à l’IA.",
  },
  {
    number: "2",
    title: "Le patient cherche et trouve",
    text: "Sur mediskip.space ou l’application mobile, il recherche un médicament, repère une officine qui en dispose et lui adresse sa demande.",
  },
  {
    number: "3",
    title: "L’officine répond, la donnée s’agrège",
    text: "La demande arrive dans l’espace pro. L’équipe répond, ajuste sa disponibilité, et les recherches anonymisées enrichissent l’observatoire.",
  },
];

const chartBars = [42, 56, 48, 68, 61, 86, 74];
const chartDays = ["L", "M", "M", "J", "V", "S", "D"];

const observatoryPoints = [
  "Recherches agrégées par ville",
  "Tendances par produit",
  "Aucune donnée identifiante",
];

export default function MediSkipEcosystem() {
  return (
    <section
      id="mediskip"
      aria-labelledby="mediskip-title"
      className="relative isolate scroll-mt-24 overflow-hidden bg-[#F1FAF6] py-24 md:py-32"
    >
      {/* Décor de section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-pharma-600/30 to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute -right-32 top-10 h-[30rem] w-[30rem] rounded-full bg-pharma-200/40 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute -left-24 bottom-0 h-96 w-96 rounded-full bg-pharma-100/70 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-dots-pharma opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent_45%)]"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        {/* En-tête de section */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <SectionLabel index="02" tone="pharma">
              Solution phare
            </SectionLabel>
            <h2
              id="mediskip-title"
              className="mt-5 text-balance font-sans text-[2.15rem] font-extrabold leading-[1.06] tracking-[-0.03em] text-pharma-950 sm:text-[2.85rem] lg:text-[3.3rem]"
            >
              MediSkip, l’écosystème qui rapproche{" "}
              <span className="text-pharma-600">patients</span> et{" "}
              <span className="text-pharma-600">pharmacies</span>.
            </h2>
            <p className="mt-6 max-w-2xl text-pretty text-[1.04rem] leading-[1.75] text-slate-600 sm:text-lg">
              MediSkip est la première solution phare de LYZYCAM Santé
              Numérique. En phase pilote, elle réunit trois plateformes
              interconnectées autour d’une même promesse&nbsp;: aider le
              patient à trouver rapidement un médicament disponible, et aider
              l’officine à mieux répondre à la demande locale.
            </p>
          </div>

          <div className="lg:col-span-4">
            <div className="rounded-2xl border border-pharma-200/80 bg-white/85 p-5 shadow-[0_20px_45px_-30px_rgba(6,78,59,0.4)] backdrop-blur-sm sm:p-6 lg:justify-self-end">
              <p className="inline-flex items-center gap-2 rounded-full bg-pharma-50 px-3 py-1.5 text-[0.66rem] font-bold uppercase tracking-[0.16em] text-pharma-800">
                <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-soft-pulse rounded-full bg-pharma-500" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-pharma-600" />
                </span>
                Phase pilote en cours
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Un déploiement progressif, construit avec les premières
                officines partenaires.{" "}
                <span className="font-semibold text-pharma-900">
                  0&nbsp;FCFA, sans engagement.
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Les trois plateformes */}
        <ul className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {platforms.map((platform, index) => {
            const Visual = visuals[platform.id];
            const BadgeIcon = badgeIcons[platform.id];
            /** Captures réellement présentes dans /public/images/mediskip/. */
            const availableImages = platform.images.filter((image) =>
              hasPublicFile(image.src),
            );
            const hasImage = availableImages.length > 0;

            return (
              <li key={platform.id} className="flex">
                <article
                  className={`group flex w-full flex-col overflow-hidden rounded-[1.75rem] border border-pharma-900/10 bg-white shadow-[0_24px_50px_-34px_rgba(6,78,59,0.35)] transition-all duration-300 hover:-translate-y-1.5 hover:border-pharma-300 hover:shadow-pharma ${
                    hasImage ? "" : "md:flex-row"
                  } lg:flex-col`}
                >
                  <div
                    className={`relative aspect-[16/10] shrink-0 overflow-hidden border-b border-pharma-900/[0.06] bg-pharma-50 lg:aspect-[16/11] ${
                      hasImage
                        ? ""
                        : "md:aspect-auto md:min-h-[300px] md:w-[46%] md:border-b-0 md:border-r lg:min-h-0 lg:w-full lg:border-b lg:border-r-0"
                    }`}
                  >
                    {hasImage ? (
                      <PlatformShowcase
                        variant={platform.id}
                        images={availableImages}
                        fallback={<Visual />}
                      />
                    ) : (
                      <Visual />
                    )}
                  </div>

                  <div className="flex flex-1 flex-col p-6 sm:p-8 lg:p-6 xl:p-7">
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-pharma-50 px-2.5 py-1 text-[0.66rem] font-bold uppercase tracking-[0.1em] text-pharma-800">
                        <BadgeIcon
                          className="h-3.5 w-3.5"
                          strokeWidth={2.1}
                          aria-hidden="true"
                        />
                        {platform.badge}
                      </span>
                      <span className="font-mono text-xs font-semibold tracking-[0.08em] text-pharma-700/70">
                        0{index + 1}
                      </span>
                    </div>

                    <h3 className="mt-4 text-[1.45rem] font-extrabold leading-tight tracking-[-0.02em] text-pharma-950">
                      {platform.name}
                    </h3>
                    <p className="mt-2.5 text-[0.95rem] leading-[1.7] text-slate-600">
                      {platform.description}
                    </p>

                    <ul className="mt-5 space-y-2.5">
                      {platform.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2.5 text-[0.9rem] leading-snug text-slate-700"
                        >
                          <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-pharma-100 text-pharma-700">
                            <Check
                              className="h-2.5 w-2.5"
                              strokeWidth={3.2}
                              aria-hidden="true"
                            />
                          </span>
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto pt-7">
                      <div className="border-t border-pharma-900/[0.07] pt-5">
                        {platform.external ? (
                          <a
                            href={platform.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group/link inline-flex items-center gap-2 text-[0.93rem] font-bold text-pharma-700 transition-colors hover:text-pharma-900"
                          >
                            {platform.ctaLabel}
                            <ExternalLink
                              className="h-4 w-4 transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                              strokeWidth={2.2}
                              aria-hidden="true"
                            />
                            <span className="sr-only">
                              (nouvelle fenêtre)
                            </span>
                          </a>
                        ) : (
                          <Link
                            href={platform.href}
                            className="group/link inline-flex items-center gap-2 text-[0.93rem] font-bold text-pharma-700 transition-colors hover:text-pharma-900"
                          >
                            {platform.ctaLabel}
                            <ArrowRight
                              className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-1"
                              strokeWidth={2.2}
                              aria-hidden="true"
                            />
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>

        {/* Parcours : du stock à la demande */}
        <div className="mt-6 overflow-hidden rounded-[1.75rem] border border-pharma-900/10 bg-white shadow-[0_24px_50px_-38px_rgba(6,78,59,0.35)]">
          <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-10">
            <div className="lg:col-span-4">
              <p className="text-[0.66rem] font-bold uppercase tracking-[0.2em] text-pharma-700">
                Comment ça marche
              </p>
              <h3 className="mt-3 text-balance text-[1.6rem] font-extrabold leading-[1.15] tracking-[-0.02em] text-pharma-950 sm:text-[1.8rem]">
                Une même chaîne de valeur, du stock à la demande.
              </h3>
              <p className="mt-3 text-[0.95rem] leading-[1.7] text-slate-600">
                Trois plateformes, un seul flux de confiance&nbsp;: l’officine
                publie, le patient trouve, la donnée utile revient à la
                profession.
              </p>
            </div>

            <ol className="grid gap-6 lg:col-span-8 lg:grid-cols-3 lg:gap-5">
              {steps.map((step) => (
                <li key={step.number} className="flex gap-4 lg:flex-col">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-pharma-600 text-sm font-extrabold text-white shadow-[0_10px_20px_-10px_rgba(5,150,105,0.8)]">
                    {step.number}
                  </span>
                  <div>
                    <h4 className="text-[0.98rem] font-bold leading-snug text-pharma-950">
                      {step.title}
                    </h4>
                    <p className="mt-1.5 text-[0.9rem] leading-[1.65] text-slate-600">
                      {step.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Observatoire anonymisé */}
        <div className="relative mt-6 overflow-hidden rounded-[1.75rem] bg-pharma-950 p-7 text-pharma-50 sm:p-9 lg:p-11">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-grid-dark opacity-40 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)]"
          />
          <div
            aria-hidden="true"
            className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-pharma-500/25 blur-3xl"
          />

          <div className="relative grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 text-[0.66rem] font-bold uppercase tracking-[0.18em] text-pharma-100">
                <ShieldCheck
                  className="h-3.5 w-3.5 text-pharma-300"
                  strokeWidth={2.2}
                  aria-hidden="true"
                />
                Observatoire anonymisé
              </p>
              <h3 className="mt-5 text-balance text-[1.7rem] font-extrabold leading-[1.14] tracking-[-0.025em] text-white sm:text-[2.15rem]">
                Comprendre la demande locale, sans jamais exposer les patients.
              </h3>
              <p className="mt-4 max-w-2xl text-[1rem] leading-[1.75] text-pharma-100/85">
                Les recherches effectuées sur MediSkip sont agrégées et
                anonymisées pour dessiner les tendances de consommation par
                ville et par produit. Votre officine y voit plus clair sur les
                besoins de son quartier&nbsp;; la profession gagne une lecture
                utile du terrain. Aucune donnée identifiante n’est exploitée.
              </p>
              <ul className="mt-6 flex flex-wrap gap-2.5">
                {observatoryPoints.map((point) => (
                  <li
                    key={point}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.05] px-3 py-1.5 text-[0.82rem] font-semibold text-pharma-50"
                  >
                    <Check
                      className="h-3.5 w-3.5 text-pharma-300"
                      strokeWidth={2.6}
                      aria-hidden="true"
                    />
                    {point}
                  </li>
                ))}
              </ul>
            </div>

            {/* Illustration : tendances agrégées */}
            <div className="lg:col-span-5">
              <div
                aria-hidden="true"
                className="rounded-2xl border border-white/10 bg-white/[0.05] p-5 sm:p-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[0.62rem] font-bold uppercase tracking-[0.2em] text-pharma-200/80">
                      Tendances de recherche
                    </p>
                    <p className="mt-1 text-[0.95rem] font-bold text-white">
                      Lecture agrégée sur 7 jours
                    </p>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/10 bg-pharma-900/70 px-2.5 py-1 text-[0.62rem] font-bold uppercase tracking-[0.12em] text-pharma-100">
                    <ShieldCheck
                      className="h-3 w-3 text-pharma-300"
                      strokeWidth={2.4}
                    />
                    Anonyme
                  </span>
                </div>

                <div className="mt-6 flex h-36 items-end gap-2.5 sm:gap-3">
                  {chartBars.map((height, index) => (
                    <div
                      key={chartDays[index] + index}
                      className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                    >
                      <span
                        className="w-full rounded-t-md bg-gradient-to-t from-pharma-600 to-pharma-300"
                        style={{ height: `${height}%` }}
                      />
                      <span className="text-[0.65rem] font-semibold text-pharma-200/70">
                        {chartDays[index]}
                      </span>
                    </div>
                  ))}
                </div>

                <p className="mt-4 border-t border-white/10 pt-4 text-[0.78rem] leading-relaxed text-pharma-100/70">
                  Données agrégées et anonymisées. Aucun profil individuel,
                  aucun nom, aucun numéro.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Appel à l’action pilote */}
        <div className="mt-6 flex flex-col items-start justify-between gap-5 rounded-[1.75rem] border border-pharma-200 bg-white/90 p-6 backdrop-blur-sm sm:flex-row sm:items-center sm:p-7">
          <div className="flex items-start gap-4">
            <span className="hidden h-11 w-11 shrink-0 place-items-center rounded-2xl bg-pharma-600 text-white sm:grid">
              <Sparkles className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-[1.02rem] font-bold text-pharma-950">
                Vous êtes pharmacien titulaire&nbsp;?
              </p>
              <p className="mt-1 text-[0.92rem] leading-relaxed text-slate-600">
                Rejoignez la phase pilote de MediSkip&nbsp;: 0&nbsp;FCFA, sans
                engagement, avec un accompagnement local à Bafoussam.
              </p>
            </div>
          </div>
          <Link
            href="/#contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-pharma-600 px-6 py-3.5 text-sm font-bold text-white shadow-[0_18px_35px_-15px_rgba(5,150,105,0.7)] transition-colors hover:bg-pharma-700"
          >
            Devenir pharmacie pilote
            <ArrowUpRight
              className="h-4 w-4"
              strokeWidth={2.3}
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
