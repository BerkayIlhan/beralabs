import { ArrowDownRight } from "lucide-react";
import { products, type ProductId } from "@/lib/site";
import type { HomeCopy } from "@/lib/home/nl";
import Layers from "../layers";
import { Eyebrow, FlowMark, ProductMark } from "../identity";
import "./ecosystem.css";

// The Websites link is the front plane. Every section recedes towards (354, 145).
function Perspective() {
  return (
    <svg
      className="eco-space"
      aria-hidden="true"
      viewBox="-840 -170 1680 1020"
      preserveAspectRatio="none"
      fill="none"
    >
      <defs>
        <linearGradient id="eco-edge" gradientUnits="userSpaceOnUse" x1="0" x2="110">
          <stop stopColor="#ffba8d" stopOpacity="0" />
          <stop offset=".68" stopColor="#ffd5b5" />
          <stop offset="1" stopColor="#ffba8d" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="eco-light">
          <stop stopColor="#ffddc6" />
          <stop offset=".15" stopColor="#ffad77" stopOpacity=".6" />
          <stop offset="1" stopColor="#d77139" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g stroke="currentColor">
        <path opacity=".6" d="M-960 0H960M-960 340H960M0 -340V1020M480 -340V1020" />
        <path opacity=".69" d="M-708 -290L329 135M-708 730L329 159M732 -290L363 135M732 730L363 159" />
        <path
          opacity=".55"
          d="M-180 -340V1020M-405 -340V1020M-695 -340V1020M544 -340V1020M625 -340V1020M728 -340V1020M-960 -94H960M-960 439H960M-960 563H960M-960 723H960"
        />
        <path
          opacity=".45"
          d="M-695 -340V-94L-405 0V340L-695 439V1020M-180 -94L0 0M-180 439L0 340M544 -94L480 0M544 439L480 340M625 563L544 439M728 723L625 563M-695 439L-960 529"
        />
        {[0.76, 0.56, 0.4, 0.28, 0.19, 0.12, 0.07].map((scale) => (
          <rect
            key={scale}
            x={354 * (1 - scale)}
            y={145 * (1 - scale)}
            width={480 * scale}
            height={340 * scale}
            opacity={scale + 0.1}
          />
        ))}
        <path
          opacity=".6"
          d="M85 -340V35H450V-340M85 293V857M450 293V857M450 35H960M450 293H960M-405 35H85M-405 293H85"
        />
      </g>
      <g className="eco-edges" stroke="url(#eco-edge)">
        <path d="M0 0H110" transform="translate(-79 0)" />
        <path d="M0 0H110" transform="translate(280 340)" />
        <path d="M0 0H110" transform="translate(476 334) rotate(57)" />
        <path d="M0 0H120" transform="translate(0 56) rotate(90)" />
        <path d="M0 0H110" transform="translate(85 76) rotate(90)" />
      </g>
      <g fill="#ffe5d4" opacity=".58">
        <circle cx="-180" cy="0" r="1.25" />
        <circle cx="450" cy="35" r="1.1" />
        <circle cx="625" cy="340" r="1.4" />
        <circle cx="-405" cy="340" r="1.6" />
        <circle cx="544" cy="563" r="1.8" />
        <circle cx="-180" cy="563" r="1.45" />
      </g>
      {[
        [0, 0],
        [85, 157],
        [354, 340],
        [516, 396],
      ].map(([x, y]) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <circle r="14" fill="url(#eco-light)" opacity=".63" />
          <circle r="1.8" fill="#ffdec4" />
        </g>
      ))}
    </svg>
  );
}

type Offering = ProductId | "flow";

function OfferingLink({
  id,
  number,
  copy,
}: {
  id: Offering;
  number: string;
  copy: HomeCopy["ecosystem"];
}) {
  return (
    <a className={"eco-link eco-" + id} href={"#" + id}>
      {id === "websites" && <Perspective />}
      <span className="eco-index mono" aria-hidden="true">
        {id === "flow" ? <FlowMark /> : <ProductMark id={id} />}
        {number}
      </span>
      <span className="eco-name">
        {id === "flow" ? "Flow" : products[id].name}
        <ArrowDownRight aria-hidden="true" />
      </span>
      <span className="eco-description">{copy[id]}</span>
    </a>
  );
}

export function Ecosystem({ t }: { t: HomeCopy }) {
  return (
    <section className="ecosystem lab-night" id="solutions" aria-labelledby="eco-title">
      <div className="rail eco-layout">
        <span id="products" aria-hidden="true" />
        <div className="eco-heading">
          <Eyebrow>{t.nav.solutions}</Eyebrow>
          <h2 id="eco-title">{t.intro.title}</h2>
          <p>{t.ecosystem.intro}</p>
        </div>
        <OfferingLink id="websites" number="01" copy={t.ecosystem} />
        <OfferingLink id="core" number="02" copy={t.ecosystem} />
        <OfferingLink id="pulse" number="03" copy={t.ecosystem} />
        <div className="eco-automation">
          <OfferingLink id="echo" number="04" copy={t.ecosystem} />
          <OfferingLink id="flow" number="05" copy={t.ecosystem} />
        </div>
      </div>
    </section>
  );
}

export function BookingLayers({ t }: { t: HomeCopy }) {
  const copy = t.ecosystem;
  return (
    <section className="booking-layers lab-night" aria-labelledby="booking-title">
      <div className="rail">
        <div className="booking-copy">
          <Eyebrow>{t.software.status["in-development"]}</Eyebrow>
          <h2 id="booking-title">{copy.booking}</h2>
          <dl>
            <div>
              <dt>{products.websites.name}</dt>
              <dd>{copy.choose}</dd>
            </div>
            <div>
              <dt>{products.core.name}</dt>
              <dd>{copy.plan}</dd>
            </div>
            <div>
              <dt>{products.pulse.name}</dt>
              <dd>{copy.measure}</dd>
            </div>
          </dl>
        </div>
        <Layers alt={t.intro.alt} />
      </div>
    </section>
  );
}
