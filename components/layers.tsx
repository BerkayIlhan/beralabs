"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { products } from "@/lib/site";

// Each plate uses the same isometric face, centred on (0, 0). The side wall
// and its reflection share a profile so their seams stay aligned at any size.
const face =
  "M-200 -8L-17 -94Q0 -102 17 -94L200 -8Q217 0 200 8L17 94Q0 102 -17 94L-200 8Q-217 0 -200 -8Z";
const edge = "M-208.5 0Q-208.5 4 -200 8L-17 94Q0 102 17 94L200 8Q208.5 4 208.5 0";
const wall = edge + "v13Q208.5 17 200 21L17 107Q0 115 -17 107L-200 21Q-208.5 17 -208.5 13Z";

function Materials() {
  return (
    <defs>
      <linearGradient id="websites-surface" x2=".95" y2=".6">
        <stop stopColor="#e9b18a" />
        <stop offset=".29" stopColor="#a96342" />
        <stop offset=".68" stopColor="#68301e" />
        <stop offset="1" stopColor="#b46238" />
      </linearGradient>
      <linearGradient id="core-surface" x2="1" y2=".28">
        <stop stopColor="#f8f2e7" />
        <stop offset=".27" stopColor="#c9bbad" />
        <stop offset=".69" stopColor="#a79687" />
        <stop offset="1" stopColor="#f5eee3" />
      </linearGradient>
      <linearGradient id="pulse-surface" x2=".87" y2=".7">
        <stop stopColor="#615751" />
        <stop offset=".52" stopColor="#211f1f" />
        <stop offset="1" stopColor="#393433" />
      </linearGradient>
      <linearGradient id="plate-sheen" x1=".2" y1=".1" x2=".8" y2=".9">
        <stop stopColor="#fff6e5" stopOpacity=".24" />
        <stop offset=".23" stopColor="#fff6e5" stopOpacity=".03" />
        <stop offset=".66" stopColor="#fff6e5" stopOpacity="0" />
        <stop offset=".94" stopColor="#ffe4cf" stopOpacity=".14" />
        <stop offset="1" stopColor="#ffe4cf" stopOpacity="0" />
      </linearGradient>
      <linearGradient id="reflection">
        <stop stopColor="#fff" stopOpacity=".56" />
        <stop offset=".02" stopOpacity=".4" />
        <stop offset=".08" stopColor="#fff" stopOpacity=".16" />
        <stop offset=".14" stopOpacity=".22" />
        <stop offset=".44" stopOpacity=".42" />
        <stop offset=".476" stopColor="#fff" stopOpacity=".48" />
        <stop offset=".49" stopColor="#fff" stopOpacity=".04" />
        <stop offset=".506" stopOpacity=".38" />
        <stop offset=".532" stopColor="#fff" stopOpacity=".25" />
        <stop offset=".6" stopOpacity=".22" />
        <stop offset=".9" stopOpacity=".52" />
        <stop offset=".986" stopColor="#fff" stopOpacity=".3" />
        <stop offset="1" stopOpacity=".38" />
      </linearGradient>
      <linearGradient id="rim">
        <stop stopColor="#ffe4c8" />
        <stop offset=".17" stopColor="#ffe4c8" stopOpacity=".25" />
        <stop offset=".52" stopColor="#fff4e6" stopOpacity=".8" />
        <stop offset=".84" stopColor="#ffe4c8" stopOpacity=".28" />
        <stop offset="1" stopColor="#fff4e6" stopOpacity=".9" />
      </linearGradient>
      <radialGradient id="contact-shadow" cy=".35" r=".48">
        <stop stopColor="#170c08" stopOpacity=".82" />
        <stop offset="1" stopColor="#170c08" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="stack-glint">
        <stop stopColor="#fff5df" />
        <stop offset=".14" stopColor="#ffba84" stopOpacity=".95" />
        <stop offset=".49" stopColor="#df6b35" stopOpacity=".34" />
        <stop offset="1" stopColor="#df6b35" stopOpacity="0" />
      </radialGradient>
      <pattern id="plate-grid" width="30" height="30" patternUnits="userSpaceOnUse">
        <path d="M30 0H0V30" stroke="#fff9ef" strokeWidth="1.25" fill="none" />
      </pattern>
    </defs>
  );
}

function Website() {
  return (
    <g transform="matrix(1 -.13 .32 .64 0 0)" fill="none" stroke="#fff2de" strokeWidth="1.7">
      <rect x="-108" y="-68" width="216" height="136" rx="8" fill="#3e110a" fillOpacity=".14" />
      <path d="M-108 -45H108" />
      {[-95, -84, -73].map((x) => (
        <circle key={x} cx={x} cy="-56" r="3" fill="#fff2de" stroke="none" />
      ))}
      <rect x="-95" y="-30" width="100" height="81" rx="4" />
      <circle cx="-32" cy="-10" r="9" />
      <path d="M-95 34L-68 5L-43 30L-25 16L5 41" />
      <path d="M22 -22H91M22 -6H82M22 10H71" strokeWidth="5" strokeLinecap="round" />
      <rect className="book-slot" x="20" y="29" width="45" height="19" rx="3" />
    </g>
  );
}

function Calendar() {
  return (
    <g transform="matrix(1 -.47 1 .47 0 0)">
      <rect
        x="-90"
        y="-90"
        width="180"
        height="180"
        fill="url(#plate-grid)"
        stroke="#fffaf4"
        opacity=".8"
      />
      {[-45, 15, 45].map((y, i) => (
        <g
          key={y}
          transform={`translate(${[-80, -55, -12][i]} ${y})`}
          className={i === 1 ? "new-slot" : undefined}
        >
          <rect y="-3" width={i === 1 ? 76 : 50} height="13" rx="5" fill="#3b241b" opacity=".39" />
          <rect
            y="-7"
            width={i === 1 ? 76 : 50}
            height="12"
            rx="5"
            fill={i === 1 ? "#8f4728" : "#fcf7ed"}
            stroke="#fff7ec"
            strokeWidth=".8"
          />
        </g>
      ))}
    </g>
  );
}

function Analytics() {
  return (
    <>
      <rect
        transform="matrix(1 -.47 1 .47 0 0)"
        x="-90"
        y="-90"
        width="180"
        height="180"
        fill="url(#plate-grid)"
        opacity=".21"
      />
      <path
        className="stack-trend"
        d="M-98 46L-58 31L-33 33L-3 15L22 15L49 -4L78 -1L116 -26"
        stroke="#ffb17a"
        strokeWidth="2.4"
        strokeLinejoin="round"
        fill="none"
        pathLength="1"
      />
      <g className="trend-end" transform="translate(116 -26)">
        <circle r="16" fill="url(#stack-glint)" />
        <circle r="3.1" fill="#fff2d6" />
      </g>
      {[128, 138, 148].map((x) => (
        <circle key={x} cx={x} cy={105 - x * 0.47} r="1.6" fill="#ffc48b" />
      ))}
    </>
  );
}

const layers = [
  {
    id: "websites",
    y: 136,
    side: "#a34e28",
    Artwork: Website,
    point: [127, 6],
    line: "M127 6 171 -40H226",
  },
  {
    id: "core",
    y: 266,
    side: "#d7c6b5",
    Artwork: Calendar,
    point: [-167, 10],
    line: "M-167 10 -210 -33H-258",
  },
  {
    id: "pulse",
    y: 396,
    side: "#363231",
    Artwork: Analytics,
    point: [153, 5],
    line: "M153 5 205 -59H234",
  },
] as const;

export default function Layers({ alt }: { alt: string }) {
  const stack = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = stack.current;
    if (
      !node ||
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    // Start folded only after hydration. The static diagram also works without JS.
    node.classList.add("folded");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio < 0.28) return;
        node.classList.replace("folded", "assembled");
        observer.disconnect();
      },
      { threshold: 0.28 },
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      node.classList.remove("folded", "assembled");
    };
  }, []);

  return (
    <div className="layers">
      <div className="layers-inner" ref={stack} role="group" aria-label={alt}>
        <svg viewBox="0 0 640 540" className="blueprint" fill="none" aria-hidden="true">
          <Materials />
          <g stroke="currentColor" strokeDasharray="4 5">
            <path d="M112 92v377m416-377v377M320 10v522" />
            <path
              d="m32 211 574 267M32 478l574-267M28 326l557 259M55 585l557-259M101 67l497 231M539 67 42 298"
              opacity=".45"
            />
          </g>
          {[
            [112, 92],
            [528, 92],
            [112, 469],
            [528, 469],
            [320, 10],
            [320, 532],
            [35, 326],
            [605, 210],
          ].map(([x, y]) => (
            <path key={x + "-" + y} d={`M${x - 5} ${y}h10m-5-5v10`} stroke="currentColor" />
          ))}
        </svg>
        {layers.map(({ id, y, side, Artwork, point: [px, py], line }) => (
          <Link key={id} href={"#" + id} className={"layer-label " + id}>
            <span className="mono">{products[id].name}</span>
            <svg viewBox="0 0 640 540" aria-hidden="true">
              <g transform={`translate(320 ${y})`}>
                <g className="plate">
                  <path d={wall} fill={side} />
                  <path d={wall} fill="url(#reflection)" opacity={id === "pulse" ? 0.48 : 0.86} />
                  <path d={face} fill={`url(#${id}-surface)`} />
                  {id !== "websites" && <path d={face} fill="url(#contact-shadow)" />}
                  <path d={face} fill="url(#plate-sheen)" />
                  <Artwork />
                  <path d={face} stroke="url(#rim)" fill="none" opacity={id === "pulse" ? 0.52 : 1} />
                  <path
                    d={edge}
                    stroke="url(#rim)"
                    transform="translate(0 13)"
                    fill="none"
                    opacity=".38"
                  />
                  <path
                    className="plate-light"
                    d={edge}
                    stroke="#ffce9d"
                    strokeWidth="1.8"
                    pathLength="1"
                    fill="none"
                  />
                </g>
                <path d={line} fill="none" stroke="currentColor" />
                <circle cx={px} cy={py} r="12" fill="url(#stack-glint)" />
                <circle cx={px} cy={py} r="4.3" fill="currentColor" stroke={side} strokeWidth="1.4" />
              </g>
            </svg>
          </Link>
        ))}
      </div>
    </div>
  );
}
