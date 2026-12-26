import type { ReactNode } from "react";

type Tone = "light" | "dark" | "pharma";

const tones: Record<
  Tone,
  { label: string; pill: string; line: string }
> = {
  light: {
    label: "text-slate-500",
    pill: "border-slate-300 text-ink",
    line: "bg-slate-300",
  },
  dark: {
    label: "text-slate-400",
    pill: "border-white/20 text-slate-100",
    line: "bg-white/20",
  },
  pharma: {
    label: "text-pharma-800",
    pill: "border-pharma-600/30 text-pharma-800",
    line: "bg-pharma-600/40",
  },
};

/**
 * Repère de section numéroté (« 01 — À propos »), partagé par toutes
 * les sections pour un rythme éditorial cohérent.
 */
export default function SectionLabel({
  index,
  tone = "light",
  children,
}: {
  index: string;
  tone?: Tone;
  children: ReactNode;
}) {
  const t = tones[tone];

  return (
    <p className="flex items-center gap-3 text-[0.7rem] font-bold uppercase tracking-[0.2em]">
      <span
        className={`inline-flex h-6 items-center rounded-full border px-2.5 font-mono text-[0.66rem] font-semibold tracking-[0.06em] ${t.pill}`}
      >
        {index}
      </span>
      <span className={t.label}>{children}</span>
      <span aria-hidden="true" className={`h-px w-8 ${t.line}`} />
    </p>
  );
}
