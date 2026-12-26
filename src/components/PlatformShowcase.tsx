"use client";

import { useId, useState, type ReactNode } from "react";
import SafeImage from "@/components/SafeImage";
import type { Platform, PlatformImage } from "@/lib/site";

type PlatformShowcaseProps = {
  /** Identifiant de la plateforme (adapte le cadre : mobile = téléphone). */
  variant: Platform["id"];
  /** Captures officielles présentes dans /public/images/mediskip/. */
  images: PlatformImage[];
  /** Maquette vectorielle affichée pendant le chargement d’une capture. */
  fallback: ReactNode;
};

/**
 * Vitrine des captures officielles d’une plateforme MediSkip.
 *
 * - Mobile : la capture portrait est présentée dans un cadre de téléphone.
 * - Web / Pro : les captures paysage sont présentées dans un cadre discret ;
 *   lorsque la plateforme possède plusieurs écrans (espace officine), un
 *   sélecteur accessible permet de passer de l’un à l’autre.
 */
export default function PlatformShowcase({
  variant,
  images,
  fallback,
}: PlatformShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const idPrefix = useId();

  const current = images[Math.min(activeIndex, images.length - 1)];
  if (!current) return <>{fallback}</>;

  const isPhone = variant === "mobile" && current.height > current.width * 1.2;

  return (
    <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-pharma-100 via-pharma-50 to-white">
      {/* Décor discret, dans la palette du produit */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-16 h-44 w-44 rounded-full bg-pharma-200/60 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 -left-12 h-40 w-40 rounded-full bg-pharma-200/50 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-dots-pharma opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent_75%)]"
      />

      {isPhone ? (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 aspect-square h-[120%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-pharma-200/90"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 aspect-square h-[165%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-pharma-200/60"
          />
          <div
            className="absolute left-1/2 top-1/2 h-[90%] -translate-x-1/2 -translate-y-1/2"
            style={{ aspectRatio: `${current.width} / ${current.height}` }}
          >
            <div className="relative h-full w-full overflow-hidden rounded-[1.35rem] border-[5px] border-pharma-950 bg-white shadow-[0_26px_48px_-22px_rgba(3,43,33,0.8)] ring-1 ring-pharma-950/10">
              <SafeImage
                src={current.src}
                alt={current.alt}
                sizes="(min-width: 1024px) 150px, 120px"
                imgClassName="object-cover object-top"
                fallback={fallback}
              />
            </div>
          </div>
        </>
      ) : (
        <div className="relative flex h-full w-full flex-col items-center justify-center gap-2.5 px-4 py-3 sm:px-5 sm:py-4">
          {images.length > 1 ? (
            <div
              role="group"
              aria-label="Choisir l’écran affiché"
              className="flex items-center gap-0.5 rounded-full border border-pharma-900/10 bg-white/90 p-0.5 shadow-[0_8px_20px_-14px_rgba(3,43,33,0.5)] backdrop-blur-sm"
            >
              {images.map((image, index) => {
                const isActive = index === Math.min(activeIndex, images.length - 1);
                return (
                  <button
                    key={image.src}
                    type="button"
                    aria-pressed={isActive}
                    aria-controls={`${idPrefix}-panel`}
                    onClick={() => setActiveIndex(index)}
                    className={`rounded-full px-2.5 py-1 text-[0.66rem] font-bold leading-none tracking-[0.01em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pharma-600 ${
                      isActive
                        ? "bg-pharma-600 text-white shadow-sm"
                        : "text-pharma-800 hover:bg-pharma-50"
                    }`}
                  >
                    {image.label ?? `Écran ${index + 1}`}
                  </button>
                );
              })}
            </div>
          ) : null}

          <div
            id={`${idPrefix}-panel`}
            className="relative w-full overflow-hidden rounded-[0.9rem] border border-pharma-900/10 bg-white shadow-[0_24px_45px_-26px_rgba(3,43,33,0.6)]"
            style={{ aspectRatio: `${current.width} / ${current.height}` }}
          >
            <SafeImage
              src={current.src}
              alt={current.alt}
              sizes="(min-width: 1024px) 400px, 100vw"
              imgClassName="object-cover object-left-top"
              fallback={fallback}
            />
          </div>
        </div>
      )}
    </div>
  );
}
