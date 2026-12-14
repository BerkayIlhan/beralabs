import Link from "next/link";
import Image from "next/image";
import layers from "@/assets/layers.png";
import { products, type ProductId } from "@/lib/site";

// Transparent hit areas match the visible faces in the illustration.
const labels: { id: ProductId; line: string; point: [number, number]; face: string }[] = [
  {
    id: "websites",
    line: "M440 147 491 96H546",
    point: [440, 147],
    face: "320,50 526,145 526,163 320,256 114,163 114,145",
  },
  {
    id: "core",
    line: "M153 275 111 233H62",
    point: [153, 275],
    face: "206,209 320,258 434,209 526,255 526,278 320,370 114,278 114,255",
  },
  {
    id: "pulse",
    line: "M456 385 504 337H554",
    point: [456, 385],
    face: "206,323 320,373 434,323 526,371 526,392 320,490 114,392 114,371",
  },
];

export default function Layers({ alt }: { alt: string }) {
  return (
    <div className="layers">
      <div className="layers-inner">
        <svg viewBox="0 0 640 540" className="blueprint" fill="none" aria-hidden="true">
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
        <Image
          src={layers}
          alt={alt}
          sizes="(max-width: 760px) 74vw, (max-width: 1600px) 35vw, 560px"
        />
        {labels.map(({ id, line, point: [x, y], face }) => (
          <Link key={id} href={"#" + id} className={"layer-label " + id}>
            <span className="mono">{products[id].name}</span>
            <svg viewBox="0 0 640 540" aria-hidden="true">
              <polygon points={face} fill="transparent" pointerEvents="fill" />
              <path d={line} fill="none" stroke="currentColor" />
              <circle cx={x} cy={y} r={5} fill="currentColor" stroke="var(--paper)" strokeWidth="1.5" />
            </svg>
          </Link>
        ))}
      </div>
    </div>
  );
}
