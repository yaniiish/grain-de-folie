"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Camera } from "@phosphor-icons/react";
import ZoomImage from "./ZoomImage";
import type { GalerieCategorie } from "@/lib/content";

const accentBg = { vert: "bg-vert", terracotta: "bg-terracotta" } as const;
const accentText = { vert: "text-vert", terracotta: "text-terracotta" } as const;
const accentChip = {
  vert: "bg-vert text-creme",
  terracotta: "bg-terracotta text-creme",
} as const;

/**
 * GalerieGrid — galerie par catégorie : on choisit une catégorie (chips),
 * et toutes ses photos s'affichent en grille. Chaque photo s'ouvre en grand.
 */
export default function GalerieGrid({
  categories,
}: {
  categories: GalerieCategorie[];
}) {
  const [activeId, setActiveId] = useState(categories[0].id);
  const reduce = useReducedMotion();
  const active = categories.find((c) => c.id === activeId) ?? categories[0];
  const vide = active.aVenir || active.photos.length === 0;

  return (
    <div className="flex flex-col gap-6">
      {/* Catégorie active en bloc-titre + chips de navigation. */}
      <div className="flex flex-wrap items-center gap-3">
        <span
          className={`inline-block -rotate-1 rounded-[var(--radius-bloc)] px-4 py-2 font-display text-2xl uppercase text-creme md:text-3xl ${accentBg[active.accent]}`}
        >
          {active.label}
        </span>
        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label="Catégories de la galerie"
        >
          {categories.map((cat) => {
            const isActive = cat.id === active.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(cat.id)}
                className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors focus-visible:outline-vert ${
                  isActive
                    ? accentChip[cat.accent]
                    : "bg-blanc text-encre/70 ring-1 ring-encre/10 hover:text-vert"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Grille de toutes les photos de la catégorie active. */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active.id}
          initial={reduce ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        >
          {vide ? (
            <div className="flex flex-col items-center justify-center gap-3 rounded-[var(--radius-card)] bg-creme px-6 py-16 text-center shadow-[var(--shadow-card)]">
              <Camera
                size={40}
                weight="duotone"
                className={accentText[active.accent]}
                aria-hidden
              />
              <p className="font-display text-2xl uppercase text-vert">
                Photos à venir
              </p>
              <p className="max-w-xs text-sm text-encre/60">
                Les clichés de notre {active.label.toLowerCase()} arrivent très
                bientôt.
              </p>
            </div>
          ) : (
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
              {active.photos.map((p) => (
                <li key={p.src}>
                  <ZoomImage src={p.src} alt={p.alt}>
                    <div className="relative aspect-square w-full bg-creme-ombre">
                      <Image
                        src={p.src}
                        alt={p.alt}
                        fill
                        sizes="(min-width: 640px) 300px, 45vw"
                        className="object-cover transition-transform duration-500 group-hover/zoom:scale-[1.03]"
                      />
                    </div>
                  </ZoomImage>
                </li>
              ))}
            </ul>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
