/**
 * Visuel de repli pour le portrait du fondateur.
 * Affiché tant que public/images/entreprise/fondateur.jpg n’est pas déposé.
 */
export default function FounderFallback() {
  return (
    <div
      aria-hidden="true"
      className="relative h-full w-full overflow-hidden bg-ink text-white"
    >
      <div className="absolute inset-0 bg-grid-dark opacity-70 [mask-image:radial-gradient(ellipse_at_center,black_15%,transparent_75%)]" />
      <div className="absolute -right-20 -top-16 h-64 w-64 rounded-full bg-accent-500/30 blur-3xl" />
      <div className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-accent-700/40 blur-3xl" />

      <div className="absolute left-1/2 top-[43%] h-[270px] w-[270px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10 sm:h-[320px] sm:w-[320px]" />
      <div className="absolute left-1/2 top-[43%] h-[370px] w-[370px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.06] sm:h-[430px] sm:w-[430px]" />

      {/* Croix discrètes */}
      <svg
        viewBox="0 0 16 16"
        className="absolute left-6 top-7 h-3 w-3 text-white/25"
      >
        <path
          d="M8 1v14M1 8h14"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
      <svg
        viewBox="0 0 16 16"
        className="absolute right-7 top-1/3 h-2.5 w-2.5 text-white/20"
      >
        <path
          d="M8 1v14M1 8h14"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
      <svg
        viewBox="0 0 16 16"
        className="absolute bottom-24 left-9 h-2.5 w-2.5 text-white/20"
      >
        <path
          d="M8 1v14M1 8h14"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>

      <div className="relative flex h-full flex-col items-center justify-center px-6 pb-10 text-center">
        <div className="grid h-28 w-28 place-items-center rounded-full border border-white/15 bg-white/[0.05] shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_28px_50px_-22px_rgba(0,0,0,0.65)] sm:h-32 sm:w-32">
          <span className="font-serif text-[3.4rem] italic leading-none text-white sm:text-6xl">
            L
          </span>
        </div>
        <p className="mt-6 text-[0.62rem] font-bold uppercase tracking-[0.3em] text-slate-100">
          LYZYCAM
        </p>
        <p className="mt-1.5 text-[0.58rem] font-semibold uppercase tracking-[0.24em] text-slate-400">
          Santé Numérique
        </p>
      </div>

      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 border-t border-white/10 bg-ink/50 px-5 py-3.5 text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-slate-400 backdrop-blur-sm">
        <span>Portrait du fondateur</span>
        <span className="flex items-center gap-1.5">
          <span className="h-1 w-1 rounded-full bg-slate-400" />
          Bafoussam
        </span>
      </div>
    </div>
  );
}
