"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { ArrowLeft, ArrowRight, Check, CalendarDays } from "lucide-react";
import type { HomeCopy } from "@/lib/home/nl";
import type { Locale } from "@/lib/home/locales";
import { Eyebrow } from "../identity";
import { Search, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { trades } from "@/lib/photos";
import { calls } from "@/lib/products";
import { WebsiteConcept } from "./portfolio";
import { Schedule, appointments } from "./software";
import "./story.css";

function RecordView({ t, locale: l, index }: { t: HomeCopy; locale: Locale; index: number }) {
  const nl = l === "nl";
  const title =
    index === 0
      ? nl
        ? "Kapper in de buurt"
        : "Hairdresser near me"
      : index === 2
        ? t.sites.salon.services
        : index === 5
          ? "Noor de Wit"
          : nl
            ? "Vervolg voorstellen"
            : "Suggest follow-up";
  return (
    <div className="salon-book journey-record">
      {index === 0 ? (
        <>
          <div>
            <Search size={18} />
            {title}
          </div>
          <section className="search-hit">
            <Image
              src={trades.salon}
              alt={t.sectors.salon.alt}
              width={110}
              height={128}
              placeholder="blur"
            />
            <div>
              <strong>Salon Lune</strong>
              <small>{nl ? "Kapsalon · In de buurt" : "Hair salon · Nearby"}</small>
            </div>
          </section>
          <p>{t.sites.salon.note}</p>
        </>
      ) : (
        <>
          <strong>{title}</strong>
          {index === 2 ? (
            t.software.treatments.map((treatment, i) => (
              <div key={treatment}>
                <b>{treatment}</b>
                <span>€ {[55, 145, 30][i]}</span>
              </div>
            ))
          ) : index === 5 ? (
            <>
              <div>{t.software.date}</div>
              <div>{t.software.treatments[0]}</div>
              <div>{t.software.notes[0]}</div>
            </>
          ) : (
            <>
              <div>
                <b>Flow</b> → Core
              </div>
              <div>Noor de Wit</div>
              <div>{nl ? "Laatste bezoek · 6 weken geleden" : "Last visit · 6 weeks ago"}</div>
              <div>{nl ? "Geen volgende afspraak" : "No upcoming booking"}</div>
            </>
          )}
          <p>
            <ArrowUpRight size={16} />
            {index === 2
              ? "Salon Lune"
              : index === 5
                ? "Core"
                : nl
                  ? "Concept ter goedkeuring"
                  : "Draft for approval"}
          </p>
        </>
      )}
    </div>
  );
}
function Booking({ t, locale: l }: { t: HomeCopy; locale: Locale }) {
  const [voice, setVoice] = useState(false);
  const sample = calls[l][0];
  const client = appointments[0];
  return (
    <div className="salon-book book-route">
      <nav aria-label={l === "nl" ? "Boekingswijze" : "Booking method"}>
        <button aria-pressed={!voice} onClick={() => setVoice(false)}>
          Website
        </button>
        <button aria-pressed={voice} onClick={() => setVoice(true)}>
          Echo
        </button>
      </nav>
      {voice ? (
        <section aria-live="polite">
          <small>Salon Lune · Echo</small>
          <p>{sample.lines[1]}</p>
          <p>{sample.lines[2]}</p>
          <b>{sample.result}</b>
        </section>
      ) : (
        <>
          <div>
            <b>{t.software.treatments[0]}</b>
            <span>{client.duration} min</span>
          </div>
          <div>
            <CalendarDays size={17} />
            {t.software.date}
          </div>
          <div>
            <span>{t.journey.time}</span>
            <b>{client.time}</b>
          </div>
          <p>
            <Check size={18} />
            {t.journey.confirmation}
          </p>
        </>
      )}
    </div>
  );
}

function Sources({ t, locale }: { t: HomeCopy; locale: Locale }) {
  const counts = [37, 17, 9];
  return (
    <div className="sample-ui report-sources">
      <div className="ui-head">
        {t.software.from}
        <small>{t.software.periods[0]}</small>
      </div>
      <div className="booking-share">
        <strong>63</strong>
        {t.software.bookings.toLocaleLowerCase(locale)}
      </div>
      {[t.software.source, "Instagram", t.software.direct].map((label, i) => (
        <div className="source-row" key={label}>
          <span>{label}</span>
          <div>
            <i style={{ width: (100 * counts[i]) / 63 + "%" }} />
          </div>
          <b>{counts[i]}</b>
        </div>
      ))}
      <div className="popular">
        {t.software.popular}
        <b>{t.software.treatments[0]}</b>
      </div>
    </div>
  );
}

export function SalonStory({ t, locale }: { t: HomeCopy; locale: Locale }) {
  const [index, setIndex] = useState(0);
  const group = useRef<HTMLDivElement>(null);
  const { steps } = t.journey;
  const move = (next: number) => setIndex((next + steps.length) % steps.length);
  function handleKey(event: KeyboardEvent<HTMLButtonElement>, i: number) {
    const positions: Record<string, number> = {
      ArrowDown: i + 1,
      ArrowRight: i + 1,
      ArrowUp: i - 1,
      ArrowLeft: i - 1,
      Home: 0,
      End: steps.length - 1,
    };
    if (!Object.hasOwn(positions, event.key)) return;
    event.preventDefault();
    const next = (positions[event.key] + steps.length) % steps.length;
    setIndex(next);
    group.current?.querySelectorAll("button")[next]?.focus();
  }
  return (
    <section className="salon-story lab-day">
      <div className="rail">
        <Eyebrow>{t.journey.label}</Eyebrow>
        <h2>{t.journey.title}</h2>
        <p className="story-note">{t.journey.sample}</p>
        <div className="story-grid">
          <div ref={group} className="story-steps" role="group" aria-label={t.journey.control}>
            {steps.map((step, i) => (
              <div key={step.label} className={index === i ? "selected" : ""}>
                <button
                  onClick={() => setIndex(i)}
                  aria-pressed={index === i}
                  onKeyDown={(e) => handleKey(e, i)}
                >
                  <span className="mono">0{i + 1}</span> <span className="step-name">{step.label}</span>
                </button>
                <div className="step-content" aria-hidden={index !== i}>
                  <strong>{step.label}</strong>
                  <p>{step.text}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="story-preview">
            <div className="story-frame" data-view={index}>
              <div key={index} className="story-screen">
                {[0, 2, 5, 7].includes(index) && <RecordView t={t} locale={locale} index={index} />}
                {index === 1 && <WebsiteConcept id="salon" t={t.sites} />}
                {index === 3 && <Booking t={t} locale={locale} />}
                {index === 4 && <Schedule t={t.software} story />}
                {index === 6 && <Sources t={t} locale={locale} />}
              </div>
            </div>
            <div className="story-controls">
              <span aria-live="polite" aria-atomic="true" className="mono">
                0{index + 1} / 0{steps.length}　·　{steps[index].label}
                <span className="sr-only"> {steps[index].text}</span>
              </span>
              <button aria-label={t.journey.previous} onClick={() => move(index - 1)}>
                <ArrowLeft size={17} />
              </button>
              <button aria-label={t.journey.next} onClick={() => move(index + 1)}>
                <ArrowRight size={17} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
