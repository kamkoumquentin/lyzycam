import Link from "next/link";

type Tone = "onLight" | "onDark";

type LogoProps = {
  tone?: Tone;
  withText?: boolean;
  href?: string | null;
  className?: string;
  markClassName?: string;
  onClick?: () => void;
};

/**
 * Monogramme LYZYCAM Santé Numérique : un « L » dont l’angle supérieur
 * porte une croix de santé. Le carré est ardoise sur fond clair,
 * blanc sur fond sombre.
 */
export function LogoMark({
  tone = "onLight",
  className = "h-10 w-10",
}: {
  tone?: Tone;
  className?: string;
}) {
  const tile = tone === "onLight" ? "#0F172A" : "#FFFFFF";
  const glyph = tone === "onLight" ? "#FFFFFF" : "#0F172A";
  const accent = tone === "onLight" ? "#94A3B8" : "#475569";

  return (
    <svg
      viewBox="0 0 40 40"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <rect width="40" height="40" rx="11" fill={tile} />
      <path
        d="M13.6 10.6V27.4H27"
        fill="none"
        stroke={glyph}
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M26.6 9.4V16.2M23.2 12.8H30"
        fill="none"
        stroke={accent}
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Logo({
  tone = "onLight",
  withText = true,
  href = "/",
  className = "",
  markClassName = "h-10 w-10",
  onClick,
}: LogoProps) {
  const isDark = tone === "onDark";

  const inner = (
    <>
      <LogoMark tone={tone} className={markClassName} />
      {withText ? (
        <span className="flex flex-col leading-none">
          <span
            className={`text-[1.1rem] font-extrabold tracking-[0.01em] ${
              isDark ? "text-white" : "text-ink"
            }`}
          >
            LYZYCAM
          </span>
          <span
            className={`mt-[5px] text-[0.56rem] font-bold uppercase tracking-[0.235em] ${
              isDark ? "text-slate-300" : "text-slate-500"
            }`}
          >
            Santé Numérique
          </span>
        </span>
      ) : null}
    </>
  );

  if (!href) {
    return (
      <span className={`inline-flex items-center gap-3 ${className}`}>
        {inner}
      </span>
    );
  }

  return (
    <Link
      href={href}
      onClick={onClick}
      aria-label="LYZYCAM Santé Numérique — retour à l’accueil"
      className={`inline-flex items-center gap-3 rounded-xl ${className}`}
    >
      {inner}
    </Link>
  );
}
