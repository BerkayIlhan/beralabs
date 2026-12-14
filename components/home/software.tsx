"use client";

import { useState } from "react";
import { CalendarDays, ChartNoAxesCombined, Check, ChevronRight } from "lucide-react";
import type { HomeCopy } from "@/lib/home/nl";
import type { Locale } from "@/lib/home/locales";
import "./software.css";

export const appointments = [
  { name: "Noor de Wit", time: "09:00", duration: 45 },
  { name: "Liv Klein", time: "10:00", duration: 90 },
  { name: "Sara Vos", time: "11:45", duration: 30 },
];
type Labels = HomeCopy["software"];

export function Schedule({ t, story = false }: { t: Labels; story?: boolean }) {
  const [index, select] = useState(0);
  const client = appointments[index];
  return (
    <div className="agenda-ui sample-ui">
      <div className="ui-head">
        <CalendarDays size={18} />
        {t.day}
        <small>{t.date}</small>
      </div>
      <div className="times" role="group" aria-label={t.appointment}>
        {appointments.map(({ name, time, duration }, i) => {
          const detail = (
            <>
              <time>{time}</time>
              <b>{name}</b>
              <span>{t.treatments[i]}</span>
              <small>{duration} min</small>
              {story ? <Check size={14} /> : <ChevronRight size={14} />}
            </>
          );
          return story ? (
            <div key={name} data-selected={i === 0}>
              {detail}
            </div>
          ) : (
            <button aria-pressed={i === index} key={name} onClick={() => select(i)}>
              {detail}
            </button>
          );
        })}
      </div>
      <div aria-live="polite">
        <div key={index} className="client-note">
          <span>
            {client.name
              .split(" ")
              .map((word) => word[0])
              .join("")}
          </span>
          <div>
            <b>{client.name}</b> <small>{index === 0 ? t.new : t.returning}</small>
            <p>{t.notes[index]}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

const reports = [
  { bookings: 63, values: [63, 72, 56, 87, 98, 80, 74, 108, 90, 82, 103, 127, 99, 121] },
  { bookings: 84, values: [85, 96, 79, 105, 82, 114, 94, 146, 123, 89, 101, 128, 116, 142] },
];
export function Report({ t, locale }: { t: Labels; locale: Locale }) {
  const [index, set] = useState(0);
  const { bookings, values } = reports[index];
  const visits = values.reduce((sum, value) => sum + value, 0);
  const points = values.map((value, i) => [i * 32, 150 - value].join(",")).join(" ");
  const fmt = new Intl.NumberFormat(locale === "nl" ? "nl-NL" : "en-GB", { maximumFractionDigits: 1 });
  return (
    <div className="report-ui sample-ui">
      <div className="ui-head">
        <ChartNoAxesCombined size={18} />
        {t.analysis}
        <select
          aria-label={t.period}
          value={index}
          onChange={(event) => set(Number(event.target.value))}
        >
          {t.periods.map((period, i) => (
            <option value={i} key={period}>
              {period}
            </option>
          ))}
        </select>
      </div>
      <dl aria-live="polite">
        <div>
          <dt>{t.visits}</dt>
          <dd>{fmt.format(visits)}</dd>
        </div>
        <div>
          <dt>{t.bookings}</dt>
          <dd>{bookings}</dd>
        </div>
        <div>
          <dt>{t.conversion}</dt>
          <dd>{fmt.format((100 * bookings) / visits)}%</dd>
        </div>
      </dl>
      <div className="traffic" key={index}>
        <div className="traffic-axis" aria-hidden="true">
          {[150, 100, 50, 0].map((value) => (
            <span key={value}>{value}</span>
          ))}
        </div>
        <svg
          viewBox="0 0 416 150"
          preserveAspectRatio="none"
          role="img"
          aria-label={t.visits + " · " + t.periods[index] + " · " + values.join(", ")}
        >
          <polygon points={"0,150 " + points + " 416,150"} fill="currentColor" opacity=".09" />
          <polyline
            points={points}
            stroke="currentColor"
            strokeLinejoin="round"
            fill="none"
            strokeWidth="2.5"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <span
          className="traffic-point"
          style={{ bottom: (100 * values[values.length - 1]) / 150 + "%" }}
        />
      </div>
      <div className="traffic-days">
        {[1, 4, 7, 10, 14].map((day) => (
          <span key={day}>
            {day + index * 14} {t.month}
          </span>
        ))}
      </div>
    </div>
  );
}
