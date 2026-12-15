import Link from "next/link";
import { ArrowUpRight, ArrowDown, ArrowRight } from "lucide-react";
import { availability, products } from "@/lib/site";
import { contact, url, type SoftwareId } from "@/lib/home/locales";
import { headlines, type Content } from "@/lib/products";
import { ProductName, Eyebrow } from "./identity";
import { CoreDesk, PulseDesk, CallDesk, Explorer, IndustryLens } from "./preview";
import { Opportunity } from "./workflow";
import { SalonStory } from "./home/salon-story";
import { ProductTitle } from "./home/product-title";

type Detail = Content & { id: SoftwareId };

function Lead({ id, t, locale: l, detail = false }: { detail?: boolean } & Detail) {
  const nl = l === "nl",
    state = availability(id);
  const action = detail ? (state.state === "in-development" ? contact(l, id) : state.url) : url(l, id);
  const actionText = detail
    ? state.state === "in-development"
      ? nl
        ? "Toon interesse in "
        : "Register interest in "
      : state.state === "early-access"
        ? t.software.access + " "
        : t.software.visit + " "
    : nl
      ? id === "pulse"
        ? "Bekijk "
        : "Ontdek "
      : "Explore ";
  const Heading = detail ? "h1" : "h2";
  const title = headlines[l][id];
  const separator = title.search(/[.,] /);
  const label = (
    <>
      <ProductName id={id} />
      <span className="mono">{t.software.status[state.state]}</span>
    </>
  );
  return (
    <div className="lab-lead">
      {detail ? <div className="product-id">{label}</div> : <ProductTitle>{label}</ProductTitle>}
      <Heading className={detail ? "display" : ""}>
        {separator < 0 ? (
          title
        ) : (
          <>
            {title.slice(0, separator + 1)} <em>{title.slice(separator + 2)}</em>
          </>
        )}
      </Heading>
      <p className="intro">{t.software[id]}</p>
      {id === "pulse" && (
        <p className="lead-detail">
          {nl
            ? "Gebruik Pulse straks zelfstandig of koppel Core om te zien welke bezoeken leiden tot boekingen en aankopen."
            : "Use Pulse on its own or connect Core to see which visits lead to bookings and purchases."}
        </p>
      )}
      <div className="actions">
        <Link className="action on-ink" href={action}>
          {actionText + products[id].name}
          <ArrowUpRight size={17} />
        </Link>
        {detail && (
          <a href="#explore" className="text-link">
            {nl ? "Bekijk de mogelijkheden" : "Explore capabilities"}
            <ArrowDown size={16} />
          </a>
        )}
      </div>
    </div>
  );
}

function Showcase({ id, t, locale, detail = false }: Detail & { detail?: boolean }) {
  return (
    <section
      id={id}
      className={"product-stage " + (detail ? "full-product" : "home-product")}
      data-product={id}
    >
      {id === "echo" && <span id="voice-ai" aria-hidden="true" className="absolute top-0" />}
      <div className="rail pad-lab split-lab">
        <Lead id={id} t={t} locale={locale} detail={detail} />
        <figure className="device-stage">
          {id === "core" ? (
            <CoreDesk t={t} locale={locale} wide={detail} />
          ) : id === "pulse" ? (
            <PulseDesk t={t} locale={locale} />
          ) : (
            <CallDesk locale={locale} />
          )}
          <figcaption className="mono">
            {locale === "nl"
              ? "Productconcept · Fictieve gegevens"
              : "Product concept · Illustrative data"}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
export function Software(props: Content) {
  return (
    <div className="software">
      <Showcase {...props} id="core" />
      <Showcase {...props} id="pulse" />
      <Showcase {...props} id="echo" />
    </div>
  );
}

function Models({ locale: l, id }: Detail) {
  const nl = l === "nl",
    pulse = id === "pulse",
    voice = id === "echo";
  const rows = pulse
    ? nl
      ? [
          [
            "Pulse Basic",
            "De belangrijkste bezoek- en conversiecijfers voor je website. Straks zelfstandig te gebruiken en ook voorzien bij bepaalde Core-abonnementen.",
          ],
          [
            "Pulse Pro",
            "Een betaalde uitbreiding met diepere analyses, SEO-rapporten, technische monitoring en historische vergelijkingen.",
          ],
          [
            "Pulse Intelligence",
            "Een betaalde uitbreiding met AI-adviezen, voorspellingen en voorstellen voor geautomatiseerde acties.",
          ],
        ]
      : [
          [
            "Pulse Basic",
            "Track visits and conversions on a standalone plan. We also plan to include Pulse Basic with eligible Core subscriptions.",
          ],
          [
            "Pulse Pro",
            "A paid upgrade for deeper analytics, search performance, technical monitoring and historical reports.",
          ],
          [
            "Pulse Intelligence",
            "A paid upgrade with AI recommendations, forecasting and suggested automations.",
          ],
        ]
    : voice
      ? nl
        ? [
            [
              "De eerste vraag",
              "Echo moet telefoontjes in meerdere talen kunnen aannemen. Antwoorden over diensten, prijzen en veelgestelde vragen komen uit informatie die jij goedkeurt.",
            ],
            [
              "Een vrije plek",
              "De agent controleert de beschikbaarheid in Core, noteert contactgegevens en aanvragen en kan na bevestiging een afspraak inplannen of verzetten.",
            ],
            [
              "De juiste collega",
              "Als je zelf nodig bent, kan Echo doorverbinden. Na het gesprek komen een samenvatting en transcript bij het klantdossier. Alleen toegestane vervolgstappen mogen automatisch starten.",
            ],
          ]
        : [
            [
              "Answer the first question",
              "Echo is designed to take incoming calls in multiple languages, answering questions about services, prices and policies using information you approve.",
            ],
            [
              "Find a time",
              "The agent would check Core for availability, record contact details and leads, and book or reschedule once the caller confirms.",
            ],
            [
              "Bring in a colleague",
              "Hand the call to a person when needed. A summary and transcript would sit alongside the customer record in Core. Only workflows you authorise can start automatically.",
            ],
          ]
      : nl
        ? [
            [
              "Begin met een module",
              "We bouwen Core als een modulair abonnement. Activeer straks de onderdelen die je nodig hebt en voeg functies toe zodra je werkwijze verandert.",
            ],
            [
              "Behoud je huidige website",
              "Ook met een website van een andere partij kun je straks Core gebruiken. Met een in te sluiten boekingswidget of een koppeling kunnen aanvragen rechtstreeks in je werkruimte belanden.",
            ],
            [
              "Koppel op jouw tempo",
              "Voor passende Core-abonnementen is Pulse Basic voorzien. Je kunt later kiezen voor uitgebreidere analyses of Echo koppelen aan je agenda en klantgegevens.",
            ],
          ]
        : [
            [
              "Start with one module",
              "Core is being built around a modular subscription. Activate the tools you need and add capabilities when the way you work changes.",
            ],
            [
              "Keep your current website",
              "Core is designed to work with third-party websites too. An embedded booking widget or integration can route new enquiries straight into the workspace.",
            ],
            [
              "Connect when it suits you",
              "Eligible Core plans are intended to include Pulse Basic. Upgrade your analytics or connect Echo to the calendar and customer records when you need them.",
            ],
          ];
  return (
    <section id={voice ? "explore" : "structure"} className="rail pad-lab numbered">
      <div>
        <Eyebrow>
          {voice
            ? nl
              ? "Gepland"
              : "Planned"
            : nl
              ? "Abonnementen in ontwikkeling"
              : "Planned subscriptions"}
        </Eyebrow>
        <h2>
          {pulse
            ? nl
              ? "Hoe diep wil je kijken?"
              : "How deep do you want to go?"
            : voice
              ? nl
                ? "Van gesprek naar vervolg."
                : "From call to follow-up."
              : nl
                ? "Een platform op jouw tempo."
                : "Expand at your own pace."}
        </h2>
      </div>
      <ol>
        {rows.map(([title, text], i) => (
          <li key={title}>
            <span className="mono">0{i + 1}</span>
            <div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function EchoIndustries({ locale: l, t }: Content) {
  const nl = l === "nl";
  return (
    <section className="echo-uses">
      <div className="rail pad-lab">
        <Eyebrow>{nl ? "In de praktijk" : "In practice"}</Eyebrow>
        <h2 className="display">{nl ? "Je aandacht bij de klant." : "Stay with the customer."}</h2>
        {(["salon", "motor", "coach"] as const).map((key, i) => (
          <div className="use-line" key={key}>
            <b>{t.sectors[key].name}</b>
            <span>
              {
                (nl
                  ? [
                      "Tijdens het kleuren kan de receptionist een knipafspraak regelen.",
                      "Terwijl jij polijst, kan de agent het automodel en de gewenste behandeling noteren voor een offerte.",
                      "Tijdens de training kan de agent een nieuwe sporter inplannen voor een intake.",
                    ]
                  : [
                      "While you colour a client’s hair, the receptionist could book the next cut.",
                      "As you polish a car, the agent could take a vehicle model and treatment request for a quote.",
                      "During a training session, the agent could schedule a first consultation for a new client.",
                    ])[i]
              }
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Product(props: Detail) {
  const { id, locale: l, t } = props;
  return (
    <>
      <Showcase {...props} detail />
      {id !== "echo" && (
        <>
          <Explorer locale={l} product={id} />
          <Opportunity locale={l} pulse={id === "pulse"} />
        </>
      )}
      {id === "core" && <IndustryLens locale={l} />}
      <Models {...props} />
      {id === "echo" && <EchoIndustries locale={l} t={t} />}
      {id === "core" && <SalonStory t={t} locale={l} />}
      <section className="rail pad-lab next-products">
        <Eyebrow>{l === "nl" ? "Sluit aan op" : "Connects with"}</Eyebrow>
        <div>
          {(["websites", "core", "pulse", "echo"] as const)
            .filter((other) => other !== id)
            .map((other) => (
              <Link className="cross-product" key={other} href={url(l, other)}>
                <ProductName id={other} />
                <span>{t.nav[other]}</span>
                <ArrowRight size={18} />
              </Link>
            ))}
        </div>
      </section>
    </>
  );
}
