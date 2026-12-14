import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { company, products, productIds, availability } from "@/lib/site";
import { url, contact, concepts, type Locale, type PageId } from "@/lib/home/locales";
import type { HomeCopy } from "@/lib/home/nl";
import { Wordmark } from "./identity";
import Landscape from "./home/landscape";

export default function Footer({ t, locale: l, page }: { t: HomeCopy; locale: Locale; page: PageId }) {
  const product = productIds.find((id) => id === page);
  const industry = concepts.find((id) => id === page);
  const planned = product && availability(product).state === "in-development";
  const nl = l === "nl";
  const title = planned
    ? (nl ? "Denk mee over " : "Help shape ") + products[product].name + "."
    : industry
      ? nl
        ? "Wat kunnen we voor je doen?"
        : "How can we help?"
      : t.footer.title;
  const body = planned
    ? nl
      ? "Waar loop je nu tegenaan? Vertel ons wat je nodig hebt en geef aan of je op de hoogte wilt blijven."
      : "What takes up your time today? Tell us what you need and whether you’d like product updates."
    : t.footer.text;
  const target = page === "home" ? "websites" : product || industry;
  const link = target ? contact(l, target) : url(l, "contact");
  const cta = planned
    ? (nl ? "Toon interesse in " : "Register interest in ") + products[product].name
    : industry
      ? nl
        ? "Bespreek jouw website"
        : "Discuss your website"
      : target === "websites"
        ? nl
          ? "Bespreek jouw nieuwe website"
          : "Discuss your new website"
        : t.nav.contact;
  return (
    <footer className="lab-close">
      <div className="rail">
        {page !== "contact" && (
          <div className="lab-invite">
            <h2 className="display">{title}</h2>
            <p className="intro">{body}</p>
            <Link className="action accent" href={link}>
              {cta}
              <ArrowUpRight size={18} />
            </Link>
          </div>
        )}
        <div className="lab-map">
          <nav className="lab-address" aria-label={company.fullName}>
            <Wordmark href={url(l, "home")} label={t.nav.home} />
            <p>{t.footer.about}</p>
            {company.email && <a href={"mailto:" + company.email}>{company.email}</a>}
          </nav>
          <nav aria-label={t.nav.solutions}>
            <h2 className="mono">
              <Link href={url(l, "products")}>{t.nav.solutions}</Link>
            </h2>
            {productIds.map((id) => (
              <Link key={id} href={url(l, id)}>
                {products[id].name}
              </Link>
            ))}
          </nav>
          <nav aria-label={t.nav.industries}>
            <h2 className="mono">{t.nav.industries}</h2>
            {concepts.map((id) => (
              <Link key={id} href={url(l, id)}>
                {t.sectors[id].name}
              </Link>
            ))}
          </nav>
          <nav aria-label={t.footer.company}>
            <h2 className="mono">{t.footer.company}</h2>
            <Link href={url(l, "about")}>{t.nav.about}</Link>
            <Link href={url(l, "home") + "#faq"}>FAQ</Link>
            <Link href={url(l, "contact")}>{t.footer.contact}</Link>
          </nav>
          <nav aria-label={t.footer.legal}>
            <h2 className="mono">{t.footer.legal}</h2>
            <Link href={url(l, "privacy")}>{t.footer.privacy}</Link>
            <Link href={url(l, "terms")}>{t.footer.terms}</Link>
          </nav>
        </div>
        <div className="footer-base mono">
          <span>
            © {new Date().getFullYear()} {company.fullName}
          </span>
          <a className="inline-flex items-center gap-2" href="#top">
            {t.footer.top}
            <ArrowUp size={14} />
          </a>
        </div>
      </div>
      <div className="end-art" aria-hidden="true">
        <span>{company.fullName}</span>
        <Landscape inverse />
      </div>
    </footer>
  );
}
