import Link from "next/link";
import { LockKeyhole, MapPin, Wallet } from "lucide-react";
import FaqAccordion from "@/components/FaqAccordion";
import SectionLabel from "@/components/SectionLabel";
import { faqItems } from "@/lib/site";

const promises = [
  {
    icon: LockKeyhole,
    title: "Vos données restent les vôtres.",
    text: "Stock, prix et échanges vous appartiennent. Jamais revendus, jamais partagés avec une autre officine.",
  },
  {
    icon: Wallet,
    title: "Zéro engagement pendant le pilote.",
    text: "0\u00A0FCFA, sans durée imposée. Vous restez libre d’arrêter à tout moment.",
  },
  {
    icon: MapPin,
    title: "Un interlocuteur à Bafoussam.",
    text: "Une équipe locale, joignable, qui connaît les réalités de votre officine.",
  },
];

export default function TrustAndFAQ() {
  return (
    <section
      id="engagements"
      aria-labelledby="engagements-title"
      className="scroll-mt-24 bg-white py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="max-w-3xl">
          <SectionLabel index="03">Transparence &amp; engagements</SectionLabel>
          <h2
            id="engagements-title"
            className="mt-5 text-balance font-serif text-[2.1rem] leading-[1.12] tracking-[-0.02em] text-ink sm:text-[2.75rem] lg:text-[3.05rem]"
          >
            Des engagements clairs,{" "}
            <span className="italic text-slate-500">
              avant même de commencer.
            </span>
          </h2>
          <p className="mt-5 text-pretty text-[1.04rem] leading-[1.8] text-body">
            Nous savons qu’un pharmacien titulaire ne confie pas son quotidien
            à un nouvel outil sans garanties. Voici, sans détour, ce que
            MediSkip fait — et ce qu’il ne fait pas.
          </p>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Engagement */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-[1.75rem] bg-ink p-7 text-white shadow-card sm:p-9 lg:sticky lg:top-28">
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-grid-dark opacity-50 [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_75%)]"
              />
              <div
                aria-hidden="true"
                className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-accent-600/40 blur-3xl"
              />

              <div className="relative">
                <p className="text-[0.66rem] font-bold uppercase tracking-[0.22em] text-slate-400">
                  Notre engagement
                </p>
                <h3 className="mt-4 text-balance font-serif text-[1.8rem] leading-[1.18] tracking-[-0.015em] text-white sm:text-[2.05rem]">
                  Trois promesses que nous tenons.
                </h3>

                <ul className="mt-8 space-y-6">
                  {promises.map(({ icon: Icon, title, text }) => (
                    <li key={title} className="flex gap-4">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[0.06] text-slate-100">
                        <Icon
                          className="h-[18px] w-[18px]"
                          strokeWidth={1.9}
                          aria-hidden="true"
                        />
                      </span>
                      <div>
                        <p className="text-[0.98rem] font-bold text-white">
                          {title}
                        </p>
                        <p className="mt-1 text-[0.9rem] leading-[1.65] text-slate-300">
                          {text}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="mt-9 border-t border-white/10 pt-6 text-[0.84rem] leading-relaxed text-slate-400">
                  Une question, un doute&nbsp;? L’équipe vous répond
                  directement, sans intermédiaire.
                </div>
              </div>
            </div>
          </div>

          {/* FAQ */}
          <div
            id="faq"
            className="scroll-mt-28 lg:col-span-7 lg:scroll-mt-32"
          >
            <p className="flex items-center gap-2.5 text-[0.66rem] font-bold uppercase tracking-[0.2em] text-slate-500">
              <span className="grid h-6 w-6 place-items-center rounded-full border border-slate-300 font-mono text-[0.64rem] font-semibold text-ink">
                ?
              </span>
              Questions fréquentes
            </p>
            <h3 className="mt-4 font-serif text-[1.6rem] leading-tight tracking-[-0.015em] text-ink sm:text-[1.85rem]">
              Six questions que se posent les titulaires.
            </h3>

            <div className="mt-7">
              <FaqAccordion items={faqItems} />
            </div>

            <p className="mt-6 text-sm leading-relaxed text-slate-500">
              Votre question n’apparaît pas ici&nbsp;?{" "}
              <Link
                href="/#contact"
                className="font-semibold text-ink underline decoration-slate-300 underline-offset-4 transition-colors hover:decoration-ink"
              >
                Écrivez-nous
              </Link>{" "}
              ou appelez-nous au{" "}
              <a
                href="tel:+237650355326"
                className="font-semibold text-ink underline decoration-slate-300 underline-offset-4 transition-colors hover:decoration-ink"
              >
                +237&nbsp;650&nbsp;355&nbsp;326
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
