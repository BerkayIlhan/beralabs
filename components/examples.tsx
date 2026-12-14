import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowDown, ArrowRight } from "lucide-react";
import { BrandMark, Eyebrow, ProductName } from "./identity";
import { trades, brands } from "@/lib/photos";
import { Portfolio, WebsiteConcept } from "./home/portfolio";
import { FAQ } from "./home/faq";
import { url, contact, type Concept, type Locale } from "@/lib/home/locales";
import { availability, productIds, products } from "@/lib/site";
import { industries } from "@/lib/industries";
import type { Content } from "@/lib/products";
import "./examples.css";

export function Reasons({ locale }: { locale: Locale }) {
  const nl = locale === "nl";
  const items = nl
    ? [
        [
          "Een eigen identiteit",
          "We ontwerpen vanuit jouw merk. De beelden, woorden en route naar een afspraak passen bij je klanten.",
        ],
        [
          "Gebouwd voor groei",
          "Technische SEO en snelle pagina’s helpen klanten je te vinden. Een duidelijk formulier maakt de volgende stap makkelijker.",
        ],
        [
          "Alles werkt samen",
          "We ontwerpen de route van je website naar je bedrijfssoftware. Zo kan een aanvraag straks in Core terechtkomen en kan Pulse laten zien waar ze vandaan kwam.",
        ],
        [
          "Groeit met je mee",
          "Begin met de website of behoud je huidige site. Voeg later de modules en koppelingen toe die je team nodig heeft.",
        ],
      ]
    : [
        [
          "Your own identity",
          "We start with your brand. Photography, language and the path to booking should feel familiar to your customers.",
        ],
        [
          "Designed for growth",
          "Technical SEO and fast pages help customers find you. A clear form makes it easy to take the next step.",
        ],
        [
          "Connected by design",
          "We design the route from the website to your business tools. A future enquiry can flow into Core while Pulse shows where it started.",
        ],
        [
          "Room to grow",
          "Commission a website or keep the one you have. Add modules and integrations as your team needs them.",
        ],
      ];
  return (
    <section className="reasons">
      <div className="rail pad-lab">
        <div>
          <Eyebrow>{nl ? "Waarom Bera Labs" : "Why Bera Labs"}</Eyebrow>
          <h2 className="display">{nl ? "Meer dan alleen een website." : "More than a website."}</h2>
          <div className="cut-mark" aria-hidden="true">
            <BrandMark />
          </div>
        </div>
        <ol>
          {items.map(([name, body], i) => (
            <li key={name}>
              <span className="mono">0{i + 1}</span>
              <div>
                <h3>{name}</h3>
                <p>{body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Industry({ t, locale: l, id }: Content & { id: Concept }) {
  const data = industries[l][id],
    sector = t.sectors[id],
    nl = l === "nl";
  return (
    <div className={"industry industry-" + id}>
      <section className="rail sector-intro">
        <div>
          <Eyebrow>{sector.name}</Eyebrow>
          <h1 className="display">{data.title}</h1>
          <p className="intro">{data.lead}</p>
          <Link className="action dark" href={contact(l, id)}>
            {data.action}
            <ArrowUpRight size={17} />
          </Link>
        </div>
        <div className="sector-image">
          <Image
            fill
            preload
            sizes="(max-width:760px) 96vw, (max-width:1600px) 45vw, 780px"
            src={trades[id]}
            alt={sector.alt}
            placeholder="blur"
          />
        </div>
      </section>
      <section className="rail pad-lab example-detail ticks">
        <div className="split-lab">
          <h2>{data.challenge}</h2>
          <p className="intro">{data.text}</p>
        </div>
        <figure>
          <div className="concept-window">
            <WebsiteConcept id={id} t={t.sites} />
          </div>
          <figcaption>
            <span className="mono">
              {t.sites.preview}　/　{brands[id]}
            </span>
            <p>{data.design}</p>
          </figcaption>
        </figure>
        <Link className="text-link" href={url(l, "websites")}>
          {nl ? "Ontdek onze websites" : "Explore website services"}
          <ArrowRight size={16} />
        </Link>
      </section>
      <section className="industry-flow">
        <div className="rail pad-lab">
          <Eyebrow>
            {t.journey.label} · {sector.name}
          </Eyebrow>
          <h2 className="display">
            {nl ? "Van eerste vraag tot vervolg." : "From first question to follow-up."}
          </h2>
          <p className="story-note">{t.journey.sample}</p>
          {data.workflow.map(([product, name, copy, example], i) => {
            const p = productIds.find((id) => products[id].name === product)!;
            return (
              <article key={p}>
                <div>
                  <span className="mono">
                    0{i + 1}　/　{t.software.status[availability(p).state]}
                  </span>
                  <Link href={url(l, p)}>
                    <ProductName id={p} />
                    <ArrowUpRight size={17} />
                  </Link>
                </div>
                <div>
                  <h3>{name}</h3>
                  <p>{copy}</p>
                </div>
                <div className="event-sample">{example}</div>
              </article>
            );
          })}
        </div>
      </section>
      <FAQ t={{ ...t.faq, label: sector.name, items: data.questions.map(([q, a]) => ({ q, a })) }} />
    </div>
  );
}

export function Websites({ locale: l, t }: Content) {
  const nl = l === "nl";
  const items = nl
    ? [
        [
          "Ontwerp en merk",
          "We bepalen samen wat bezoekers moeten begrijpen en doen. Van fotografie en typografie tot de mobiele navigatie krijgt elk scherm een eigen ontwerp.",
        ],
        [
          "Snelheid en vindbaarheid",
          "We optimaliseren afbeeldingen, laadtijden, metadata en de technische structuur voor zoekmachines. We controleren de belangrijkste routes op mobiel en desktop.",
        ],
        [
          "Boekingen en aanvragen",
          "Van een offerteformulier tot een koppeling met je agenda. We kijken wat je bestaande systemen ondersteunen en waar klanten afhaken.",
        ],
        [
          "Beheer en verbetering",
          "We spreken af wie teksten en media bijhoudt en hoe we hosting, technisch onderhoud en doorlopende ondersteuning regelen. We blijven beschikbaar voor verbeteringen binnen de afgesproken dienstverlening.",
        ],
        [
          "Uitbreiden wanneer het past",
          "Je website werkt zelfstandig. Koppelingen met Core voor content en klantbeheer en Pulse voor inzichten zijn in ontwikkeling.",
        ],
      ]
    : [
        [
          "Design and brand",
          "We decide what visitors need to understand and do. We tailor every screen, from the photography and type to the mobile navigation.",
        ],
        [
          "Speed and search",
          "We optimise images, load times, metadata and technical SEO. We check the important journeys on mobile and desktop.",
        ],
        [
          "Bookings and leads",
          "Connect a quote form or a booking calendar. We look at the tools you already use and where customers get stuck.",
        ],
        [
          "Care and improvements",
          "We agree who manages content, hosting, maintenance and ongoing technical support. Improvements can continue as part of the service we agree together.",
        ],
        [
          "Optional integrations",
          "Your website works on its own. Connections with Core for content and customer management and Pulse for insights are in development.",
        ],
      ];
  return (
    <>
      <section className="rail pad-lab text-hero">
        <ProductName id="websites" />
        <h1 className="display">
          {nl ? "Jouw merk, tot in elk detail." : "Your brand, down to the details."}
        </h1>
        <p className="intro">
          {nl
            ? "Een website op maat die bezoekers helpt kiezen, boeken of een offerte aanvragen. Wij verzorgen het ontwerp, de techniek en het beheer."
            : "A custom website that helps visitors choose, book or request a quote. We design it, build it and look after it."}
        </p>
        <div className="actions">
          <Link className="action accent" href={contact(l, "websites")}>
            {t.hero.secondary}
            <ArrowUpRight size={17} />
          </Link>
          <a className="text-link" href="#showcase">
            {nl ? "Bekijk de ontwerpen" : "See the concepts"}
            <ArrowDown size={17} />
          </a>
        </div>
      </section>
      <Portfolio t={t} locale={l} onlySites />
      <section className="rail pad-lab numbered">
        <div>
          <Eyebrow>{nl ? "Onze aanpak" : "Our approach"}</Eyebrow>
          <h2>{nl ? "Voor en na de lancering." : "Before and after launch."}</h2>
        </div>
        <ol>
          {items.map(([name, text], i) => (
            <li key={name}>
              <span className="mono">0{i + 1}</span>
              <div>
                <h3>{name}</h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
      <Reasons locale={l} />
      <FAQ t={t.faq} />
    </>
  );
}
export function Catalog({ t, locale: l }: Content) {
  return (
    <>
      <section className="rail pad-lab text-hero">
        <Eyebrow>{t.nav.solutions}</Eyebrow>
        <h1 className="display">{t.intro.title}</h1>
        <p className="intro">{t.intro.body}</p>
      </section>
      <section className="rail pad-lab catalog-list">
        {productIds.map((id) => (
          <Link className="cross-product" key={id} href={url(l, id)}>
            <ProductName id={id} />
            <span>
              {t.nav[id]}
              <small className="mono">{t.software.status[availability(id).state]}</small>
            </span>
            <ArrowUpRight size={19} />
          </Link>
        ))}
      </section>
      <Reasons locale={l} />
    </>
  );
}

export function About({ t, locale: l }: Content) {
  const nl = l === "nl";
  return (
    <>
      <section className="rail pad-lab split-lab studio-intro">
        <div>
          <Eyebrow>{t.nav.about}</Eyebrow>
          <h1 className="display">{t.about.title}</h1>
          <p className="intro">{t.about.text}</p>
        </div>
        <div className="brand-imprint" aria-hidden="true">
          <BrandMark />
        </div>
      </section>
      <section className="rail pad-lab split-lab studio-intro ticks">
        <h2>{nl ? "We beginnen bij het dagelijks werk." : "We start with the working day."}</h2>
        <div>
          <p className="intro">
            {nl
              ? "Een afspraak via je website zou je niet opnieuw hoeven invoeren in een agenda. En als je een campagne start, wil je weten welke afspraken daaruit komen. Die vragen bepalen wat we ontwerpen en ontwikkelen."
              : "A booking on your website shouldn’t need retyping into a calendar. When you run a campaign, you want to see which bookings came from it. These are the questions behind our product decisions."}
          </p>
          <p className="intro">{t.about.detail}</p>
          <Link className="text-link" href={url(l, "products")}>
            {t.hero.cta}
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>
      <Reasons locale={l} />
    </>
  );
}
