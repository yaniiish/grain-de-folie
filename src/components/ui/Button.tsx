import type { ComponentProps } from "react";

type Variant = "primaire" | "secondaire";

const base =
  "inline-flex items-center justify-center gap-2 rounded-[var(--radius-btn)] " +
  "px-6 py-3 text-sm font-semibold tracking-wide transition-all duration-200 " +
  "active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2";

const variants: Record<Variant, string> = {
  // Primaire : plein terracotta, texte crème.
  primaire:
    "bg-terracotta text-creme hover:bg-terracotta-fonce focus-visible:outline-vert shadow-[var(--shadow-card)]",
  // Secondaire : contour vert, se remplit au survol.
  secondaire:
    "border-2 border-vert text-vert hover:bg-vert hover:text-creme focus-visible:outline-vert",
};

/** Bouton/lien d'action. Rendu en <a> pour les ancres de la one-page. */
export default function Button({
  variant = "primaire",
  className = "",
  children,
  ...props
}: { variant?: Variant } & ComponentProps<"a">) {
  return (
    <a className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </a>
  );
}
