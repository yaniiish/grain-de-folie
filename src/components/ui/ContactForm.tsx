"use client";

import { useState } from "react";
import { CheckCircle, PaperPlaneTilt } from "@phosphor-icons/react";

const champStyle =
  "w-full rounded-[var(--radius-input)] border border-encre/20 bg-creme/40 px-4 py-2.5 text-sm text-encre " +
  "placeholder:text-encre/45 focus:border-vert focus:outline-none focus:ring-2 focus:ring-vert/30";

/**
 * Formulaire de contact fictif (maquette) : aucun envoi réel.
 * Au submit, on affiche une confirmation visuelle.
 */
export default function ContactForm() {
  const [envoye, setEnvoye] = useState(false);
  const [nom, setNom] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setEnvoye(true);
  };

  if (envoye) {
    return (
      <div
        className="flex h-full min-h-[20rem] flex-col items-center justify-center gap-3 rounded-[var(--radius-card)] bg-blanc p-8 text-center shadow-[var(--shadow-card)]"
        role="status"
        aria-live="polite"
      >
        <CheckCircle size={52} weight="fill" className="text-vert" aria-hidden />
        <p className="font-display text-2xl uppercase text-vert">
          Merci {nom.trim() ? nom.trim().split(" ")[0] : ""} !
        </p>
        <p className="max-w-xs text-sm text-encre/70">
          Votre message a bien été pris en compte. Nous vous répondrons au plus
          vite.
        </p>
        <button
          type="button"
          onClick={() => {
            setEnvoye(false);
            setNom("");
          }}
          className="mt-2 text-sm font-medium text-terracotta underline-offset-4 hover:underline focus-visible:outline-vert"
        >
          Envoyer un autre message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[var(--radius-card)] bg-blanc p-6 shadow-[var(--shadow-card)] md:p-7"
      noValidate
    >
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="nom" className="text-sm font-medium text-encre">
            Nom
          </label>
          <input
            id="nom"
            name="nom"
            type="text"
            required
            autoComplete="name"
            value={nom}
            onChange={(e) => setNom(e.target.value)}
            placeholder="Votre nom"
            className={champStyle}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="email" className="text-sm font-medium text-encre">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="vous@exemple.fr"
            className={champStyle}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="message" className="text-sm font-medium text-encre">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={4}
            placeholder="Une question, une envie, une réservation de plateau ?"
            className={`${champStyle} resize-y`}
          />
        </div>

        <button
          type="submit"
          className="mt-1 inline-flex items-center justify-center gap-2 rounded-[var(--radius-btn)] bg-terracotta px-6 py-3 text-sm font-semibold text-creme transition-all duration-200 hover:bg-terracotta-fonce active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vert"
        >
          <PaperPlaneTilt size={18} weight="fill" aria-hidden />
          Envoyer
        </button>

        <p className="text-xs text-encre/50">
          Formulaire de démonstration : aucun message n&apos;est réellement
          envoyé.
        </p>
      </div>
    </form>
  );
}
