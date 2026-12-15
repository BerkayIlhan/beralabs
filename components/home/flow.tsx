"use client";

import { FlowMark } from "../identity";
import { useState } from "react";
import Image from "next/image";
import { ArrowDownRight, ChartNoAxesCombined, Focus, Layers, ListChecks, ScanLine } from "lucide-react";
import copper from "@/assets/copper-vertical.webp";
import type { Locale } from "@/lib/home/locales";

// A set of sections through one perspective volume, drawn in the page margins.
export function Framework() {
  return (
    <svg
      className="space-frame"
      aria-hidden="true"
      viewBox="0 0 1600 800"
      preserveAspectRatio="none"
      fill="none"
    >
      <g stroke="currentColor">
        {[1, 0.78, 0.62, 0.49, 0.39, 0.31].map((f) => (
          <rect key={f} x={800 - 800 * f} y={400 - 400 * f} width={1600 * f} height={800 * f} />
        ))}
        <path d="M0 0L552 276M1600 0L1048 276M1600 800L1048 524M0 800L552 524M800 0V276M800 800V524M0 400H552M1600 400H1048" />
        <path
          d="M400 0L676 276M1200 0L924 276M400 800L676 524M1200 800L924 524M0 200L552 338M0 600L552 462M1600 200L1048 338M1600 600L1048 462"
          strokeDasharray="2 6"
        />
      </g>
      <g stroke="currentColor" strokeWidth="1.5" className="landmarks">
        {[
          [176, 88],
          [1424, 88],
          [1424, 712],
          [176, 712],
          [304, 400],
          [1296, 400],
          [800, 152],
          [800, 648],
          [1192, 204],
          [1112, 556],
          [408, 596],
        ].map(([x, y]) => (
          <path key={x + "-" + y} d={`M${x - 6} ${y}h12m-6 -6v12`} />
        ))}
      </g>
    </svg>
  );
}

const stages = {
  nl: [
    [
      "Waarnemen",
      "Pulse ziet dat veel bezoekers van Salon Lune een boeking starten, maar geen tijd kiezen.",
    ],
    [
      "Begrijpen",
      "Flow legt de bezoekersroute naast de agenda in Core. Op mobiel verschijnt de eerste vrije plek pas na drie stappen.",
    ],
    [
      "Adviseren",
      "Flow stelt voor om bij elke behandeling meteen de eerstvolgende vrije tijd te tonen.",
    ],
    [
      "Voorbereiden",
      "Met jouw toestemming zet Flow in Core een nieuwe versie klaar. Pas na jouw goedkeuring start de test.",
    ],
    [
      "Meten",
      "Pulse vergelijkt hoeveel bezoekers in beide versies een afspraak afronden. Jij kiest welke versie blijft.",
    ],
  ],
  en: [
    [
      "Observe",
      "Pulse spots a pattern at Salon Lune. Many visitors start a booking but leave before selecting a time.",
    ],
    [
      "Understand",
      "Flow compares the visitor journey with the calendar in Core. On mobile, it takes three steps to see the first available slot.",
    ],
    ["Recommend", "Flow suggests showing the next available time alongside each treatment."],
    [
      "Prepare",
      "With your permission, Flow drafts a new version in Core. The test only starts after you approve it.",
    ],
    [
      "Measure",
      "Pulse compares completed bookings across both versions. You decide which one to keep.",
    ],
  ],
};
const icons = [ScanLine, Focus, Layers, ListChecks, ChartNoAxesCombined];
const tools = ["Pulse", "Flow", "Flow", "Core", "Pulse"];

export function Flow({ locale: l }: { locale: Locale }) {
  const [active, select] = useState(0);
  const nl = l === "nl";
  const steps = stages[l];
  return (
    <section className="flow" id="flow" aria-labelledby="flow-title">
      <Framework />
      <div className="rail">
        <div className="flow-print ticks">
          <div className="flow-intro">
            <div className="product-id">
              <span className="product-name">
                <FlowMark />
                Flow
              </span>
              <span className="mono">{nl ? "In ontwikkeling" : "In development"}</span>
            </div>
            <h2 id="flow-title">
              {nl ? "Jouw bedrijf." : "Your business."}
              <br />
              <em>{nl ? "Een stap vooruit." : "One step ahead."}</em>
            </h2>
            <p className="intro">
              {nl
                ? "Flow verbindt inzichten uit Pulse met je dagelijkse werk in Core. Je AI-assistent ontdekt kansen en bereidt acties voor. Jij bepaalt wat Flow mag zien en geeft akkoord voor elke wijziging."
                : "Flow connects insights from Pulse with your daily work in Core. Your AI assistant spots opportunities and prepares actions. You set the permissions and approve each change."}
            </p>
          </div>
          <div className="flow-plate">
            <Image unoptimized src={copper} alt="" fill />
            <div
              className="flow-path"
              role="group"
              aria-label={nl ? "Van inzicht naar actie" : "From insight to action"}
            >
              {steps.map(([name], i) => {
                const Icon = icons[i];
                return (
                  <button
                    key={name}
                    onClick={() => select(i)}
                    aria-pressed={i === active}
                    aria-controls="flow-example"
                    className="mono"
                  >
                    <span>0{i + 1}</span>
                    {name}
                    <Icon aria-hidden="true" size={16} />
                  </button>
                );
              })}
            </div>
          </div>
          <div className="flow-example" id="flow-example" aria-live="polite" aria-atomic="true">
            <p className="mono">
              <ArrowDownRight size={16} /> {nl ? "Fictief voorbeeld" : "Illustrative example"}　/　0
              {active + 1}　{tools[active]}
            </p>
            <p key={active}>{steps[active][1]}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
