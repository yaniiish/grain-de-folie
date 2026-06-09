import Image from "next/image";
import { footer, infos, navLinks } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="bg-vert text-creme">
      <div className="wrap grid gap-10 py-14 md:grid-cols-3">
        <div className="max-w-xs">
          <div className="flex items-center gap-3">
            <Image
              src="/images/logo.png"
              alt=""
              width={48}
              height={48}
              className="size-12 rounded-full bg-creme"
            />
            <span className="font-display text-xl uppercase">
              Grain de folie <span className="font-serif italic normal-case">by jef</span>
            </span>
          </div>
          <p className="mt-4 text-sm text-creme/75">{footer.tagline}</p>
        </div>

        <nav aria-label="Navigation du pied de page">
          <p className="font-display text-sm uppercase tracking-wide text-creme/60">
            Le site
          </p>
          <ul className="mt-3 space-y-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm text-creme/85 underline-offset-4 hover:underline focus-visible:outline-creme"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="font-display text-sm uppercase tracking-wide text-creme/60">
            Nous trouver
          </p>
          <address className="mt-3 space-y-1 text-sm not-italic text-creme/85">
            <p>{infos.adresseLigne1}</p>
            <p>{infos.adresseLigne2}</p>
            <p>
              <a
                href={`tel:${infos.telephoneLien}`}
                className="underline-offset-4 hover:underline focus-visible:outline-creme"
              >
                {infos.telephone}
              </a>
            </p>
            <p className="pt-1 text-creme/70">{infos.horaires}</p>
          </address>
        </div>
      </div>

      <div className="border-t border-creme/15">
        <div className="wrap flex flex-col gap-2 py-5 text-xs text-creme/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} · Conçu et développé par{" "}
            <a
              href={footer.credit.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-creme underline-offset-4 hover:underline focus-visible:outline-creme"
            >
              {footer.credit.label}
            </a>
          </p>
          <p className="max-w-xl sm:text-right">{footer.mentions}</p>
        </div>
      </div>
    </footer>
  );
}
