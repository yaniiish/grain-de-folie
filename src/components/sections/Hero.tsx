import Image from "next/image";
import { Clock, MapPin, Phone } from "@phosphor-icons/react/dist/ssr";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import ReviewRotator from "@/components/ui/ReviewRotator";
import {
  heroColonnes,
  heroMentionCommune,
  heroTags,
  infos,
  site,
} from "@/lib/content";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[100dvh] items-start overflow-hidden bg-creme"
    >
      {/* Visuel éditorial en fond, plein cadre. Desktop et mobile distincts. */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-bg.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="hidden object-cover object-right md:block"
        />
        <Image
          src="/images/hero-bg-mobile.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-bottom md:hidden"
        />
        {/* Voile crème : garantit la lisibilité du texte (gauche desktop / haut mobile). */}
        <div className="absolute inset-0 bg-gradient-to-t from-creme via-creme/85 to-creme/10 md:bg-gradient-to-r md:from-creme md:via-creme/85 md:to-transparent" />
      </div>

      <div className="wrap relative z-10 pt-6 pb-16 md:pt-10 md:pb-20">
        <div className="mx-auto max-w-xl text-center md:mx-0 md:text-left">
          <Reveal>
            <p className="font-script text-3xl text-terracotta md:text-4xl">
              {site.baseline}
            </p>
          </Reveal>

          <Reveal delay={0.05}>
            <h1 className="mt-2 font-display text-5xl uppercase leading-[0.95] sm:text-6xl lg:text-7xl">
              <span className="text-vert">Grain de </span>
              <span className="text-terracotta">folie</span>
              <span className="block font-serif text-2xl font-medium italic leading-[1.1] text-encre/70 sm:text-3xl">
                by jef
              </span>
            </h1>
          </Reveal>

          <Reveal delay={0.1}>
            <ul className="mt-5 space-y-1.5 text-base text-encre/85">
              {heroTags.map((tag) => (
                <li
                  key={tag.texte}
                  className="flex items-center justify-center gap-2 md:justify-start"
                >
                  <span aria-hidden className="text-lg">
                    {tag.emoji}
                  </span>
                  <span>
                    {tag.texte}
                    {"emojiFin" in tag && tag.emojiFin ? (
                      <span aria-hidden> {tag.emojiFin}</span>
                    ) : null}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Sucré / Salé côte à côte + mention commune. */}
          <Reveal delay={0.15}>
            <div className="mx-auto mt-6 max-w-md md:mx-0">
              <div className="grid grid-cols-2">
                {heroColonnes.map((col, i) => (
                  <div
                    key={col.titre}
                    className={
                      i === 1 ? "border-l border-encre/15 pl-5" : "pr-5"
                    }
                  >
                    <p
                      className={`font-display text-xl uppercase leading-none ${
                        i === 0 ? "text-terracotta" : "text-vert"
                      }`}
                    >
                      {col.titre}
                    </p>
                    <p className="mt-1.5 font-serif text-sm italic text-encre/75">
                      {col.texte}
                    </p>
                  </div>
                ))}
              </div>
              <p className="mt-4 inline-block rounded-[var(--radius-bloc)] bg-vert px-3 py-1.5 text-sm font-semibold text-creme">
                {heroMentionCommune}
              </p>
            </div>
          </Reveal>

          {/* Infos pratiques. */}
          <Reveal delay={0.2}>
            <ul className="mt-6 flex flex-col gap-2 text-sm text-encre/85 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-5">
              <li className="flex items-center justify-center gap-2 sm:justify-start">
                <Clock size={18} weight="bold" className="text-vert" aria-hidden />
                {infos.horaires}
              </li>
              <li className="flex items-center justify-center gap-2 sm:justify-start">
                <MapPin size={18} weight="bold" className="text-vert" aria-hidden />
                {infos.adresse}
              </li>
              <li className="flex items-center justify-center gap-2 sm:justify-start">
                <Phone size={18} weight="bold" className="text-vert" aria-hidden />
                <a
                  href={`tel:${infos.telephoneLien}`}
                  className="hover:text-vert focus-visible:outline-vert"
                >
                  {infos.telephone}
                </a>
              </li>
            </ul>
          </Reveal>

          <Reveal delay={0.25}>
            <div className="mt-7 flex justify-center md:justify-start">
              <Button href="#cartes" variant="primaire">
                Voir les cartes
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="mt-7 flex flex-wrap items-end justify-center gap-4 md:justify-start">
              {/* Devanture façon polaroid, en clin d'œil au lieu. */}
              <figure className="w-44 shrink-0 -rotate-3 rounded-[var(--radius-card)] border-4 border-blanc bg-blanc shadow-[var(--shadow-card)] sm:w-52">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[3px]">
                  <Image
                    src="/images/devanture.webp"
                    alt="Devanture du coffee shop Grain de folie, rue de Bras à Caen."
                    fill
                    sizes="160px"
                    className="object-cover"
                  />
                </div>
                <figcaption className="px-2 pb-1 pt-1.5 text-center font-script text-base leading-none text-vert">
                  Notre boutique
                </figcaption>
              </figure>
              <div className="min-w-[15rem] flex-1">
                <ReviewRotator />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
