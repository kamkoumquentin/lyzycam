import {
  Compass,
  HeartHandshake,
  LockKeyhole,
  Scale,
  Target,
} from "lucide-react";
import SafeImage from "@/components/SafeImage";
import SectionLabel from "@/components/SectionLabel";
import FounderFallback from "@/components/visuals/FounderFallback";
import { hasPublicFile } from "@/lib/media";
import { founder } from "@/lib/site";

const values = [
  {
    index: "01",
    title: "Rigueur",
    icon: Scale,
    text: "Chaque fonctionnalité est pensée, testée et documentée. Nous préférons une solution fiable à une promesse spectaculaire.",
  },
  {
    index: "02",
    title: "Proximité",
    icon: HeartHandshake,
    text: "Nous travaillons au contact des officines, à Bafoussam et au-delà. Le terrain nourrit chaque décision produit.",
  },
  {
    index: "03",
    title: "Confidentialité",
    icon: LockKeyhole,
    text: "Les données de santé sont sensibles. Nous appliquons la minimisation, la pseudonymisation et l’anonymisation par défaut.",
  },
];

export default function AboutSection() {
  const hasFounderImage = hasPublicFile(founder.image);

  return (
    <section
      id="a-propos"
      aria-labelledby="a-propos-title"
      className="scroll-mt-24 bg-paper py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="max-w-3xl">
          <SectionLabel index="01">À propos</SectionLabel>
          <h2
            id="a-propos-title"
            className="mt-5 text-balance font-serif text-[2.1rem] leading-[1.12] tracking-[-0.02em] text-ink sm:text-[2.75rem] lg:text-[3.05rem]"
          >
            Une entreprise camerounaise,{" "}
            <span className="italic text-slate-500">
              ancrée dans le réel du soin.
            </span>
          </h2>
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Récit & mission */}
          <div className="lg:col-span-7">
            <p className="text-pretty text-[1.18rem] font-medium leading-[1.65] text-ink sm:text-[1.28rem]">
              Fondé par {founder.name}, ingénieur en informatique, LYZYCAM
              Santé Numérique est le pôle santé numérique de LYZYCAM, basé à
              Djeleng V, Bafoussam. Nous concevons et déployons des outils
              numériques pour les professionnels de santé et les patients.
            </p>

            <div className="mt-6 space-y-5 text-pretty text-[1.01rem] leading-[1.8] text-body">
              <p>
                Notre conviction est simple&nbsp;: le numérique n’a de valeur
                que s’il répond à un besoin réel. Au Cameroun, cela signifie
                des outils sobres, utilisables sur un simple smartphone,
                adaptés à une connectivité irrégulière et respectueux des
                exigences de confidentialité propres au soin.
              </p>
              <p>
                Notre première solution phare, MediSkip, s’attaque à un
                problème quotidien&nbsp;: trouver rapidement un médicament
                disponible près de soi. Elle est aujourd’hui en phase pilote,
                construite main dans la main avec les officines.
              </p>
              <p>
                Notre ambition s’inscrit dans le temps long&nbsp;: bâtir une
                infrastructure numérique de confiance pour la santé, brique
                par brique, en commençant par la pharmacie d’officine.
              </p>
            </div>

            <div className="mt-9 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200/90 bg-white p-6">
                <h3 className="flex items-center gap-2.5 text-[0.68rem] font-bold uppercase tracking-[0.2em] text-slate-500">
                  <Target
                    className="h-4 w-4 text-accent-600"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  Notre mission
                </h3>
                <p className="mt-3 text-[0.98rem] font-medium leading-[1.65] text-ink">
                  Rendre l’information de santé plus accessible et plus fiable,
                  grâce à des outils numériques pensés pour le terrain.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200/90 bg-white p-6">
                <h3 className="flex items-center gap-2.5 text-[0.68rem] font-bold uppercase tracking-[0.2em] text-slate-500">
                  <Compass
                    className="h-4 w-4 text-accent-600"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  Notre vision
                </h3>
                <p className="mt-3 text-[0.98rem] font-medium leading-[1.65] text-ink">
                  Bâtir une infrastructure numérique de confiance pour la santé
                  au Cameroun, en commençant par la pharmacie d’officine.
                </p>
              </div>
            </div>
          </div>

          {/* Portrait du fondateur */}
          <div className="lg:col-span-5">
            <figure className="mx-auto max-w-md rounded-[2rem] border border-slate-200/80 bg-white p-3 shadow-card lg:sticky lg:top-28 lg:max-w-none">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-slate-900">
                {hasFounderImage ? (
                  <SafeImage
                    src={founder.image}
                    alt={founder.imageAlt}
                    sizes="(min-width: 1024px) 420px, (min-width: 640px) 480px, 100vw"
                    imgClassName="object-cover object-bottom"
                    fallback={<FounderFallback />}
                  />
                ) : (
                  <FounderFallback />
                )}
              </div>
              <figcaption className="px-3 pb-3 pt-6 sm:px-4">
                <blockquote className="text-balance font-serif text-[1.38rem] italic leading-[1.42] text-ink">
                  «&nbsp;Nous voulons une santé numérique utile, sobre et
                  durable — pensée à Bafoussam, pour tout le
                  Cameroun.&nbsp;»
                </blockquote>
                <div className="mt-5 flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-px w-8 shrink-0 bg-slate-300"
                  />
                  <span>
                    <span className="block text-sm font-bold text-ink">
                      {founder.name || "Le fondateur"}
                    </span>
                    <span className="mt-0.5 block text-[0.82rem] leading-snug text-slate-500">
                      {founder.role}
                    </span>
                    <span className="mt-1 block text-[0.78rem] font-semibold leading-snug text-slate-600">
                      Fondateur, LYZYCAM Santé Numérique
                    </span>
                  </span>
                </div>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Valeurs */}
        <div className="mt-20 border-t border-slate-200 pt-10">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <h3 className="font-serif text-[1.6rem] leading-tight tracking-[-0.015em] text-ink sm:text-[1.85rem]">
              Trois valeurs, un même standard.
            </h3>
            <p className="max-w-md text-sm leading-relaxed text-slate-500">
              Elles guident chacune de nos décisions, du premier croquis à la
              mise en production.
            </p>
          </div>

          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {values.map(({ index, title, icon: Icon, text }) => (
              <li
                key={title}
                className="group rounded-2xl border border-slate-200/90 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-card"
              >
                <div className="flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-ink text-white transition-colors duration-300 group-hover:bg-accent-700">
                    <Icon
                      className="h-5 w-5"
                      strokeWidth={1.9}
                      aria-hidden="true"
                    />
                  </span>
                  <span className="font-mono text-xs font-semibold tracking-[0.08em] text-slate-400">
                    {index}
                  </span>
                </div>
                <h4 className="mt-5 text-lg font-bold tracking-tight text-ink">
                  {title}
                </h4>
                <p className="mt-2 text-[0.93rem] leading-[1.7] text-body">
                  {text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
