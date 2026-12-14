"use client";
import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import type { HomeCopy } from "@/lib/home/nl";
import { Eyebrow } from "../identity";

export function FAQ({ t }: { t: HomeCopy["faq"] }) {
  const [active, setActive] = useState<number | null>(null);
  return (
    <section className="rail lab-faq" id="faq">
      <div>
        <Eyebrow>{t.label}</Eyebrow>
        <h2>{t.title}</h2>
      </div>
      <div>
        {t.items.map(({ q, a }, i) => (
          <div className="question" key={q}>
            <h3>
              <button
                aria-controls={"answer-" + i}
                aria-expanded={active === i}
                onClick={() => setActive(active === i ? null : i)}
              >
                {q}
                {active === i ? <Minus size={19} /> : <Plus size={19} />}
              </button>
            </h3>
            <p id={"answer-" + i} hidden={active !== i}>
              {a}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
