import Image from "next/image";
import Carousel from "@/components/ui/Carousel";
import Reveal from "@/components/ui/Reveal";
import SectionTitle from "@/components/ui/SectionTitle";
import ZoomImage from "@/components/ui/ZoomImage";
import { cartes, cartesNote, type Carte } from "@/lib/content";

function MenuImage({ image }: { image: Carte["images"][number] }) {
  // Boîte à ratio fixe + object-contain : toutes les cartes ont la même hauteur,
  // et le menu reste affiché en entier (jamais rogné).
  return (
    <ZoomImage src={image.src} alt={image.alt}>
      <div className="relative aspect-[7/10] w-full bg-blanc">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(min-width: 640px) 320px, 88vw"
          className="object-contain"
        />
      </div>
    </ZoomImage>
  );
}

function CarteItem({ carte }: { carte: Carte }) {
  const multiple = carte.images.length > 1;
  return (
    <div className="w-full">
      <div className="rounded-[var(--radius-card)] bg-blanc p-3 shadow-[var(--shadow-card)] transition-shadow duration-300 hover:shadow-[var(--shadow-card-hover)]">
        <h3 className="mb-3 font-display text-xl uppercase text-vert">
          {carte.titre}
        </h3>

        {multiple ? (
          <Carousel
            dotsOverlay
            ariaLabel={`Carte ${carte.titre}, ${carte.images.length} pages`}
            slides={carte.images.map((img) => (
              <MenuImage key={img.src} image={img} />
            ))}
          />
        ) : (
          <MenuImage image={carte.images[0]} />
        )}
      </div>
    </div>
  );
}

export default function Cartes() {
  return (
    <section id="cartes" className="scroll-mt-20 bg-creme py-20 md:py-28">
      <div className="wrap">
        <div className="flex flex-col items-start gap-4 md:flex-row md:items-end md:justify-between">
          <SectionTitle accent="vert" eyebrow="À la carte" title="Nos cartes" />
          <Reveal delay={0.1}>
            <p className="max-w-sm font-serif text-lg italic text-encre/70">
              Nos menus officiels, présentés tels quels.{" "}
              <strong className="font-semibold not-italic text-terracotta">
                {cartesNote}
              </strong>{" "}
              Cliquez sur une carte pour l&apos;agrandir.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-6 lg:justify-start">
          {cartes.map((carte, i) => (
            <Reveal
              key={carte.id}
              delay={(i % 3) * 0.07}
              className="w-full max-w-[360px] sm:w-80"
            >
              <CarteItem carte={carte} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
