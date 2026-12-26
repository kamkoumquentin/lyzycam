"use client";

import Image, { type ImageProps } from "next/image";
import { useCallback, useState, type ReactNode } from "react";

type LoadStatus = "loading" | "loaded" | "error";

type SafeImageProps = Omit<
  ImageProps,
  "src" | "alt" | "fill" | "onError" | "onLoad" | "className"
> & {
  src: string;
  alt: string;
  sizes: string;
  /** Visuel de repli élégant, affiché tant que l’image n’est pas chargée ou si le fichier est absent. */
  fallback: ReactNode;
  className?: string;
  imgClassName?: string;
};

/**
 * Image Next.js tolérante aux fichiers manquants.
 *
 * - Tant que l’image se charge (ou si le fichier n’a pas encore été déposé
 *   dans /public/images), un placeholder stylisé est affiché.
 * - Dès que le fichier est ajouté au bon emplacement, il remplace
 *   automatiquement le placeholder, sans modification de code.
 */
export default function SafeImage({
  src,
  alt,
  sizes,
  fallback,
  className = "",
  imgClassName = "object-cover",
  ...rest
}: SafeImageProps) {
  const [status, setStatus] = useState<LoadStatus>("loading");

  /**
   * Si l’image est déjà en cache au moment du montage, l’événement `load`
   * peut ne jamais être rejoué : on vérifie donc `complete` via la ref.
   */
  const imageRef = useCallback((node: HTMLImageElement | null) => {
    if (node && node.complete) {
      setStatus(node.naturalWidth > 0 ? "loaded" : "error");
    }
  }, []);

  return (
    <span className={`absolute inset-0 block overflow-hidden ${className}`}>
      {status !== "loaded" ? (
        <span
          className="absolute inset-0 block h-full w-full"
          {...(status === "error"
            ? { role: "img", "aria-label": alt }
            : { "aria-hidden": true })}
        >
          {fallback}
        </span>
      ) : null}

      {status !== "error" ? (
        <Image
          ref={imageRef}
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          className={`${imgClassName} transition-opacity duration-700 ease-out ${
            status === "loaded" ? "opacity-100" : "opacity-0"
          }`}
          onLoad={() => setStatus("loaded")}
          onError={() => setStatus("error")}
          {...rest}
        />
      ) : null}
    </span>
  );
}
