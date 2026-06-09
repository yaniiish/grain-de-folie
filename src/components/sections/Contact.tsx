import Image from "next/image";
import { Clock, MapPin, Phone } from "@phosphor-icons/react/dist/ssr";
import ContactForm from "@/components/ui/ContactForm";
import Reveal from "@/components/ui/Reveal";
import SectionTitle from "@/components/ui/SectionTitle";
import { contact, infos } from "@/lib/content";

export default function Contact() {
  return (
    <section
      id="contact"
      className="scroll-mt-20 bg-creme-ombre/60 py-20 md:py-28"
    >
      <div className="wrap">
        <div className="flex flex-col items-start gap-4 md:flex-row md:items-end md:justify-between">
          <SectionTitle
            accent="terracotta"
            eyebrow="On vous attend"
            title={contact.titre}
          />
          <Reveal delay={0.1}>
            <p className="max-w-sm font-serif text-lg italic text-encre/70">
              {contact.accroche}
            </p>
          </Reveal>
        </div>

        {/* Deux colonnes de même hauteur. Les éléments du bas (devanture / carte)
            s'étirent pour combler l'espace : pas de vide sous le formulaire. */}
        <div className="mt-12 grid gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Colonne 1 : coordonnées + devanture qui remplit le bas. */}
          <div className="flex flex-col gap-6">
            <Reveal>
              <ul className="grid gap-4 rounded-[var(--radius-card)] bg-vert p-6 text-creme">
                <li className="flex items-start gap-3">
                  <Clock size={22} weight="bold" className="mt-0.5 shrink-0" aria-hidden />
                  <div>
                    <p className="font-display text-lg uppercase">Horaires</p>
                    {infos.horairesDetail.map((h) => (
                      <p key={h.jours} className="text-sm text-creme/85">
                        {h.jours} : {h.heures}
                      </p>
                    ))}
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin size={22} weight="bold" className="mt-0.5 shrink-0" aria-hidden />
                  <div>
                    <p className="font-display text-lg uppercase">Adresse</p>
                    <p className="text-sm text-creme/85">{infos.adresseLigne1}</p>
                    <p className="text-sm text-creme/85">{infos.adresseLigne2}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone size={22} weight="bold" className="mt-0.5 shrink-0" aria-hidden />
                  <div>
                    <p className="font-display text-lg uppercase">Téléphone</p>
                    <a
                      href={`tel:${infos.telephoneLien}`}
                      className="text-sm text-creme/85 underline-offset-4 hover:underline focus-visible:outline-creme"
                    >
                      {infos.telephone}
                    </a>
                  </div>
                </li>
              </ul>
            </Reveal>

            <Reveal delay={0.08} className="flex flex-1 flex-col">
              <figure className="relative min-h-[15rem] flex-1 overflow-hidden rounded-[var(--radius-card)] shadow-[var(--shadow-card)]">
                <Image
                  src={contact.devanture.src}
                  alt={contact.devanture.alt}
                  fill
                  sizes="(min-width: 1024px) 560px, 92vw"
                  className="object-cover"
                />
              </figure>
            </Reveal>
          </div>

          {/* Colonne 2 : formulaire (fictif) + carte qui remplit le bas. */}
          <div className="flex flex-col gap-6">
            <Reveal className="block">
              <ContactForm />
            </Reveal>

            <Reveal delay={0.08} className="flex flex-1 flex-col">
              <div className="min-h-[15rem] flex-1 overflow-hidden rounded-[var(--radius-card)] shadow-[var(--shadow-card)]">
                <iframe
                  src={contact.mapsEmbed}
                  title="Carte Google Maps : Grain de folie, 12 rue de Bras, 14000 Caen"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full min-h-[15rem] w-full border-0"
                  allowFullScreen
                />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
