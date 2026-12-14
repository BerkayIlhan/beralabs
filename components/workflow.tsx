"use client";
import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { Eyebrow, ProductMark } from "./identity";
import type { Locale } from "@/lib/home/locales";
import "./workflow.css";

export function Opportunity({ locale: l, pulse = false }: { locale: Locale; pulse?: boolean }) {
  const nl = l === "nl";
  const [step, set] = useState(0);
  const phases = nl ? ["Signaal", "Advies", "Concept"] : ["Signal", "Recommendation", "Draft"];
  const info = pulse
    ? nl
      ? [
          [
            "Pulse · Boekingen",
            "180 bezoekers begonnen met boeken. 63 maakten de afspraak af. Vooral op mobiel stopt het proces bij de tijdkeuze.",
          ],
          [
            "Pulse Intelligence",
            "Laat de eerstvolgende vrije tijd al bij de behandeling zien. Vergelijk daarna het aantal afgeronde boekingen per apparaat.",
          ],
          [
            "Core · Website",
            "Voeg een beschikbare tijd toe onder ‘Knippen & stylen’. Controleer de mobiele weergave voor publicatie.",
          ],
        ]
      : [
          [
            "Pulse · Bookings",
            "180 visitors started a booking. 63 finished it. On mobile, most exits happen when choosing a time.",
          ],
          [
            "Pulse Intelligence",
            "Show the first available slot beside the treatment. Then compare completed bookings by device.",
          ],
          [
            "Core · Website",
            "Add an available time below ‘Cut & style’. Review the mobile layout before publishing.",
          ],
        ]
    : nl
      ? [
          [
            "Pulse → Core",
            "Noor komt meestal na zes weken terug. Er staat nog geen afspraak en Lina heeft donderdag een plek vrij.",
          ],
          [
            "Core · Persoonlijke assistent",
            "Noor wil herinneringen ontvangen. Stel haar donderdag om 09.00 uur voor en laat haar zelf de afspraak bevestigen.",
          ],
          [
            "Core · Conceptbericht",
            "Hoi Noor, donderdag om 09.00 uur heeft Lina nog een plekje vrij om je haar te knippen. Past dat voor jou?",
          ],
        ]
      : [
          [
            "Pulse → Core",
            "Noor usually returns after six weeks. She hasn’t booked again and Lina has a free slot on Thursday.",
          ],
          [
            "Core · Personal assistant",
            "Noor opted into reminders. Suggest Thursday at 09:00 and let her confirm the booking herself.",
          ],
          [
            "Core · Message draft",
            "Hi Noor, Lina has an opening for a cut on Thursday at 09:00. Would that work for you?",
          ],
        ];
  return (
    <section className="intelligence" data-product={pulse ? "pulse" : "core"}>
      <div className="rail pad-lab split-lab">
        <div>
          <Eyebrow>
            {pulse ? "Pulse Intelligence" : nl ? "AI-assistent in Core" : "Core AI assistant"}
          </Eyebrow>
          <h2 className="display">
            {pulse
              ? nl
                ? "Wat kun je morgen verbeteren?"
                : "What could you improve tomorrow?"
              : nl
                ? "Een assistent die vooruitkijkt."
                : "An assistant that plans ahead."}
          </h2>
          <p className="intro">
            {pulse
              ? nl
                ? "Pulse moet opvallende veranderingen, gemiste kansen en minder geboekte diensten herkennen. Prognoses en adviezen helpen je klanten te behouden en herhaalwerk te automatiseren."
                : "Pulse is designed to flag unusual changes, missed opportunities and underperforming services. Forecasts and recommendations could help retain customers and automate follow-ups."
              : nl
                ? "We ontwikkelen een assistent die verbanden legt tussen je actieve modules. Hij kan zelf een kans opmerken en een actie voorbereiden. Jij bepaalt vooraf wat hij mag uitvoeren."
                : "Our planned assistant draws on your active modules to spot an opportunity and prepare a next step. You decide which actions it has permission to carry out."}
          </p>
        </div>
        <div className="insight">
          <div className="insight-rail">
            {phases.map((label, i) => (
              <button key={label} aria-pressed={step === i} onClick={() => set(i)}>
                0{i + 1}　{label}
              </button>
            ))}
          </div>
          <div key={step} aria-live="polite">
            <ProductMark id={pulse && step !== 2 ? "pulse" : "core"} />
            <b>{info[step][0]}</b>
            <p>{info[step][1]}</p>
          </div>
          <button className="text-link" onClick={() => set((step + 1) % 3)}>
            {step === 2 ? (nl ? "Opnieuw bekijken" : "Replay") : phases[step + 1]}{" "}
            {step === 2 ? <Check size={17} /> : <ArrowRight size={17} />}
          </button>
          <small>
            {nl
              ? "Fictief voorbeeld · Er wordt niets verstuurd of gepubliceerd."
              : "Illustration only · Nothing is sent or published."}
          </small>
        </div>
      </div>
    </section>
  );
}
