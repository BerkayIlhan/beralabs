"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { concepts, url, contact, type Locale, type Concept } from "@/lib/home/locales";
import type { HomeCopy } from "@/lib/home/nl";
import { ProductMark } from "../identity";
import salon from "@/assets/home/salon.png";
import motor from "@/assets/home/motor.png";
import coach from "@/assets/home/coach.png";
import { brands } from "@/lib/photos";
import "./portfolio.css";

const photos = { salon, motor, coach };
export function WebsiteConcept({ id, t }: { id: Concept; t: HomeCopy["sites"] }) {
  const site = t[id];
  return (
    <div className={"concept concept-" + id}>
      <Image
        src={photos[id]}
        alt={site.alt}
        sizes="(max-width:760px) 90vw, (max-width:1440px) 70vw, 1000px"
        placeholder="blur"
        fill
      />
      <div className="concept-head">
        <strong>{brands[id]}</strong>
        <span>{site.services}</span>
        <span>{site.about}</span>
        <span>
          {site.book}
          <ArrowUpRight />
        </span>
      </div>
      <div className="concept-main">
        <strong>{site.title}</strong>
        <p>{site.note}</p>
        <span>
          {site.book}
          <ArrowRight />
        </span>
      </div>
    </div>
  );
}

export function Portfolio({
  t,
  children,
  locale,
  onlySites = false,
}: {
  t: HomeCopy;
  children?: ReactNode;
  locale: Locale;
  onlySites?: boolean;
}) {
  const [active, setActive] = useState<Concept>("salon");
  return (
    <>
      <section id="websites" className="rail web-service lab-day ticks">
        <div className="web-header">
          <div>
            <p data-product="websites" className="solution-logo">
              <ProductMark id="websites" />
              Websites
            </p>
            <h2>{t.sites.title}</h2>
          </div>
          <div>
            <p className="intro">{t.sites.body}</p>
            <Link className="text-link" href={contact(locale, "websites")}>
              {t.sites.cta}
              <ArrowUpRight size={17} />
            </Link>
            {!onlySites && (
              <Link className="text-link details-link" href={url(locale, "websites")}>
                {locale === "nl" ? "Wat is inbegrepen?" : "What’s included?"}
                <ArrowRight size={16} />
              </Link>
            )}
          </div>
        </div>
        <div id="showcase" className="web-gallery">
          <div className="concept-nav" role="group" aria-label={t.sites.selector}>
            {concepts.map((id) => (
              <button key={id} onClick={() => setActive(id)} aria-pressed={active === id}>
                {t.sectors[id].name}
              </button>
            ))}
          </div>
          <figure className="concept-stage" data-concept={active}>
            <div key={active} className="concept-window">
              <WebsiteConcept id={active} t={t.sites} />
            </div>
            <figcaption className="mono" aria-live="polite">
              {t.sites.preview}　/　{brands[active]}
            </figcaption>
          </figure>
        </div>
        <details className="site-roadmap">
          <summary>{t.sites.future}</summary>
          <p>{t.sites.studio}</p>
        </details>
      </section>
      {children}
    </>
  );
}
