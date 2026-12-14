import Link from "next/link";
import { Eyebrow } from "./identity";
import { url, type Locale } from "@/lib/home/locales";
export default function Legal({ page, locale: l }: { page: "privacy" | "terms"; locale: Locale }) {
  const nl = l === "nl",
    privacy = page === "privacy";
  const sections = privacy
    ? nl
      ? [
          [
            "Deze website",
            "Deze concepttekst gaat over de website van Bera Labs. Voor de producten wordt de verwerking van gegevens afzonderlijk beschreven.",
          ],
          [
            "Contact",
            "Je stelt een bericht op in je browser. Bij kopiëren gaat het naar je klembord en bij downloaden naar een bestand op je apparaat. Als de e-mailoptie beschikbaar is, bepaal je in je eigen e-mailapp of je het bericht verstuurt.",
          ],
          [
            "Taal en gebruik",
            "De cookie bera-language bewaart na je keuze de taalvoorkeur één jaar. De demonstraties gebruiken fictieve gegevens. Deze versie van de website heeft geen koppeling met een analysesysteem.",
          ],
          [
            "Nog aan te vullen",
            "De verantwoordelijke organisatie, contactgegevens, hosting, serverlogboeken, bewaartermijnen, verwerkingsdoelen en procedures voor privacyverzoeken moeten voor lancering worden bevestigd.",
          ],
        ]
      : [
          [
            "Scope",
            "This draft covers the Bera Labs website. How individual products handle information will be described separately.",
          ],
          [
            "Contact drafts",
            "Your browser prepares the message. Copying places it on your clipboard and downloading saves a text file on your device. If the email option is enabled, your mail app handles the draft and you choose whether to send it.",
          ],
          [
            "Language and usage",
            "When you select a language, the bera-language cookie saves your choice for one year. Demonstrations use fictional data. This version of the website has no analytics integration.",
          ],
          [
            "Details pending",
            "The responsible entity, contact details, hosting, server logs, retention periods, purposes and procedures for privacy requests still need confirmation before launch.",
          ],
        ]
    : nl
      ? [
          [
            "Deze website",
            "Deze conceptvoorwaarden gaan over de informatie op de website van Bera Labs. Websites, producttoegang, abonnementen en ondersteuning worden afzonderlijk afgesproken.",
          ],
          [
            "Productvoorbeelden",
            "De productpagina’s beschrijven onze plannen. Functies in ontwikkeling kunnen wijzigen. De voorbeelden en gegevens zijn fictief.",
          ],
          [
            "Beschikbaarheid",
            "De status staat bij elk product. Een vraag of verzoek om updates maakt geen account of bestelling aan.",
          ],
          [
            "Nog aan te vullen",
            "De juridische entiteit, gebruiksvoorwaarden, intellectuele eigendom, contactgegevens en ingangsdatum moeten nog worden bevestigd.",
          ],
        ]
      : [
          [
            "Scope",
            "These draft terms cover information on the Bera Labs website. Website services, product access, subscriptions and support are agreed separately.",
          ],
          [
            "Product previews",
            "The product pages show our plans. Features in development may change. The examples and data are fictional.",
          ],
          [
            "Availability",
            "Each product shows its status. An enquiry or request for updates does not create an account or place an order.",
          ],
          [
            "Details pending",
            "The operating entity, terms of use, intellectual property information, contact details and effective date still need confirmation.",
          ],
        ];
  return (
    <article className="rail pad-lab legal-draft">
      <div className="max-w-3xl mx-auto">
        <Eyebrow>{nl ? "Concept ter beoordeling" : "Draft for review"}</Eyebrow>
        <h1 className="display my-7">{privacy ? "Privacy" : nl ? "Voorwaarden" : "Website terms"}</h1>
        <p className="intro">
          {nl
            ? "Deze tekst moet voor publicatie nog worden aangevuld en beoordeeld."
            : "This draft needs completion and review before publication."}
        </p>
        {sections.map(([title, text]) => (
          <section key={title} className="border-t border-[var(--line)] mt-10 pt-8">
            <h2 className="text-[clamp(26px,3vw,38px)]">{title}</h2>
            <p className="text-[var(--muted)] text-lg mt-4 leading-relaxed">{text}</p>
          </section>
        ))}
        <Link className="text-link mt-10" href={url(l, "contact")}>
          Contact →
        </Link>
      </div>
    </article>
  );
}
