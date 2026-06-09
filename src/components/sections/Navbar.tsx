"use client";

import { useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "motion/react";
import { List, X } from "@phosphor-icons/react";
import { navLinks, site } from "@/lib/content";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();

  // useScroll (API Motion) plutôt qu'un listener window : ombre au défilement.
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 12));

  return (
    <>
      <header
        className={`sticky top-0 z-50 bg-creme/95 backdrop-blur-md transition-shadow duration-300 ${
          scrolled ? "shadow-[var(--shadow-nav)]" : ""
        }`}
      >
      <nav
        aria-label="Navigation principale"
        className="wrap flex h-16 items-center justify-between md:h-[72px]"
      >
        <a
          href="#hero"
          className="flex items-center gap-2 rounded focus-visible:outline-vert"
          aria-label={`${site.nom}, retour en haut`}
        >
          <Image
            src="/images/logo.png"
            alt=""
            width={48}
            height={48}
            className="size-11 rounded-full md:size-12"
            priority
          />
          <span className="sr-only">{site.nom}</span>
        </a>

        {/* Liens desktop */}
        <ul className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="relative text-sm font-medium text-encre/80 transition-colors hover:text-vert focus-visible:outline-vert"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              className="rounded-[var(--radius-btn)] bg-vert px-4 py-2 text-sm font-semibold text-creme transition-colors hover:bg-vert-fonce focus-visible:outline-vert"
            >
              Nous contacter
            </a>
          </li>
        </ul>

        {/* Burger mobile */}
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Ouvrir le menu"
          aria-expanded={open}
          className="grid size-11 place-items-center rounded-[var(--radius-btn)] text-vert hover:bg-creme-ombre focus-visible:outline-vert md:hidden"
        >
          <List size={26} weight="bold" aria-hidden />
        </button>
        </nav>
      </header>

      {/* Menu mobile plein écran. Hors du <header> : le backdrop-blur du header
          crée un bloc englobant qui piégerait ce position:fixed dans sa barre. */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-mobile"
            className="fixed inset-0 z-[60] flex flex-col bg-creme md:hidden"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            <div className="wrap flex h-16 items-center justify-between">
              <Image
                src="/images/logo.png"
                alt=""
                width={44}
                height={44}
                className="size-11 rounded-full"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Fermer le menu"
                className="grid size-11 place-items-center rounded-[var(--radius-btn)] text-vert hover:bg-creme-ombre focus-visible:outline-vert"
              >
                <X size={26} weight="bold" aria-hidden />
              </button>
            </div>

            <ul className="wrap flex flex-1 flex-col justify-center gap-2 pb-24">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block py-3 font-display text-3xl uppercase text-vert focus-visible:outline-vert"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="mt-6">
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="inline-flex rounded-[var(--radius-btn)] bg-terracotta px-6 py-3 font-semibold text-creme focus-visible:outline-vert"
                >
                  Nous contacter
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
