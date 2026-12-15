import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { company } from "@/lib/site";
import { url, contact, type Locale } from "@/lib/home/locales";
import type { HomeCopy } from "@/lib/home/nl";
import { Ecosystem, BookingLayers } from "./ecosystem";
import { BrandMark, Eyebrow } from "../identity";
import copper from "@/assets/copper-wide.webp";
import { Flow, Framework } from "./flow";
import { Portfolio } from "./portfolio";
import { Software } from "../product-demo";
import { Reasons } from "../examples";
import { SalonStory } from "./salon-story";
import { FAQ } from "./faq";
function Expertise({ copy }: { copy: HomeCopy["expertise"] }) {
  return (
    <section id="expertise" className="rail lab-day expertise" aria-labelledby="expertise-title">
      <div className="expertise-lead">
        <div>
          <Eyebrow>{copy.label}</Eyebrow>
          <h2 id="expertise-title">
            {copy.title} <em>{copy.focus}</em>
          </h2>
        </div>
        <p className="intro">{copy.body}</p>
      </div>
      <ol>
        {copy.items.map(([name, description], index) => (
          <li key={name}>
            <span className="mono" aria-hidden="true">
              0{index + 1}
            </span>
            <h3>{name}</h3>
            <p>{description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Home({ locale, copy: t }: { locale: Locale; copy: HomeCopy }) {
  return (
    <>
      <section className="lab-hero lab-night">
        <div className="hero-type rail">
          <Eyebrow>{company.fullName}</Eyebrow>
          <h1>
            {t.hero.first}.{" "}
            <em>
              {t.hero.lead} {t.hero.focus}.
            </em>
          </h1>
          <p className="intro">{t.hero.text}</p>
          <div className="actions">
            <a className="action accent" href="#solutions">
              {t.hero.cta} <ArrowDown size={17} />
            </a>
            <Link href={contact(locale, "websites")} className="action outline-action">
              {t.hero.secondary}
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
        <Image
          className="hero-art"
          src={copper}
          alt=""
          unoptimized
          loading="eager"
          fetchPriority="high"
        />
        <Framework />
      </section>
      <Ecosystem t={t} />
      <Portfolio t={t} locale={locale}>
        <BookingLayers t={t} />
        <Software t={t} locale={locale} />
        <SalonStory t={t} locale={locale} />
        <Flow locale={locale} />
        <Reasons locale={locale} />
      </Portfolio>
      <Expertise copy={t.expertise} />
      <div className="lab-night">
        <section id="about" className="rail lab-about ticks">
          <div className="brand-imprint" aria-hidden="true">
            <BrandMark />
          </div>
          <div>
            <Eyebrow>{t.nav.about}</Eyebrow>
            <h2>{t.about.title}</h2>
            <p>{t.about.text}</p>
            <p>{t.about.detail}</p>
            <Link className="text-link" href={url(locale, "about")}>
              {t.about.link}
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </section>
        <FAQ t={t.faq} />
      </div>
    </>
  );
}
