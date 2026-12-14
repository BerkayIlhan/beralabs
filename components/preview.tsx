"use client";
import { useState } from "react";
import { ArrowRight, ArrowDownRight, Layers3, Phone, CalendarDays } from "lucide-react";
import Image from "next/image";
import { trades } from "@/lib/photos";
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

function ListView({ view, brand = false }: { view: Module; brand?: boolean }) {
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
  const [index, set] = useState(0);
  const nl = l === "nl",
    modules = coreModules[l];
  const items = [
    nl ? "Overzicht" : "Overview",
    t.software.day,
    modules[1].label,
    modules[2].label,
    modules[4].label,
  ];
  const view = modules[[0, 3, 1, 2, 4][index]];
  return (
    <div className="core-desk desk" data-product="core">
      <div className="desk-bar">
        <ProductMark id="core" />
        <b>Salon Lune</b>
        <span>{t.software.date}</span>
        <i>SL</i>
      </div>
      <Choices label={nl ? "Werkruimte" : "Workspace"} items={items} index={index} onSelect={set} />
      <div className="desk-body" key={index}>
        {index === 1 ? (
          <Schedule t={t.software} />
        ) : index === 0 ? (
          <>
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
              <button onClick={() => set(1)} aria-label={t.software.day}>
                <ArrowRight size={17} />
              </button>
            </div>
            <div className="desk-event">
              <Layers3 size={20} />
              <span>
                <b>{nl ? "Zomercampagne" : "Summer campaign"}</b>
                <small>{nl ? "Website en e-mail · Concept" : "Website and email · Draft"}</small>
              </span>
              <button onClick={() => set(4)} aria-label={modules[4].label}>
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
                <button aria-label={modules[2].label} onClick={() => set(3)}>
                  <ArrowRight size={17} />
                </button>
              </div>
            )}
          </>
        ) : (
          <>
            <h3>{view.example}</h3>
            <ListView view={view} brand={index === 2} />
          </>
        )}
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
  const views = pulseViews[l];
  const items = [t.software.analysis, ...views.map((v) => v.label)];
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
        ) : (
          <>
            <div className="report-heading">
              <h3>{views[index - 1].example}</h3>
              <small>{t.software.periods[0]}</small>
            </div>
            <PulseData view={views[index - 1]} index={index - 1} locale={l} />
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

export function Soundprint() {
  return (
    <div className="soundprint" aria-hidden="true">
      {Array.from({ length: 98 }, (_, i) => {
        const peak = [
          0.15, 0.42, 0.18, 0.78, 0.62, 0.97, 0.36, 0.15, 0.23, 0.55, 0.37, 0.83, 0.26, 0.41, 0.13,
        ][Math.floor(i / 7)];
        return (
          <i
            key={i}
            style={{
              height:
                Math.round(4 + peak * (52 + 44 * Math.abs(Math.sin(i * 2.08) * Math.cos(i * 0.29)))) +
                "%",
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
    <div className="call-desk desk" data-product="voice-ai">
      <div className="desk-bar">
        <Phone size={15} />
        <b>Salon Lune</b>
        <span>{nl ? "Voorbeeldgesprek" : "Sample call"}</span>
      </div>
      <Soundprint />
      <Choices
        label={nl ? "Gesprek" : "Call"}
        items={calls[l].map((c) => c.label)}
        index={index}
        onSelect={set}
      />
      <div className="call-lines" key={index} aria-live="polite">
        {view.lines.map((line, i) => (
          <div key={line}>
            <b>{i % 2 ? (nl ? "Beller" : "Caller") : "Voice AI"}</b>
            <span>{line}</span>
          </div>
        ))}
        <div className="call-result">
          <ArrowDownRight size={17} /> {index === 2 ? "Voice AI" : "Core"}　·　{view.result}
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
