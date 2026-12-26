import Link from "next/link";
import { ArrowDown, ArrowUpRight, Check, Layers, Quote } from "lucide-react";

const trustItems = [
  "Pôle santé numérique de LYZYCAM",
  "Basés à Bafoussam (Djeleng V)",
  "Phase pilote ouverte aux officines",
];

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="hero-surface relative isolate overflow-hidden text-white"
    >
      {/* Grille et halos décoratifs */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-grid-dark opacity-70 [mask-image:radial-gradient(ellipse_80%_70%_at_50%_30%,black_20%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute -left-32 top-1/3 h-96 w-96 rounded-full bg-accent-600/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute -right-24 -top-24 h-[28rem] w-[28rem] rounded-full bg-accent-500/20 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-5 pb-20 pt-14 sm:px-8 sm:pb-24 sm:pt-20 lg:px-10 lg:pb-28 lg:pt-24">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Colonne éditoriale */}
          <div className="lg:col-span-7">
            <p className="animate-rise inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-[0.66rem] font-bold uppercase tracking-[0.2em] text-slate-300">
              <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-slate-300 opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-slate-200" />
              </span>
              Santé numérique · Bafoussam, Cameroun
            </p>

            <h1
              id="hero-title"
              className="animate-rise mt-7 text-balance font-serif text-[2.4rem] leading-[1.07] tracking-[-0.022em] text-white sm:text-[3.35rem] sm:leading-[1.04] lg:text-[3.95rem] xl:text-[4.3rem]"
              style={{ animationDelay: "90ms" }}
            >
              L’ingénierie numérique au service de{" "}
              <span className="italic text-slate-200">l’accès aux soins</span>{" "}
              au Cameroun.
            </h1>

            <p
              className="animate-rise mt-6 max-w-[36rem] text-pretty text-[1.04rem] leading-[1.75] text-slate-300 sm:text-lg"
              style={{ animationDelay: "180ms" }}
            >
              <strong className="font-semibold text-white">
                LYZYCAM Santé Numérique
              </strong>{" "}
              conçoit des outils sobres, fiables et pensés pour le terrain.
              Notre première solution phare,{" "}
              <strong className="font-semibold text-white">MediSkip</strong>,
              rapproche patients et pharmacies pour rendre le médicament plus
              facile à trouver.
            </p>

            <div
              className="animate-rise mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
              style={{ animationDelay: "260ms" }}
            >
              <Link
                href="/#mediskip"
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-white px-6 py-3.5 text-[0.95rem] font-semibold text-ink shadow-[0_18px_40px_-18px_rgba(255,255,255,0.45)] transition-colors hover:bg-slate-100"
              >
                Découvrir MediSkip
                <ArrowDown
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5"
                  strokeWidth={2.2}
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/#contact"
                className="group inline-flex items-center justify-center gap-2.5 rounded-full border border-white/20 bg-white/[0.03] px-6 py-3.5 text-[0.95rem] font-semibold text-white transition-colors hover:border-white/35 hover:bg-white/[0.08]"
              >
                Nous contacter
                <ArrowUpRight
                  className="h-4 w-4 text-slate-300 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  strokeWidth={2.2}
                  aria-hidden="true"
                />
              </Link>
            </div>

            <ul
              className="animate-rise mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm text-slate-300"
              style={{ animationDelay: "340ms" }}
            >
              {trustItems.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <Check
                    className="h-4 w-4 shrink-0 text-slate-400"
                    strokeWidth={2.4}
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Carte manifeste */}
          <div
            className="animate-rise relative lg:col-span-5"
            style={{ animationDelay: "300ms" }}
          >
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.8)] backdrop-blur-sm sm:p-8">
              <svg
                aria-hidden="true"
                viewBox="0 0 200 200"
                className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 text-white/[0.08]"
              >
                <circle
                  cx="100"
                  cy="100"
                  r="96"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
                <circle
                  cx="100"
                  cy="100"
                  r="68"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
                <circle
                  cx="100"
                  cy="100"
                  r="40"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
                <path
                  d="M100 4v192M4 100h192"
                  stroke="currentColor"
                  strokeWidth="1"
                />
              </svg>

              <div className="relative">
                <div className="flex items-center justify-between gap-4">
                  <span className="inline-flex items-center gap-2 text-[0.64rem] font-bold uppercase tracking-[0.22em] text-slate-400">
                    <Quote className="h-3.5 w-3.5" aria-hidden="true" />
                    Notre conviction
                  </span>
                  <span className="font-mono text-[0.62rem] font-medium tracking-[0.12em] text-slate-500">
                    05.48° N · 10.42° E
                  </span>
                </div>

                <p className="mt-7 text-balance font-serif text-[1.65rem] leading-[1.3] tracking-[-0.01em] text-white sm:text-[1.9rem]">
                  «&nbsp;Le numérique n’a de valeur que s’il rend le soin plus
                  simple, plus proche et plus fiable.&nbsp;»
                </p>

                <div className="mt-7 flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="h-px w-10 bg-white/20"
                  />
                  <span className="text-sm text-slate-300">
                    La vision de LYZYCAM Santé Numérique
                  </span>
                </div>
              </div>
            </div>

            {/* Pastille produit en chevauchement */}
            <div className="relative z-10 mx-4 -mt-6 flex items-center gap-3.5 rounded-2xl border border-white/60 bg-white px-5 py-4 text-ink shadow-[0_24px_50px_-20px_rgba(0,0,0,0.55)] sm:mx-8">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-ink text-white">
                <Layers className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-[0.6rem] font-bold uppercase tracking-[0.18em] text-slate-500">
                  Première solution phare
                </span>
                <span className="mt-0.5 flex flex-wrap items-center gap-x-2 text-[0.95rem] font-bold text-ink">
                  MediSkip
                  <span aria-hidden="true" className="text-slate-300">
                    ·
                  </span>
                  <span className="text-[0.82rem] font-semibold text-slate-500">
                    3 plateformes, 1 écosystème
                  </span>
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
