import Reveal from "./Reveal";

type Accent = "vert" | "terracotta";

const blocAccent: Record<Accent, string> = {
  vert: "bg-vert",
  terracotta: "bg-terracotta",
};

const scriptAccent: Record<Accent, string> = {
  vert: "text-terracotta",
  terracotta: "text-vert",
};

/**
 * SectionTitle — procédé signature « bloc-titre » de DESIGN.md.
 * Rectangle plein (vert/terracotta), texte crème en capitales, légère rotation.
 * Eyebrow manuscrit optionnel (Caveat), dans l'accent complémentaire.
 */
export default function SectionTitle({
  accent,
  eyebrow,
  title,
  className = "",
}: {
  accent: Accent;
  eyebrow?: string;
  title: string;
  className?: string;
}) {
  return (
    <Reveal className={`flex flex-col items-start gap-3 ${className}`}>
      {eyebrow ? (
        <span
          className={`font-script text-2xl leading-none md:text-3xl ${scriptAccent[accent]}`}
        >
          {eyebrow}
        </span>
      ) : null}
      <span
        className={`inline-block -rotate-1 rounded-[var(--radius-bloc)] ${blocAccent[accent]} px-4 py-2.5 font-display text-2xl uppercase text-creme md:text-3xl`}
      >
        {title}
      </span>
    </Reveal>
  );
}
