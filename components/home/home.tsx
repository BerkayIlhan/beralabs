import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { company, products, productIds } from "@/lib/site";
import { url, contact, type Locale } from "@/lib/home/locales";
import type { HomeCopy } from "@/lib/home/nl";
import Layers from "../layers";
import { BrandMark, Eyebrow } from "../identity";
import Landscape from "./landscape";
import { Portfolio } from "./portfolio";
import { Software } from "../product-demo";
import { Reasons } from "../examples";
import { SalonStory } from "./salon-story";
import { FAQ } from "./faq";
export function Home({ locale, copy: t }: { locale: Locale; copy: HomeCopy }) {
  return (
    <>
      <section className="lab-hero">
        <div className="hero-type">
          <Eyebrow>{company.fullName}</Eyebrow>
          <h1 className="display">
            {t.hero.first}
            <span className="period">.</span>
            <br />
            {t.hero.lead} <em>{t.hero.focus}</em>
            <span className="period">.</span>
          </h1>
          <p className="intro">{t.hero.text}</p>
          <div className="actions">
            <a className="action accent" href="#solutions">
              {t.hero.cta} <ArrowDown size={17} />
            </a>
            <Link href={contact(locale, "websites")} className="text-link">
              {t.hero.secondary}
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
        <Landscape />
      </section>
      <section className="rail lab-solutions ticks" id="solutions">
        <span id="products" className="old-target" aria-hidden="true" />
        <div className="solution-intro">
          <Eyebrow>{t.nav.solutions}</Eyebrow>
          <h2>{t.intro.title}</h2>
          <p className="intro">{t.intro.body}</p>
          <nav className="quick-links" aria-label={t.nav.solutions}>
            {productIds.map((id) => (
              <a href={"#" + id} key={id}>
                {products[id].name}
                <ArrowDown size={14} />
              </a>
            ))}
          </nav>
        </div>
        <Layers alt={t.intro.alt} />
      </section>
      <Portfolio t={t} locale={locale}>
        <Software t={t} locale={locale} />
        <SalonStory t={t} locale={locale} />
      </Portfolio>
      <Reasons locale={locale} />
      <section id="about" className="rail lab-about ticks">
        <div className="brand-imprint" aria-hidden="true">
          <BrandMark />
        </div>
        <div>
          <Eyebrow>{t.nav.about}</Eyebrow>
          <h2 className="display">{t.about.title}</h2>
          <p>{t.about.text}</p>
          <p>{t.about.detail}</p>
          <Link className="text-link" href={url(locale, "about")}>
            {t.about.link}
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
      <FAQ t={t.faq} />
    </>
  );
}
