import Image from "next/image";
import { UserCircle } from "@phosphor-icons/react/dist/ssr";
import Reveal from "@/components/ui/Reveal";
import SectionTitle from "@/components/ui/SectionTitle";
import { quiSommesNous as qsn } from "@/lib/content";

export default function QuiSommesNous() {
  return (
    <section id="qui-sommes-nous" className="scroll-mt-20 bg-creme py-20 md:py-28">
      <div className="wrap grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Texte */}
        <div>
          <SectionTitle
            accent="vert"
            eyebrow="L'esprit maison"
            title={qsn.titre}
          />
          <Reveal delay={0.08}>
            <p className="mt-6 font-serif text-2xl italic leading-snug text-terracotta">
              {qsn.accroche}
            </p>
          </Reveal>
          {qsn.paragraphes.map((p, i) => (
            <Reveal key={i} delay={0.12 + i * 0.05}>
              <p className="mt-4 text-base leading-relaxed text-encre/80">{p}</p>
            </Reveal>
          ))}
        </div>

        {/* Visuel presse + équipe */}
        <div className="flex flex-col gap-6">
          <Reveal>
            <figure className="overflow-hidden rounded-[var(--radius-card)] bg-blanc p-3 shadow-[var(--shadow-card)]">
              <Image
                src={qsn.gerant.image.src}
                alt={qsn.gerant.image.alt}
                width={qsn.gerant.image.width}
                height={qsn.gerant.image.height}
                sizes="(min-width: 1024px) 520px, 92vw"
                className="h-auto w-full rounded-[var(--radius-bloc)]"
              />
              <figcaption className="mt-3 px-1">
                <span className="font-display text-lg uppercase text-vert">
                  {qsn.gerant.nom}
                </span>
                <span className="mt-0.5 block text-sm text-encre/60">
                  {qsn.gerant.role}
                </span>
              </figcaption>
            </figure>
          </Reveal>

          {/* Emplacements équipe à venir. */}
          <Reveal delay={0.1}>
            <div className="grid grid-cols-2 gap-4">
              {Array.from({ length: qsn.equipeAVenir }).map((_, i) => (
                <div
                  key={i}
                  className="flex flex-col items-center gap-2 rounded-[var(--radius-card)] border-2 border-dashed border-encre/15 bg-creme-ombre/40 px-4 py-6 text-center"
                >
                  <UserCircle
                    size={36}
                    weight="duotone"
                    className="text-vert/50"
                    aria-hidden
                  />
                  <span className="text-sm font-medium text-encre/55">
                    Un nouveau visage
                  </span>
                  <span className="text-xs text-encre/45">à venir</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
