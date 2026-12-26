import {
  LayoutDashboard,
  Lock,
  MapPin,
  MessageSquare,
  Package,
  Plus,
  Search,
  Users,
} from "lucide-react";

/**
 * Placeholders visuels stylisés pour les trois plateformes MediSkip.
 * Ils s’affichent tant que les captures officielles ne sont pas déposées
 * dans /public/images/mediskip/. Le rendu est volontairement « maquette »,
 * dans la palette du produit (émeraude).
 */

export function MockTag({ className = "" }: { className?: string }) {
  return (
    <span
      className={`absolute z-20 inline-flex items-center gap-1 rounded-full border border-white/70 bg-white/90 px-2.5 py-1 text-[0.58rem] font-bold uppercase tracking-[0.14em] text-slate-600 shadow-sm backdrop-blur-sm ${className}`}
    >
      Aperçu illustratif
    </span>
  );
}

function MapPins() {
  return (
    <>
      <span className="absolute left-[27%] top-[38%] grid h-6 w-6 place-items-center rounded-full bg-pharma-600 text-white shadow-md ring-2 ring-white">
        <Plus className="h-3.5 w-3.5" strokeWidth={3.2} />
      </span>
      <span className="absolute left-[58%] top-[20%] grid h-5 w-5 place-items-center rounded-full bg-pharma-700 text-white shadow-md ring-2 ring-white">
        <Plus className="h-3 w-3" strokeWidth={3.2} />
      </span>
      <span className="absolute left-[45%] top-[62%] grid h-5 w-5 place-items-center rounded-full bg-pharma-600 text-white shadow-md ring-2 ring-white">
        <Plus className="h-3 w-3" strokeWidth={3.2} />
      </span>
      <span className="absolute left-[72%] top-[54%] grid h-4 w-4 place-items-center rounded-full bg-pharma-800 text-white shadow-md ring-2 ring-white">
        <Plus className="h-2.5 w-2.5" strokeWidth={3.2} />
      </span>
    </>
  );
}

function AbstractMap({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 320 190"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className={className}
    >
      <rect width="320" height="190" fill="#E4F0E9" />
      <rect x="16" y="136" width="38" height="26" rx="5" fill="#CDE4D8" />
      <rect x="132" y="18" width="48" height="30" rx="5" fill="#D3E8DD" />
      <rect x="238" y="128" width="54" height="34" rx="6" fill="#CDE4D8" />
      <rect x="20" y="28" width="28" height="34" rx="5" fill="#D8EBE1" />
      <path
        d="M0 120 C 50 92, 92 132, 142 100 S 232 46, 320 64"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="13"
        strokeLinecap="round"
      />
      <path
        d="M58 -10 C 70 40, 48 92, 84 200"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <path
        d="M212 -10 C 196 42, 232 96, 208 200"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <path
        d="M-10 38 C 50 46, 120 22, 190 38 S 280 54, 330 42"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M0 120 C 50 92, 92 132, 142 100 S 232 46, 320 64"
        fill="none"
        stroke="#A7F3D0"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/*  1. MediSkip Mobile                                                         */
/* -------------------------------------------------------------------------- */

export function MobileMock() {
  return (
    <div
      aria-hidden="true"
      className="relative h-full w-full overflow-hidden bg-gradient-to-br from-pharma-50 via-white to-pharma-100"
    >
      <div className="absolute -left-12 -top-16 h-48 w-48 rounded-full bg-pharma-200/60 blur-2xl" />
      <div className="absolute -bottom-20 -right-10 h-52 w-52 rounded-full bg-pharma-200/50 blur-2xl" />
      <div className="absolute left-1/2 top-1/2 h-[290px] w-[290px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-pharma-200/80" />
      <div className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-pharma-200/50" />

      {/* Notification flottante */}
      <div className="absolute left-4 top-6 hidden items-center gap-2 rounded-2xl border border-white/80 bg-white/95 px-3 py-2 shadow-[0_16px_35px_-18px_rgba(3,43,33,0.45)] min-[430px]:flex">
        <span className="grid h-7 w-7 place-items-center rounded-full bg-pharma-50 text-pharma-600">
          <MessageSquare className="h-3.5 w-3.5" strokeWidth={2.4} />
        </span>
        <span>
          <span className="block text-[9px] font-bold text-pharma-950">
            Réponse de l’officine
          </span>
          <span className="block text-[8px] text-slate-500">
            «&nbsp;Disponible, venez le retirer&nbsp;»
          </span>
        </span>
      </div>

      {/* Téléphone */}
      <div className="absolute left-1/2 top-7 w-[178px] -translate-x-1/2">
        <div className="rounded-[2rem] border border-pharma-900/10 bg-pharma-950 p-[5px] shadow-[0_28px_55px_-22px_rgba(3,43,33,0.6)]">
          <div className="relative h-[330px] overflow-hidden rounded-[1.65rem] bg-[#F6FAF8]">
            <div className="flex items-center justify-between px-4 pt-2.5 text-[7px] font-bold text-pharma-950">
              <span>9:41</span>
              <span className="flex items-center gap-1">
                <span className="h-1.5 w-3 rounded-[2px] bg-pharma-950/70" />
                <span className="h-1.5 w-1.5 rounded-full bg-pharma-950/70" />
              </span>
            </div>

            <div className="px-3.5 pt-3">
              <p className="flex items-center gap-1 text-[7.5px] font-extrabold uppercase tracking-[0.18em] text-pharma-700">
                <span className="grid h-3 w-3 place-items-center rounded-[4px] bg-pharma-600 text-white">
                  <Plus className="h-2 w-2" strokeWidth={3.4} />
                </span>
                MediSkip
              </p>
              <p className="mt-1.5 text-[13px] font-extrabold leading-[1.15] tracking-tight text-pharma-950">
                Trouvez votre médicament près de vous.
              </p>

              <div className="mt-2.5 flex items-center gap-1.5 rounded-xl bg-pharma-600 px-2.5 py-2 text-[8px] font-semibold text-white shadow-[0_10px_20px_-10px_rgba(5,150,105,0.8)]">
                <Search className="h-3 w-3" strokeWidth={2.6} />
                <span>Paracétamol 500 mg</span>
              </div>

              <div className="relative mt-2.5 h-[84px] overflow-hidden rounded-xl border border-pharma-900/10 bg-[#E4F0E9]">
                <AbstractMap className="absolute inset-0 h-full w-full" />
                <MapPins />
                <span className="absolute right-1.5 top-1.5 inline-flex items-center gap-1 rounded-full bg-white/95 px-1.5 py-0.5 text-[6.5px] font-bold text-pharma-800 shadow-sm">
                  <span className="h-1 w-1 rounded-full bg-pharma-500" />
                  Bafoussam
                </span>
              </div>

              <div className="mt-2.5 flex items-center justify-between gap-2 rounded-xl border border-pharma-900/10 bg-white px-2.5 py-2 shadow-sm">
                <div className="min-w-0">
                  <p className="truncate text-[8.5px] font-bold text-pharma-950">
                    Paracétamol 500 mg
                  </p>
                  <p className="truncate text-[7px] text-slate-500">
                    Pharmacie partenaire · 1,2 km
                  </p>
                </div>
                <span className="shrink-0 rounded-full bg-pharma-50 px-1.5 py-0.5 text-[6.5px] font-bold text-pharma-700">
                  Disponible
                </span>
              </div>

              <div className="mt-1.5 flex items-center justify-between gap-2 rounded-xl border border-pharma-900/10 bg-white px-2.5 py-2 shadow-sm">
                <div className="min-w-0">
                  <p className="truncate text-[8.5px] font-bold text-pharma-950">
                    Amoxicilline 500 mg
                  </p>
                  <p className="truncate text-[7px] text-slate-500">
                    Pharmacie partenaire · 2,4 km
                  </p>
                </div>
                <span className="shrink-0 rounded-full bg-pharma-50 px-1.5 py-0.5 text-[6.5px] font-bold text-pharma-700">
                  Disponible
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <MockTag className="bottom-3 left-3" />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  2. mediskip.space — portail web patient                                    */
/* -------------------------------------------------------------------------- */

export function WebMock() {
  return (
    <div
      aria-hidden="true"
      className="relative h-full w-full overflow-hidden bg-gradient-to-br from-pharma-50 via-white to-pharma-100"
    >
      <div className="absolute -right-16 -top-20 h-52 w-52 rounded-full bg-pharma-200/60 blur-2xl" />
      <div className="absolute inset-0 bg-dots-pharma opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />

      <div className="absolute inset-x-4 top-5 bottom-0 overflow-hidden rounded-t-2xl border border-b-0 border-pharma-900/10 bg-white shadow-[0_28px_55px_-26px_rgba(3,43,33,0.5)] sm:inset-x-5">
        {/* Barre de navigateur */}
        <div className="flex h-8 items-center gap-2 border-b border-pharma-900/10 bg-white px-3">
          <span className="flex gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
            <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
            <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
          </span>
          <span className="mx-auto flex items-center gap-1 rounded-md bg-pharma-50 px-2.5 py-1 text-[8px] font-semibold text-pharma-800">
            <Lock className="h-2 w-2" strokeWidth={2.8} />
            mediskip.space
          </span>
          <span className="w-6" />
        </div>

        {/* Carte */}
        <div className="relative h-[calc(100%-2rem)] overflow-hidden bg-[#E4F0E9]">
          <AbstractMap className="absolute inset-0 h-full w-full" />
          <MapPins />

          <div className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-white py-1 pl-3 pr-1 shadow-[0_14px_30px_-14px_rgba(3,43,33,0.5)]">
            <Search className="h-3 w-3 text-slate-400" strokeWidth={2.6} />
            <span className="pr-2 text-[8px] font-medium text-slate-400">
              Rechercher un médicament…
            </span>
            <span className="grid h-5 w-5 place-items-center rounded-full bg-pharma-600 text-white">
              <Search className="h-2.5 w-2.5" strokeWidth={2.8} />
            </span>
          </div>

          <div className="absolute left-3 top-[42px] inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[8px] font-semibold text-pharma-900 shadow-sm">
            <MapPin className="h-2.5 w-2.5 text-pharma-600" strokeWidth={2.6} />
            Bafoussam
            <span className="ml-0.5 text-pharma-500">▾</span>
          </div>

          <div className="absolute bottom-3 left-3 w-[150px] rounded-xl border border-pharma-900/5 bg-white/95 p-2.5 shadow-lg">
            <div className="flex items-center gap-2">
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-lg bg-pharma-600 text-white">
                <Plus className="h-3.5 w-3.5" strokeWidth={3} />
              </span>
              <div className="min-w-0">
                <p className="truncate text-[8.5px] font-bold text-pharma-950">
                  Pharmacie partenaire
                </p>
                <p className="flex items-center gap-1 text-[7px] font-medium text-slate-500">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-pharma-500" />
                  Ouverte · Bafoussam
                </p>
              </div>
            </div>
          </div>

          <div className="absolute right-3 top-[46px] inline-flex items-center gap-1 rounded-full bg-pharma-950/90 px-2 py-1 text-[7px] font-semibold text-white shadow-md backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-pharma-300" />
            Paracétamol · 4 officines
          </div>
        </div>
      </div>

      <MockTag className="bottom-3 right-3" />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  3. pro.mediskip.space — espace officine                                    */
/* -------------------------------------------------------------------------- */

const proMenu = [
  { icon: LayoutDashboard, active: true },
  { icon: Package, active: false },
  { icon: MessageSquare, active: false },
  { icon: Users, active: false },
  { icon: Search, active: false },
];

export function ProMock() {
  return (
    <div
      aria-hidden="true"
      className="relative h-full w-full overflow-hidden bg-gradient-to-br from-pharma-50 via-white to-pharma-100"
    >
      <div className="absolute -left-16 -top-20 h-52 w-52 rounded-full bg-pharma-200/60 blur-2xl" />
      <div className="absolute inset-0 bg-dots-pharma opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />

      <div className="absolute inset-x-4 top-5 bottom-0 flex flex-col overflow-hidden rounded-t-2xl border border-b-0 border-pharma-900/10 bg-white shadow-[0_28px_55px_-26px_rgba(3,43,33,0.5)] sm:inset-x-5">
        {/* Barre de navigateur */}
        <div className="flex h-8 shrink-0 items-center gap-2 border-b border-pharma-900/10 bg-white px-3">
          <span className="flex gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
            <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
            <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
          </span>
          <span className="mx-auto flex items-center gap-1 rounded-md bg-pharma-50 px-2.5 py-1 text-[8px] font-semibold text-pharma-800">
            <Lock className="h-2 w-2" strokeWidth={2.8} />
            pro.mediskip.space
          </span>
          <span className="w-6" />
        </div>

        <div className="flex min-h-0 flex-1">
          {/* Barre latérale */}
          <div className="flex w-[62px] shrink-0 flex-col gap-1.5 bg-pharma-950 p-2 sm:w-[70px]">
            <div className="mb-1 flex items-center gap-1.5 px-1">
              <span className="grid h-5 w-5 shrink-0 place-items-center rounded-md bg-white text-pharma-700">
                <Plus className="h-3 w-3" strokeWidth={3.2} />
              </span>
              <span className="flex flex-col gap-0.5">
                <span className="h-1 w-7 rounded-full bg-white/80" />
                <span className="h-1 w-5 rounded-full bg-white/30" />
              </span>
            </div>
            {proMenu.map(({ icon: Icon, active }, index) => (
              <span
                key={index}
                className={`flex items-center gap-1.5 rounded-md px-1.5 py-1.5 ${
                  active
                    ? "bg-pharma-600 text-white shadow-sm"
                    : "text-pharma-200/70"
                }`}
              >
                <Icon className="h-2.5 w-2.5 shrink-0" strokeWidth={2.4} />
                <span
                  className={`h-1 rounded-full ${
                    active ? "w-8 bg-white/85" : "w-7 bg-white/25"
                  }`}
                />
              </span>
            ))}
          </div>

          {/* Contenu */}
          <div className="flex min-w-0 flex-1 flex-col bg-[#F4F9F7] p-2.5">
            <div className="flex items-center justify-between gap-2">
              <p className="truncate text-[9.5px] font-extrabold tracking-tight text-pharma-950">
                Tableau de bord
              </p>
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-pharma-200 bg-white px-1.5 py-0.5 text-[6.5px] font-bold text-pharma-700">
                <span className="h-1 w-1 rounded-full bg-pharma-500" />
                En ligne
              </span>
            </div>

            <div className="mt-2 grid grid-cols-2 gap-1.5">
              <div className="rounded-lg border border-pharma-900/5 bg-white p-2 shadow-sm">
                <p className="text-[6.5px] font-semibold uppercase tracking-[0.08em] text-slate-500">
                  Stock suivi
                </p>
                <p className="mt-0.5 text-[13px] font-extrabold leading-none tracking-tight text-pharma-950">
                  128
                </p>
                <p className="mt-1 text-[6.5px] text-slate-500">références</p>
              </div>
              <div className="rounded-lg border border-pharma-900/5 bg-white p-2 shadow-sm">
                <p className="text-[6.5px] font-semibold uppercase tracking-[0.08em] text-slate-500">
                  Demandes
                </p>
                <p className="mt-0.5 text-[13px] font-extrabold leading-none tracking-tight text-pharma-950">
                  03
                </p>
                <p className="mt-1 text-[6.5px] text-pharma-700">à traiter</p>
              </div>
            </div>

            <div className="mt-1.5 flex min-h-0 flex-1 flex-col overflow-hidden rounded-lg border border-pharma-900/5 bg-white p-2 shadow-sm">
              <div className="flex items-center justify-between">
                <p className="text-[7.5px] font-bold text-pharma-950">
                  Demandes clients
                </p>
                <span className="rounded-full bg-pharma-50 px-1.5 py-0.5 text-[6px] font-bold text-pharma-700">
                  FR · EN
                </span>
              </div>

              <div className="mt-1.5 flex flex-col gap-1">
                <p className="max-w-[82%] self-start rounded-lg rounded-bl-sm bg-pharma-50 px-2 py-1 text-[6.5px] leading-snug text-pharma-900">
                  Bonjour, avez-vous du paracétamol 500&nbsp;mg&nbsp;?
                </p>
                <p className="max-w-[82%] self-end rounded-lg rounded-br-sm bg-pharma-600 px-2 py-1 text-[6.5px] leading-snug text-white">
                  Oui, disponible. Vous pouvez venir le retirer.
                </p>
                <p className="max-w-[70%] self-start rounded-lg rounded-bl-sm bg-pharma-50 px-2 py-1 text-[6.5px] leading-snug text-pharma-900">
                  Merci beaucoup&nbsp;!
                </p>
              </div>

              <div className="mt-auto flex items-center gap-1 rounded-full border border-pharma-900/10 bg-[#F8FBF9] px-2 py-1">
                <span className="text-[6.5px] text-slate-400">
                  Écrire une réponse…
                </span>
                <span className="ml-auto grid h-3.5 w-3.5 place-items-center rounded-full bg-pharma-600 text-white">
                  <Plus className="h-2 w-2" strokeWidth={3.2} />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <MockTag className="bottom-3 right-3" />
    </div>
  );
}
