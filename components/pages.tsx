import type { Metadata } from "next";
import { company } from "@/lib/site";
import { nl } from "@/lib/home/nl";
import { en } from "@/lib/home/en";
import { url, type Locale, type PageId } from "@/lib/home/locales";
import { Frame } from "./header";
import { Home } from "./home/home";
import { About, Websites, Catalog } from "./examples";
import { Product } from "./product-demo";
import Legal from "./legal";
import Contact from "./contact";
import Pricing from "./pricing";

const dictionary = { nl, en };
export function metadataFor(locale: Locale, page: PageId): Metadata {
  const t = dictionary[locale],
    dutch = locale === "nl";
  const [name, description] = (
    {
      home: [t.title, t.hero.text],
      products: [t.nav.solutions, t.intro.body],
      pricing: [
        t.nav.pricing,
        dutch
          ? "Vergelijk de eenmalige kosten van een website op maat, maandtarieven voor hosting en onderhoud en de verwachte prijzen van Core, Pulse, Echo en Flow."
          : "Compare one-time costs for a custom website, monthly hosting and maintenance fees and planned pricing for Core, Pulse, Echo and Flow.",
      ],
      websites: [dutch ? "Websites op maat" : "Custom websites", t.sites.body],
      core: [
        dutch ? "Core · Modulaire bedrijfssoftware" : "Core · Modular business software",
        t.software.core,
      ],
      pulse: [
        dutch ? "Pulse · Analyse en monitoring" : "Pulse · Analytics and monitoring",
        t.software.pulse,
      ],
      echo: [dutch ? "Echo · Digitale receptionist" : "Echo · Digital receptionist", t.software.echo],
      about: [t.nav.about, t.about.text],
      contact: [t.footer.contact, t.footer.text],
      privacy: [
        t.footer.privacy,
        dutch
          ? "Concept voor de privacyinformatie van Bera Labs."
          : "Draft privacy information for Bera Labs.",
      ],
      terms: [
        t.footer.terms,
        dutch
          ? "Conceptvoorwaarden voor de website van Bera Labs."
          : "Draft terms for the Bera Labs website.",
      ],
    } satisfies Record<PageId, [string, string]>
  )[page];
  const title = page === "home" ? company.fullName + " — " + name : name + " — " + company.fullName;
  return {
    title: { absolute: title },
    description,
    openGraph: {
      title,
      description,
      siteName: company.fullName,
      locale: dutch ? "nl_NL" : "en_GB",
      type: "website",
    },
    alternates: company.origin
      ? {
          canonical: url(locale, page),
          languages: { nl: url("nl", page), en: url("en", page), "x-default": url("nl", page) },
        }
      : undefined,
  };
}
export function SitePage({ locale, page }: { locale: Locale; page: PageId }) {
  const t = dictionary[locale],
    props = { locale, t };
  function content() {
    switch (page) {
      case "home":
        return <Home locale={locale} copy={t} />;
      case "products":
        return <Catalog {...props} />;
      case "pricing":
        return <Pricing locale={locale} />;
      case "websites":
        return <Websites {...props} />;
      case "core":
      case "pulse":
      case "echo":
        return <Product id={page} {...props} />;
      case "about":
        return <About {...props} />;
      case "contact":
        return <Contact {...props} />;
      case "privacy":
      case "terms":
        return <Legal locale={locale} page={page} />;
    }
  }
  return (
    <Frame {...props} page={page}>
      {content()}
    </Frame>
  );
}
