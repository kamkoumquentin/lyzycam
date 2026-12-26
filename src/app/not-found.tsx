import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Compass, Home } from "lucide-react";
import Logo from "@/components/Logo";

export const metadata: Metadata = {
  title: "Page introuvable (404)",
  description:
    "La page que vous recherchez n’existe pas ou a été déplacée. Revenez à l’accueil du site de LYZYCAM Santé Numérique.",
  robots: {
    index: false,
    follow: true,
  },
};

const suggestions = [
  {
    href: "/#a-propos",
    label: "À propos",
    description: "L’entreprise, sa mission et ses valeurs.",
  },
  {
    href: "/#mediskip",
    label: "MediSkip",
    description: "L’écosystème et ses trois plateformes.",
  },
  {
    href: "/#engagements",
    label: "Engagements & FAQ",
    description: "Nos promesses et les réponses aux questions fréquentes.",
  },
  {
    href: "/#contact",
    label: "Contact",
    description: "Demander une démonstration ou rejoindre le pilote.",
  },
];

export default function NotFound() {
  return (
    <main
      id="contenu"
      className="hero-surface relative isolate flex flex-1 items-center overflow-hidden text-white"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-grid-dark opacity-60 [mask-image:radial-gradient(ellipse_75%_70%_at_50%_35%,black_15%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute -right-24 top-0 h-96 w-96 rounded-full bg-accent-600/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute -left-20 bottom-0 h-80 w-80 rounded-full bg-accent-700/30 blur-3xl"
      />

      <div className="relative mx-auto grid w-full max-w-6xl gap-14 px-5 py-20 sm:px-8 lg:grid-cols-12 lg:items-center lg:px-10 lg:py-28">
        <div className="lg:col-span-7">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-[0.66rem] font-bold uppercase tracking-[0.2em] text-slate-300">
            Erreur 404
          </p>
          <p
            aria-hidden="true"
            className="mt-7 font-serif text-[5.5rem] leading-none tracking-[-0.04em] text-white/15 sm:text-[8rem]"
          >
            404
          </p>
          <h1 className="mt-4 max-w-2xl text-balance font-serif text-[2.2rem] leading-[1.1] tracking-[-0.02em] text-white sm:text-[3rem] lg:text-[3.4rem]">
            Cette page a changé de{" "}
            <span className="italic text-slate-300">quartier.</span>
          </h1>
          <p className="mt-5 max-w-xl text-pretty text-[1.02rem] leading-[1.8] text-slate-300">
            La page que vous recherchez n’existe pas, a été déplacée ou n’est
            plus disponible. Pas d’inquiétude&nbsp;: vous pouvez reprendre la
            navigation depuis l’accueil ou nous écrire directement.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-white px-6 py-3.5 text-[0.95rem] font-semibold text-ink transition-colors hover:bg-slate-100"
            >
              <Home className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
              Retour à l’accueil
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
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm sm:p-8">
            <div className="flex items-center gap-3">
              <Logo tone="onDark" markClassName="h-10 w-10" href={null} />
              <div className="h-8 w-px bg-white/10" aria-hidden="true" />
              <p className="text-[0.66rem] font-bold uppercase tracking-[0.2em] text-slate-400">
                Poursuivre la visite
              </p>
            </div>

            <ul className="mt-6 divide-y divide-white/10 border-y border-white/10">
              {suggestions.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group flex items-start justify-between gap-4 py-4 transition-colors"
                  >
                    <span>
                      <span className="block text-[0.98rem] font-bold text-white transition-colors group-hover:text-slate-200">
                        {item.label}
                      </span>
                      <span className="mt-1 block text-[0.86rem] leading-relaxed text-slate-400">
                        {item.description}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/15 text-slate-300 transition-colors group-hover:border-white/35 group-hover:text-white"
                    >
                      <ArrowUpRight className="h-4 w-4" strokeWidth={2.1} />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex items-start gap-3 text-[0.82rem] leading-relaxed text-slate-400">
              <Compass
                className="mt-0.5 h-4 w-4 shrink-0 text-slate-500"
                strokeWidth={2}
                aria-hidden="true"
              />
              <p>
                Vous cherchiez une information légale&nbsp;? Consultez les{" "}
                <Link
                  href="/mentions-legales"
                  className="font-semibold text-slate-200 underline decoration-white/25 underline-offset-4 hover:decoration-white/60"
                >
                  mentions légales
                </Link>{" "}
                ou la{" "}
                <Link
                  href="/confidentialite"
                  className="font-semibold text-slate-200 underline decoration-white/25 underline-offset-4 hover:decoration-white/60"
                >
                  politique de confidentialité
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
