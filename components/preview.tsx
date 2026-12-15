"use client";
import { useState } from "react";
import { ArrowRight, ArrowDownRight, Layers3, Phone, CalendarDays } from "lucide-react";
import Image from "next/image";
import { trades } from "@/lib/photos";
import salon from "@/assets/home/salon.png";
import { concepts } from "@/lib/home/locales";
import { ProductMark } from "./identity";
import { Report, Schedule } from "./home/software";
import { calls, coreModules, pulseViews, type Content, type Module } from "@/lib/products";
import type { Locale } from "@/lib/home/locales";
import "./preview.css";

export function Choices({
  label,
  items,
  index,
  onSelect,
}: {
  label: string;
  items: string[];
  index: number;
  onSelect: (n: number) => void;
}) {
  return (
    <div role="group" aria-label={label} className="choices">
      {items.map((item, i) => (
        <button key={item} type="button" aria-pressed={i === index} onClick={() => onSelect(i)}>
          {item}
        </button>
      ))}
    </div>
  );
}

function ListView({ view, brand = false }: { view: Pick<Module, "rows">; brand?: boolean }) {
  return (
    <div className="module-list">
      {brand && (
        <div className="brand-strip" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </div>
      )}
      {view.rows.map(([label, value]) => (
        <div key={label}>
          <span>{label}</span>
          <b>{value}</b>
        </div>
      ))}
    </div>
  );
}

export function CoreDesk({ t, locale: l, wide = false }: Content & { wide?: boolean }) {
  const nl = l === "nl";
  const [website, brand, customers, team, marketing, flow] = coreModules[l];
  const store: Pick<Module, "example" | "rows"> = {
    example: nl ? "Bestelling #1042" : "Order #1042",
    rows: nl
      ? [
          ["Product", "Shampoo · 250 ml"],
          ["Voorraad", "8 stuks"],
          ["Betaling", "Voldaan"],
          ["Afhalen", "Salon Lune"],
        ]
      : [
          ["Product", "Shampoo · 250 ml"],
          ["Stock", "8 left"],
          ["Payment", "Paid"],
          ["Collection", "Salon Lune"],
        ],
  };
  const tabs = [
    { id: "overview", label: nl ? "Overzicht" : "Overview" },
    { id: "schedule", label: t.software.day },
    { id: "brand", label: brand.label, context: "Brand Identity", view: brand },
    { id: "customers", label: customers.label, context: "CRM", view: customers },
    { id: "marketing", label: marketing.label, context: "Content Studio", view: marketing },
    { id: "studio", label: "Website Studio", context: "Playground", view: website },
    { id: "shop", label: nl ? "Webshop" : "Shop", context: nl ? "Webshop" : "Shop", view: store },
    { id: "team", label: "Team", context: "Team", view: team },
    { id: "flow", label: "Flow", context: "Flow", view: flow },
  ] as const;
  const [index, set] = useState(0);
  const current = tabs[index];
  const open = (id: typeof current.id) => set(tabs.findIndex((tab) => tab.id === id));
  return (
    <div className="core-desk desk" data-product="core">
      <div className="desk-bar">
        <ProductMark id="core" />
        <b>Salon Lune</b>
        <span>{t.software.date}</span>
        <i>SL</i>
      </div>
      <div className="work-area">
        <Choices
          label={nl ? "Werkruimte" : "Workspace"}
          items={tabs.map((tab) => tab.label)}
          index={index}
          onSelect={set}
        />
        <div className="desk-body" key={index}>
          {current.id === "schedule" ? (
            <Schedule t={t.software} />
          ) : current.id === "overview" ? (
            <>
              <button type="button" className="studio-open" onClick={() => open("studio")}>
                <Image src={salon} alt="" sizes="72px" width={72} height={48} />
                <span>
                  <b>Website Studio</b>
                  <small>{nl ? "Behandelingen · Versie 3" : "Treatments · Version 3"}</small>
                </span>
                <ArrowRight size={16} />
              </button>
              <div className="desk-summary">
                <div>
                  <span>{t.software.bookings}</span>
                  <b>03</b>
                  <small>{nl ? "vandaag" : "today"}</small>
                </div>
                <div>
                  <span>{nl ? "Aanvragen" : "Enquiries"}</span>
                  <b>12</b>
                  <small>{nl ? "via de site" : "via website"}</small>
                </div>
                <div>
                  <span>{nl ? "Terugkerend" : "Returning"}</span>
                  <b>64%</b>
                  <small>Pulse</small>
                </div>
              </div>
              <div className="desk-event">
                <CalendarDays size={20} />
                <span>
                  <b>09:00　Noor de Wit</b>
                  <small>{t.software.treatments[0]} · 45 min</small>
                </span>
                <button onClick={() => open("schedule")} aria-label={t.software.day}>
                  <ArrowRight size={17} />
                </button>
              </div>
              <div className="desk-event">
                <Layers3 size={20} />
                <span>
                  <b>{nl ? "Zomercampagne" : "Summer campaign"}</b>
                  <small>{nl ? "Website en e-mail · Concept" : "Website and email · Draft"}</small>
                </span>
                <button onClick={() => open("marketing")} aria-label={marketing.label}>
                  <ArrowRight size={17} />
                </button>
              </div>
              {wide && (
                <div className="desk-event">
                  <ProductMark id="pulse" />
                  <span>
                    <b>{nl ? "Terugkerende klanten" : "Returning customers"}</b>
                    <small>
                      {nl ? "Pulse · Nieuwe kans voor opvolging" : "Pulse · New follow-up opportunity"}
                    </small>
                  </span>
                  <button aria-label={customers.label} onClick={() => open("customers")}>
                    <ArrowRight size={17} />
                  </button>
                </div>
              )}
            </>
          ) : (
            <>
              {current.id === "studio" && (
                <div className="studio-cover">
                  <Image src={salon} alt="" fill sizes="(max-width:760px) 80vw, 410px" />
                  <span>Salon Lune</span>
                </div>
              )}
              <p className="workspace-label mono">{current.context}</p>
              <h3>{current.view.example}</h3>
              <ListView view={current.view} brand={current.id === "brand"} />
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function PulseData({ view, index, locale: l }: { view: Module; index: number; locale: Locale }) {
  const nl = l === "nl";
  const labels =
    index === 1
      ? nl
        ? ["Zoekterm", "Vertoond", "Klikken", "Positie"]
        : ["Keyword", "Shown", "Clicks", "Rank"]
      : nl
        ? ["Dienst", "Aantal", "Omzet", "Terug"]
        : ["Service", "Visits", "Sales", "Return"];
  if (index === 0)
    return (
      <div className="funnel">
        {view.rows.map(([label, value], i) => (
          <div key={label}>
            <span>{label}</span>
            <b>{value}</b>
            <i style={{ width: [100, 720 / 12.6, 180 / 12.6, 5][i] + "%" }} />
          </div>
        ))}
      </div>
    );
  if (index === 2)
    return (
      <>
        <div className="monitor" aria-hidden="true">
          {Array.from({ length: 48 }, (_, i) => (
            <i key={i} />
          ))}
        </div>
        <ListView view={view} />
      </>
    );
  return (
    <table className="pulse-table">
      <thead>
        <tr>
          {labels.map((label) => (
            <th key={label}>{label}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {view.rows.map((row) => (
          <tr key={row[0]}>
            {row.map((v, i) => (
              <td key={i}>{v}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function PulseDesk({ t, locale: l }: Content) {
  const [index, set] = useState(0);
  const nl = l === "nl";
  const views = pulseViews[l];
  const items = [t.software.analysis, ...views.map((v) => v.label), "A/B"];
  return (
    <div className="pulse-desk desk" data-product="pulse">
      <div className="desk-bar">
        <ProductMark id="pulse" />
        <b>Pulse</b>
        <span>Salon Lune</span>
      </div>
      <Choices
        label={l === "nl" ? "Rapporten" : "Reports"}
        items={items}
        index={index}
        onSelect={set}
      />
      <div key={index} className="desk-body">
        {index === 0 ? (
          <Report t={t.software} locale={l} />
        ) : index === items.length - 1 ? (
          <div className="experiment">
            <p className="mono">{nl ? "Testvoorstel · Mobiel" : "Proposed test · Mobile"}</p>
            <h3>
              {nl
                ? "Wanneer toon je de eerste vrije plek?"
                : "When should visitors see the first available slot?"}
            </h3>
            <div>
              <b>A</b>
              {nl ? "Na de keuze van een stylist" : "After selecting a stylist"}
            </div>
            <div>
              <b>B</b>
              {nl ? "Direct bij de behandeling" : "Next to each treatment"}
            </div>
            <p>
              {nl
                ? "Vergelijk per variant hoeveel bezoekers hun boeking afronden."
                : "Compare the share of visitors who complete a booking in each version."}
            </p>
          </div>
        ) : (
          <>
            <div className="report-heading">
              <h3>{views[index - 1].example}</h3>
              <small>{t.software.periods[0]}</small>
            </div>
            <PulseData view={views[index - 1]} index={index - 1} locale={l} />
            {index === 1 && (
              <button className="test-link" onClick={() => set(items.length - 1)}>
                {nl
                  ? "117 boekingen afgebroken · Bekijk A/B-test"
                  : "117 incomplete bookings · Explore A/B test"}{" "}
                <ArrowRight size={15} />
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export function Explorer({ locale: l, product }: { locale: Locale; product: "core" | "pulse" }) {
  const [index, set] = useState(0);
  const core = product === "core",
    nl = l === "nl";
  const modules = (core ? coreModules : pulseViews)[l],
    view = modules[index];
  const label = core
    ? nl
      ? "Modules van Core"
      : "Core modules"
    : nl
      ? "Rapporten in Pulse"
      : "Pulse reports";
  return (
    <section className="rail explore pad-lab" data-product={product} id="explore">
      <p className="eyebrow mono">
        <span />
        {label}
      </p>
      <h2>
        {core
          ? nl
            ? "Kies wat je nodig hebt."
            : "Choose what you need."
          : nl
            ? "Van bezoek tot bedrijfsresultaat."
            : "From first visit to business results."}
      </h2>
      <Choices items={modules.map((m) => m.label)} index={index} onSelect={set} label={label} />
      <div className="module-view" key={index}>
        <div aria-live="polite">
          <span className="mono">
            0{index + 1} / 0{modules.length}
          </span>
          <h3>{view.title}</h3>
          <p className="intro">{view.description}</p>
        </div>
        <figure>
          <div className="inspector">
            <div className="report-heading">
              <ProductMark id={product} />
              <h4>{view.example}</h4>
            </div>
            {core ? (
              <ListView view={view} brand={index === 1} />
            ) : (
              <PulseData view={view} index={index} locale={l} />
            )}
          </div>
          <figcaption className="mono">
            {nl ? "Fictieve gegevens" : "Illustrative data"} · Salon Lune
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

function Soundprint({ sample }: { sample: number }) {
  return (
    <div className="soundprint" aria-hidden="true">
      {Array.from({ length: 98 }, (_, i) => {
        const peak = [
          0.15, 0.42, 0.18, 0.78, 0.62, 0.97, 0.36, 0.15, 0.23, 0.55, 0.37, 0.83, 0.26, 0.41, 0.13,
        ][(Math.floor(i / 7) + sample * 4) % 15];
        return (
          <i
            key={i}
            style={{
              height:
                Math.round(
                  4 +
                    peak *
                      (52 + 44 * Math.abs(Math.sin(i * 2.08 + sample) * Math.cos(i * 0.29 + sample))),
                ) + "%",
            }}
          />
        );
      })}
    </div>
  );
}

export function CallDesk({ locale: l }: { locale: Locale }) {
  const [index, set] = useState(0);
  const nl = l === "nl",
    view = calls[l][index];
  return (
    <div className="call-desk desk" data-product="echo">
      <div className="desk-bar">
        <Phone size={15} />
        <b>Salon Lune</b>
        <span>{nl ? "Voorbeeldgesprek" : "Sample call"}</span>
      </div>
      <Soundprint sample={index} />
      <Choices
        label={nl ? "Gesprek" : "Call"}
        items={calls[l].map((c) => c.label)}
        index={index}
        onSelect={set}
      />
      <div className="call-lines" key={index} aria-live="polite">
        {view.lines.map((line, i) => (
          <div key={line}>
            <b>{i % 2 ? (nl ? "Beller" : "Caller") : "Echo"}</b>
            <span>{line}</span>
          </div>
        ))}
        <div className="call-result">
          <ArrowDownRight size={17} />{" "}
          <span>
            {index === 2 ? "Echo" : "Core"} · {view.result}
          </span>
        </div>
      </div>
    </div>
  );
}

export function IndustryLens({ locale: l }: { locale: Locale }) {
  const [index, set] = useState(0),
    nl = l === "nl";
  const data = nl
    ? [
        [
          "Salon",
          "De klant in de stoel",
          "Bekijk bij de boeking meteen de vorige kleuring en voorkeuren. Kies na de behandeling wanneer je een terugkombezoek voorstelt.",
          "Noor de Wit",
          "Kleurformule · 6.3",
          "Vervolg na 6 weken",
        ],
        [
          "Detailing",
          "Elke auto heeft een dossier",
          "Koppel de lakinspectie en voorfoto’s aan de offerte. Reserveer de werkplek én de droogtijd voor de coating.",
          "Coupé · Grafiet",
          "Coating · Werkplek 02",
          "Uitharden tot 16:00",
        ],
        [
          "Coaching",
          "Van intake naar trainingsplan",
          "Bewaar iemands doel bij de intake, plan de sessies uit het pakket en bespreek samen de voortgang.",
          "Mila · Kracht",
          "6 van 10 trainingen",
          "Evaluatie op 28 mei",
        ],
        [
          "Rijschool",
          "Een volgende branche",
          "Een toekomstig voorbeeld voor rijscholen. Plan instructeur en lesauto tegelijk, volg de vooruitgang van een leerling en houd het resterende aantal lessen bij.",
          "Sam · Rijles B",
          "Instructeur Jo · Auto 01",
          "7 lessen over",
        ],
      ]
    : [
        [
          "Salon",
          "Know who’s in the chair",
          "See the previous colour and preferences alongside the booking. After the treatment, decide when to suggest a return visit.",
          "Noor de Wit",
          "Colour formula · 6.3",
          "Follow up in 6 weeks",
        ],
        [
          "Detailing",
          "A history for every car",
          "Attach inspection notes and before photos to the quote. Reserve the bay and allow for the coating to cure.",
          "Coupé · Graphite",
          "Coating · Bay 02",
          "Curing until 16:00",
        ],
        [
          "Coaching",
          "From intake to training plan",
          "Save a goal at intake, book from a session pack and review progress together.",
          "Mila · Strength",
          "6 of 10 sessions",
          "Review on 28 May",
        ],
        [
          "Driving school",
          "A future industry",
          "A possible future setup for driving schools. Schedule instructor and car together, record each learner’s progress and track remaining lessons.",
          "Sam · Driving lesson",
          "Instructor Jo · Car 01",
          "7 lessons left",
        ],
      ];
  const [name, title, copy, ...rows] = data[index];
  const image = trades[concepts[index]];
  const labels = (
    nl
      ? [
          ["Kleur", "Planning"],
          ["Werkplek", "Oplevering"],
          ["Pakket", "Voortgang"],
          ["Rooster", "Pakket"],
        ]
      : [
          ["Colour", "Schedule"],
          ["Bay", "Delivery"],
          ["Pack", "Progress"],
          ["Schedule", "Pack"],
        ]
  )[index];
  return (
    <section className="rail pad-lab explore" data-product="core">
      <p className="eyebrow mono">
        <span />
        Core · {nl ? "Branches" : "Industries"}
      </p>
      <h2>{nl ? "Eén basis, een eigen werkwijze." : "One platform, different ways to work."}</h2>
      <Choices
        items={data.map((r) => r[0])}
        label={nl ? "Branche" : "Industry"}
        index={index}
        onSelect={set}
      />
      <div className="module-view industry-lens" key={name}>
        <div>
          <h3>{title}</h3>
          <p className="intro">{copy}</p>
        </div>
        <figure>
          <div className="inspector">
            {image ? (
              <Image
                className="lens-detail"
                src={image}
                alt=""
                sizes="(max-width:860px) 80vw, 35vw"
                placeholder="blur"
              />
            ) : (
              <div className="lesson-progress" aria-hidden="true">
                {Array.from({ length: 20 }, (_, i) => (
                  <i key={i} />
                ))}
              </div>
            )}
            <div className="report-heading">
              <ProductMark id="core" />
              <h4>{rows[0]}</h4>
            </div>
            <div className="module-list">
              {rows.slice(1).map((text, i) => (
                <div key={text}>
                  <span>{labels[i]}</span>
                  <b>{text}</b>
                </div>
              ))}
            </div>
          </div>
          <figcaption className="mono">
            {nl ? "Toekomstbeeld · Fictieve gegevens" : "Future concept · Illustrative data"}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
