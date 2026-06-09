"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Star } from "@phosphor-icons/react";
import { avis, googleNote } from "@/lib/content";

const ROTATION_MS = 3500;

function Etoiles({ note, size = 14 }: { note: number; size?: number }) {
  return (
    <span className="inline-flex gap-0.5" aria-hidden>
      {Array.from({ length: googleNote.surCinq }).map((_, i) => (
        <Star
          key={i}
          size={size}
          weight={i < note ? "fill" : "regular"}
          className="text-terracotta"
        />
      ))}
    </span>
  );
}

/**
 * ReviewRotator — note Google + avis 5★ qui défilent (crossfade) toutes les 3,5s.
 * Pause au survol et au focus ; respecte prefers-reduced-motion (transition instantanée).
 */
export default function ReviewRotator() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (paused) return;
    const id = setInterval(
      () => setIndex((i) => (i + 1) % avis.length),
      ROTATION_MS,
    );
    return () => clearInterval(id);
  }, [paused]);

  const courant = avis[index];

  return (
    <figure
      className="max-w-md rounded-[var(--radius-card)] bg-creme/70 p-4 shadow-[var(--shadow-card)] ring-1 ring-encre/5 backdrop-blur-sm"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <figcaption className="mb-2 flex items-center gap-2 text-sm">
        <Etoiles note={googleNote.surCinq} size={15} />
        <span className="font-semibold text-encre">{googleNote.note}</span>
        <span className="text-encre/60">/ 5</span>
        <span className="text-encre/60">· {googleNote.libelle}</span>
      </figcaption>

      <div className="relative min-h-[5.5rem] sm:min-h-[4.5rem]" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.blockquote
            key={courant.id}
            initial={reduce ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="text-sm leading-relaxed text-encre/80"
          >
            <span className="line-clamp-3 italic">
              <span className="font-serif">“{courant.texte}”</span>
            </span>
            <span className="mt-1.5 block text-xs not-italic text-encre/55">
              {courant.auteur}
            </span>
          </motion.blockquote>
        </AnimatePresence>
      </div>
    </figure>
  );
}
