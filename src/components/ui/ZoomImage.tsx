"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { MagnifyingGlassPlus, X } from "@phosphor-icons/react";

/**
 * ZoomImage — rend une vignette cliquable qui ouvre l'image en grand (lightbox).
 * Fermeture par clic sur le fond, bouton croix ou touche Échap. Verrouille le scroll.
 */
export default function ZoomImage({
  src,
  alt,
  children,
  ariaLabel,
}: {
  src: string;
  alt: string;
  children: ReactNode;
  ariaLabel?: string;
}) {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={ariaLabel ?? `Agrandir : ${alt}`}
        className="group/zoom relative block w-full cursor-zoom-in overflow-hidden rounded-[var(--radius-card)] focus-visible:outline-vert"
      >
        {children}
        <span className="pointer-events-none absolute right-2 top-2 grid size-9 place-items-center rounded-full bg-encre/55 text-creme opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover/zoom:opacity-100">
          <MagnifyingGlassPlus size={18} weight="bold" aria-hidden />
        </span>
      </button>

      {open &&
        createPortal(
          <div
            className="fixed inset-0 z-[80] flex items-center justify-center bg-encre/85 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={alt}
            onClick={() => setOpen(false)}
          >
          <button
            ref={closeRef}
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Fermer l'aperçu"
            className="absolute right-4 top-4 grid size-11 place-items-center rounded-full bg-creme text-vert shadow-[var(--shadow-card)] focus-visible:outline-vert"
          >
            <X size={24} weight="bold" aria-hidden />
          </button>
          <div
            className="relative h-[88vh] w-[92vw]"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={src}
              alt={alt}
              fill
              sizes="92vw"
              className="object-contain"
            />
          </div>
          </div>,
          document.body,
        )}
    </>
  );
}
