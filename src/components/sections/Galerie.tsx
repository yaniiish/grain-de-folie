import GalerieGrid from "@/components/ui/GalerieGrid";
import Reveal from "@/components/ui/Reveal";
import SectionTitle from "@/components/ui/SectionTitle";
import { galerie } from "@/lib/content";

export default function Galerie() {
  return (
    <section
      id="galerie"
      className="scroll-mt-20 bg-creme-ombre/60 py-20 md:py-28"
    >
      <div className="wrap">
        <div className="flex flex-col items-start gap-4 md:flex-row md:items-end md:justify-between">
          <SectionTitle
            accent="terracotta"
            eyebrow="Ça donne faim"
            title="La galerie"
          />
          <Reveal delay={0.1}>
            <p className="max-w-sm font-serif text-lg italic text-encre/70">
              Du salé au sucré, en passant par nos boissons : un aperçu de la
              maison.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mt-12 block">
          <GalerieGrid categories={galerie} />
        </Reveal>
      </div>
    </section>
  );
}
