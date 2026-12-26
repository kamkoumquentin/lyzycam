import type { ReactNode } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  FileText,
  ShieldCheck,
} from "lucide-react";
import { LEGAL_UPDATED_AT } from "@/lib/site";

export type TocItem = { id: string; label: string };

type LegalShellProps = {
  eyebrow: string;
  title: string;
  intro: string;
  toc: TocItem[];
  otherPage: { href: string; label: string; description: string };
  children: ReactNode;
};

/**
 * Gabarit commun aux pages légales (mentions légales, confidentialité) :
 * bandeau éditorial, sommaire latéral et contenu rédigé.
 */
export default function LegalShell({
  eyebrow,
  title,
  intro,
  toc,
  otherPage,
  children,
}: LegalShellProps) {
  return (
    <main id="contenu">
      {/* Bandeau */}
      <header className="hero-surface relative isolate overflow-hidden text-white">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-grid-dark opacity-60 [mask-image:radial-gradient(ellipse_75%_75%_at_50%_25%,black_10%,transparent_100%)]"
        />
        <div
          aria-hidden="true"
          className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-accent-600/25 blur-3xl"
        />

        <div className="relative mx-auto max-w-6xl px-5 pb-14 pt-10 sm:px-8 sm:pb-16 sm:pt-14 lg:px-10">
          <nav aria-label="Fil d’Ariane">
            <ol className="flex flex-wrap items-center gap-2 text-[0.8rem] text-slate-400">
              <li>
                <Link
                  href="/"
                  className="rounded-sm transition-colors hover:text-white"
                >
                  Accueil
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li aria-current="page" className="font-medium text-slate-200">
                {eyebrow}
              </li>
            </ol>
          </nav>

          <p className="mt-10 text-[0.68rem] font-bold uppercase tracking-[0.22em] text-slate-400">
            Informations légales
          </p>
          <h1 className="mt-4 max-w-4xl text-balance font-serif text-[2.25rem] leading-[1.08] tracking-[-0.02em] text-white sm:text-[3rem] lg:text-[3.55rem]">
            {title}
          </h1>
          <p className="mt-5 max-w-2xl text-pretty text-[1.02rem] leading-[1.75] text-slate-300">
            {intro}
          </p>
          <p className="mt-7 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-3.5 py-1.5 text-[0.76rem] font-medium text-slate-300">
            <FileText
              className="h-3.5 w-3.5 text-slate-400"
              strokeWidth={2}
              aria-hidden="true"
            />
            Dernière mise à jour&nbsp;: {LEGAL_UPDATED_AT}
          </p>
        </div>
      </header>

      {/* Corps */}
      <div className="bg-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-10 lg:py-20">
          {/* Sommaire (bureau) */}
          <aside className="hidden lg:col-span-3 lg:block">
            <nav aria-label="Sommaire de la page" className="sticky top-28">
              <p className="text-[0.66rem] font-bold uppercase tracking-[0.2em] text-slate-500">
                Sommaire
              </p>
              <ol className="mt-4 border-l border-slate-200">
                {toc.map((item, index) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="-ml-px flex items-baseline gap-2.5 border-l-2 border-transparent py-1.5 pl-4 text-[0.86rem] leading-snug text-body transition-colors hover:border-ink hover:text-ink"
                    >
                      <span className="font-mono text-[0.66rem] text-slate-400">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {item.label}
                    </a>
                  </li>
                ))}
              </ol>

              <Link
                href={otherPage.href}
                className="mt-8 block rounded-2xl border border-slate-200 bg-paper p-4 transition-colors hover:border-slate-300 hover:bg-white"
              >
                <span className="flex items-center gap-2 text-[0.64rem] font-bold uppercase tracking-[0.16em] text-slate-500">
                  <ShieldCheck
                    className="h-4 w-4 text-accent-600"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  À lire aussi
                </span>
                <span className="mt-2 block text-sm font-semibold text-ink">
                  {otherPage.label}
                </span>
                <span className="mt-1 block text-[0.82rem] leading-relaxed text-slate-500">
                  {otherPage.description}
                </span>
              </Link>
            </nav>
          </aside>

          {/* Contenu */}
          <div className="min-w-0 lg:col-span-9">
            <details className="group mb-10 rounded-2xl border border-slate-200 bg-paper lg:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-5 py-4 text-sm font-semibold text-ink [&::-webkit-details-marker]:hidden">
                Sommaire de la page
                <ChevronRight
                  className="h-4 w-4 text-slate-400 transition-transform group-open:rotate-90"
                  aria-hidden="true"
                />
              </summary>
              <ol className="space-y-1 border-t border-slate-200 px-5 py-4">
                {toc.map((item, index) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="flex items-baseline gap-2.5 py-1.5 text-sm text-body hover:text-ink"
                    >
                      <span className="font-mono text-[0.66rem] text-slate-400">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {item.label}
                    </a>
                  </li>
                ))}
              </ol>
            </details>

            <article className="legal-prose max-w-3xl">{children}</article>

            <div className="mt-14 flex flex-col gap-4 border-t border-slate-200 pt-8 sm:flex-row sm:items-center sm:justify-between">
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-sm font-semibold text-ink transition-colors hover:text-accent-700"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Retour à l’accueil
              </Link>
              <Link
                href={otherPage.href}
                className="inline-flex items-center gap-2 text-sm font-semibold text-ink transition-colors hover:text-accent-700"
              >
                {otherPage.label}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
