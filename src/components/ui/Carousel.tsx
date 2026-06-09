"use client";

import { useId, useRef, useState, type ReactNode } from "react";
import { CaretLeft, CaretRight } from "@phosphor-icons/react";

/**
 * Carousel — composant générique réutilisable.
 * Une diapo visible à la fois ; flèches + indicateurs + swipe tactile + clavier.
 * `dotsOverlay` superpose les indicateurs sur l'image (hauteur de carte constante).
 */
export default function Carousel({
  slides,
  ariaLabel,
  className = "",
  rounded = true,
  dotsOverlay = false,
}: {
  slides: ReactNode[];
  ariaLabel: string;
  className?: string;
  rounded?: boolean;
  dotsOverlay?: boolean;
}) {
  const [index, setIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const baseId = useId();
  const count = slides.length;
  const single = count <= 1;

  const go = (next: number) => setIndex(((next % count) + count) % count);

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(delta) > 40) go(index + (delta < 0 ? 1 : -1));
    touchStartX.current = null;
  };
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      go(index + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(index - 1);
    }
  };

  const Dot = ({ i, light }: { i: number; light?: boolean }) => (
    <button
      type="button"
      onClick={() => go(i)}
      aria-label={`Aller à l'image ${i + 1}`}
      aria-current={i === index ? "true" : undefined}
      className={`h-2.5 rounded-full transition-all duration-300 focus-visible:outline-vert ${
        i === index
          ? "w-7 bg-terracotta"
          : light
            ? "w-2.5 bg-creme/55 hover:bg-creme/80"
            : "w-2.5 bg-encre/25 hover:bg-encre/45"
      }`}
    />
  );

  return (
    <div className={className}>
      <div
        className="group relative"
        role="group"
        aria-roledescription="carrousel"
        aria-label={ariaLabel}
        tabIndex={0}
        onKeyDown={onKeyDown}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <div
          className={`relative w-full ${rounded ? "overflow-hidden rounded-[var(--radius-card)]" : ""}`}
        >
          <div
            className="flex transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{ transform: `translateX(-${index * 100}%)` }}
          >
            {slides.map((slide, i) => (
              <div
                key={`${baseId}-${i}`}
                className="w-full shrink-0 grow-0 basis-full"
                role="group"
                aria-roledescription="diapositive"
                aria-label={`${i + 1} sur ${count}`}
                aria-hidden={i !== index}
              >
                {slide}
              </div>
            ))}
          </div>
        </div>

        {!single && (
          <>
            <button
              type="button"
              onClick={() => go(index - 1)}
              aria-label="Image précédente"
              className="absolute left-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-creme/90 text-vert shadow-[var(--shadow-card)] backdrop-blur-sm transition-colors hover:bg-creme focus-visible:outline-vert"
            >
              <CaretLeft size={20} weight="bold" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => go(index + 1)}
              aria-label="Image suivante"
              className="absolute right-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-creme/90 text-vert shadow-[var(--shadow-card)] backdrop-blur-sm transition-colors hover:bg-creme focus-visible:outline-vert"
            >
              <CaretRight size={20} weight="bold" aria-hidden />
            </button>
          </>
        )}

        {!single && dotsOverlay && (
          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-encre/45 px-2.5 py-1.5 backdrop-blur-sm">
            {slides.map((_, i) => (
              <Dot key={`odot-${baseId}-${i}`} i={i} light />
            ))}
          </div>
        )}
      </div>

      {!single && !dotsOverlay && (
        <div className="mt-4 flex items-center justify-center gap-2.5">
          {slides.map((_, i) => (
            <Dot key={`dot-${baseId}-${i}`} i={i} />
          ))}
        </div>
      )}
    </div>
  );
}
