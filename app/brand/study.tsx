"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  ArrowUp,
  ArrowLeft,
  ArrowRight,
  Moon,
  Sun,
  Menu,
  Download,
} from "lucide-react";
import { Wordmark, Eyebrow } from "@/components/identity";
import { Logo, type Artwork, type Direction } from "./marks";

const ids = [0, 1, 2, 3, 4, 5] as const;
const concepts = [
  [
    "Refined Original",
    "De open B behoudt de drie herkenbare banen. De kleinere helling, ruimere openingen en lichtere rondingen brengen rust in het silhouet. Het compacte woordmerk houdt de aansluiting met de huidige website.",
    "Three open strokes preserve the familiar B. A gentler slope, wider openings and lighter curves soften the silhouette. The compact lettering keeps a clear link to the current identity.",
  ],
  [
    "Editorial Monogram",
    "De dunne schreven en de schuine verbinding tussen de twee rondingen geven de B het karakter van een uitgeversmerk. Het cursieve woordmerk pakt de beweging van de koppen op. Op klein formaat krijgt het monogram extra gewicht.",
    "Fine serifs and a sloping join give the B the character of a publisher’s imprint. The italic lettering echoes the headlines. A heavier small-size drawing keeps the monogram legible.",
  ],
  [
    "Luxury Tech",
    "De losse stam van de B wordt door twee gelijke openingen van de bogen gescheiden. Die precisie komt terug in de ruime spatiëring van de kapitalen. De horizontale vorm vraagt iets meer ruimte in de navigatie.",
    "Two precise gaps separate the stem from the curves. Widely spaced capitals carry that rhythm into the name. The horizontal signature needs a little more room in the navigation.",
  ],
  [
    "Editorial Wordmark",
    "De naam staat op zichzelf. Smalle schreven, ronde eindpunten en een oranje punt sluiten aan op de typografie van de homepage. De oorspronkelijke B blijft het losse teken voor tabbladen en apps.",
    "The name stands on its own. Fine serifs, rounded terminals and an orange full stop echo the homepage typography. The original B remains the secondary mark for tabs and apps.",
  ],
  [
    "Custom Modern Wordmark",
    "De diagonale insnede in de B keert terug in de eerste letter van de naam. Een open e en een enkelvoudige a geven het woordmerk een eigen ritme dat ook in een compacte navigatie goed leesbaar blijft.",
    "The diagonal cut in the symbol reappears in the first letter of the name. An open e and single-storey a give the wordmark a distinct rhythm that holds up at navigation size.",
  ],
  [
    "Hybrid Identity",
    "De schuine sneden in het beeldmerk verwijzen naar de oorspronkelijke B. De zachte schreven en brede onderkast geven de naam een rustiger karakter. Het teken kan zelfstandig naast een productnaam staan.",
    "Angled cuts recall the original B. Softly bracketed serifs and broad lowercase letters give the name a quieter presence. The mark can also stand on its own beside a product name.",
  ],
] as const;
const number = (id: Direction) => "0" + (id + 1);
const sizes = [104, 93, 118, 78, 108, 100];
const target = (id: Direction) => "#concept-" + number(id);

function saveArt(art: SVGSVGElement, id: Direction, kind: Artwork, dark: boolean) {
  const copy = art.cloneNode(true) as SVGSVGElement;
  copy.setAttribute("color", dark ? "#ffffff" : "#171715");
  copy.removeAttribute("aria-hidden");
  copy.setAttribute("aria-label", "Bera — " + concepts[id][0]);
  copy.setAttribute("role", "img");
  const file = new Blob([new XMLSerializer().serializeToString(copy)], { type: "image/svg+xml" });
  const link = document.createElement("a");
  link.download = `bera-${number(id)}-${kind}-${dark ? "white" : "black"}.svg`;
  link.href = URL.createObjectURL(file);
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

// A stylesheet inside this same-origin preview affects only this frame. The original
// header, hero, fonts, breakpoints and live homepage route stay untouched.
function SitePreview({ id, en }: { id: Direction; en: boolean }) {
  const [original, setOriginal] = useState(false);
  const [loaded, setLoaded] = useState(0);
  const frame = useRef<HTMLIFrameElement>(null);
  const source = useRef<HTMLSpanElement>(null);
  const t = (nl: string, english: string) => (en ? english : nl);
  useEffect(() => {
    const doc = frame.current?.contentDocument;
    const art = source.current?.querySelector("svg");
    if (!doc || !art || original || !loaded) return;
    const clone = art.cloneNode(true) as SVGSVGElement;
    clone.setAttribute("color", "#171715");
    const uri = encodeURIComponent(new XMLSerializer().serializeToString(clone));
    const style = doc.createElement("style");
    style.textContent = `
     .lab-header .wordmark {
       width:${sizes[id] / 32}em; height:1.15em;
       color:transparent;overflow:hidden;
       background:url("data:image/svg+xml,${uri}") left center / contain no-repeat;
     }
     .lab-header .wordmark svg {display:none}
    `;
    doc.head.appendChild(style);
    return () => style.remove();
  }, [id, original, loaded]);
  return (
    <section className="proof" id="homepage">
      <div className="study-row proof-top rail">
        <h3>{t("Op de homepage", "On the homepage")}</h3>
        <div className="dual">
          <button aria-pressed={original} onClick={() => setOriginal(true)}>
            {t("Huidig", "Current")}
          </button>
          <button aria-pressed={!original} onClick={() => setOriginal(false)}>
            Concept {number(id)}
          </button>
        </div>
      </div>
      <span ref={source} hidden>
        <Logo id={id} />
      </span>
      <div className="mirror" inert>
        <iframe
          ref={frame}
          title={t("Voorbeeld van de homepage", "Homepage preview")}
          src={en ? "/en" : "/"}
          tabIndex={-1}
          loading="lazy"
          onLoad={() => setLoaded((n) => n + 1)}
        />
      </div>
    </section>
  );
}

function Applications({ id, en }: { id: Direction; en: boolean }) {
  const t = (nl: string, english: string) => (en ? english : nl);
  const [product, pickProduct] = useState("Core");
  return (
    <>
      <div className="applications">
        <div>
          <p className="mono">Favicon · 16 / 32 px</p>
          <div className="app-content favicon-test">
            {[16, 32].map((px) => (
              <span style={{ width: px, height: px }} key={px}>
                <Logo kind="symbol" small id={id} />
              </span>
            ))}
          </div>
        </div>
        <div>
          <p className="mono">{t("App-icoon", "App icon")}</p>
          <div className="app-content icons-test">
            <span>
              <Logo kind="symbol" id={id} />
            </span>
            <span>
              <Logo kind="symbol" id={id} />
            </span>
          </div>
        </div>
        <div>
          <p className="mono">{t("Compacte navigatie", "Compact navigation")}</p>
          <div className="app-content nav-test">
            <span style={{ width: sizes[id] * 0.78 }}>
              <Logo id={id} />
            </span>
            <span>
              {t("Contact", "Contact")} <Menu size={17} strokeWidth={1.6} />
            </span>
          </div>
        </div>
      </div>
      <div className="family">
        <p className="mono">{t("Productfamilie", "Product family")}</p>
        <div aria-live="polite" className="family-design">
          <span>
            <Logo id={id} kind="symbol" />
          </span>
          <span>{product}</span>
        </div>
        <div role="group" aria-label={t("Productnaam", "Product name")}>
          {["Core", "Pulse", "Flow", "Echo", "Forge"].map((label) => (
            <button key={label} onClick={() => pickProduct(label)} aria-pressed={product === label}>
              {label}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}

export default function Study() {
  const [id, choose] = useState<Direction>(0);
  const [en, language] = useState(false);
  const [dark, reverse] = useState(false);
  const [kind, display] = useState<Artwork>("lockup");
  const specimen = useRef<HTMLDivElement>(null);
  const t = (nl: string, english: string) => (en ? english : nl);
  const full = (v: Direction) => (v === 3 ? t("Woordmerk", "Wordmark") : t("Logo", "Lockup"));
  const title = (k: Artwork) =>
    k === "symbol"
      ? t("Beeldmerk", "Symbol")
      : k === "word"
        ? t("Woordmerk", "Wordmark")
        : t("Logo", "Lockup");
  const slide = (n: number) => ids[(id + n + 6) % 6];
  useEffect(() => {
    function read() {
      const page = ids.find((v) => location.hash === target(v));
      if (page !== undefined) choose(page);
    }
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);
  function select(v: Direction) {
    choose(v);
    history.replaceState(null, "", target(v));
  }
  function download(k: Artwork) {
    const svg = specimen.current?.querySelector<SVGSVGElement>(`[data-art="${k}"] > svg`);
    if (svg) saveArt(svg, id, k, dark);
  }
  return (
    <main className="study-book" lang={en ? "en" : "nl"} id="overview">
      <div className="study-row rail study-head">
        <Wordmark href="/" label="Bera Labs" />
        <div>
          <div className="dual lang-pick">
            <button lang="nl" aria-pressed={!en} onClick={() => language(false)}>
              NL
            </button>
            <button lang="en" aria-pressed={en} onClick={() => language(true)}>
              EN
            </button>
          </div>
          <a href={en ? "/en" : "/"}>
            {t("Naar website", "Visit website")} <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
      <div className="rail study-row study-title">
        <div>
          <Eyebrow>{t("Bera Labs · Identiteitsstudie", "Bera Labs · Identity study")}</Eyebrow>
          <h1 className="display">
            {t("Zes keer ", "Six takes on ")}
            <em>Bera</em>
            <span className="period">.</span>
          </h1>
        </div>
        <div className="filters">
          <div className="dual" role="group" aria-label={t("Weergave", "View")}>
            {(["lockup", "symbol", "word"] as const).map((k) => (
              <button key={k} aria-pressed={kind === k} onClick={() => display(k)}>
                {title(k)}
              </button>
            ))}
          </div>
          <button
            className="swap"
            aria-pressed={dark}
            aria-label={t("Donkere ondergrond", "Dark background")}
            onClick={() => reverse(!dark)}
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </div>
      <section
        className="rail concept-index ticks"
        aria-label={t("Alle ontwerpen", "All concepts")}
        data-reverse={dark}
        data-kind={kind}
      >
        {ids.map((v) => (
          <button
            key={v}
            onClick={() => {
              select(v);
              specimen.current?.focus({ preventScroll: true });
              specimen.current?.scrollIntoView({ block: "start" });
            }}
            aria-label={number(v) + " · " + concepts[v][0]}
            aria-pressed={v === id}
          >
            <div className="plate-id mono">
              {number(v)}
              <ArrowDownRight size={17} />
            </div>
            <div className="plate-drawing" data-id={v}>
              <Logo id={v} kind={kind} />
            </div>
            <span className="plate-name">{concepts[v][0]}</span>
          </button>
        ))}
      </section>
      <div className="rail study-row study-note">
        <span>
          {t("Kies een ontwerp om het in gebruik te zien.", "Choose a design to see it in context.")}
        </span>
        <span className="mono">Bera Labs　/　01–06</span>
      </div>
      <div ref={specimen} className="specimen" tabIndex={-1}>
        {ids.map((v) => (
          <span className="concept-anchor" key={v} id={target(v).slice(1)} />
        ))}
        <div className="chooser">
          <div className="rail study-row">
            <button
              className="sheet-name"
              onClick={() => document.getElementById("overview")?.scrollIntoView()}
            >
              <ArrowUp size={15} />
              <span>{t("Overzicht", "Overview")}</span>
            </button>
            <div className="paging" role="group" aria-label={t("Kies een ontwerp", "Choose a concept")}>
              <button aria-label={t("Vorige", "Previous")} onClick={() => select(slide(-1))}>
                <ArrowLeft size={17} />
              </button>
              {ids.map((v) => (
                <button
                  key={v}
                  aria-pressed={v === id}
                  aria-label={concepts[v][0]}
                  onClick={() => select(v)}
                >
                  {number(v)}
                </button>
              ))}
              <button aria-label={t("Volgende", "Next")} onClick={() => select(slide(1))}>
                <ArrowRight size={17} />
              </button>
            </div>
            <a href="#homepage">
              {t("Homepage", "Homepage")} <ArrowDownRight size={16} />
            </a>
          </div>
        </div>
        <div className="rail">
          <div className="study-row narrative" aria-live="polite" aria-atomic="true">
            <div>
              <Eyebrow>
                {t("Richting ", "Direction ")}
                {number(id)}
              </Eyebrow>
              <h2 className="display">
                {concepts[id][0]}
                <span className="period">.</span>
              </h2>
            </div>
            <p>{concepts[id][en ? 2 : 1]}</p>
          </div>
          <div className="diptych ticks">
            {[false, true].map((night) => (
              <figure key={String(night)} data-reverse={night}>
                <figcaption className="mono">
                  {night ? t("Wit op zwart", "White on black") : t("Zwart op papier", "Black on paper")}
                </figcaption>
                <div className="separates">
                  <div data-art="symbol">
                    <Logo id={id} kind="symbol" />
                  </div>
                  <div data-art="word">
                    <Logo id={id} kind="word" />
                  </div>
                </div>
                <div data-art="lockup">
                  <Logo id={id} />
                </div>
              </figure>
            ))}
          </div>
          <div className="study-row downloads">
            <div className="dual">
              <button aria-pressed={!dark} onClick={() => reverse(false)}>
                {t("Zwart", "Black")}
              </button>
              <button aria-pressed={dark} onClick={() => reverse(true)}>
                {t("Wit", "White")}
              </button>
            </div>
            <div>
              {(["symbol", "word", "lockup"] as const)
                .filter((k) => !(id === 3 && k === "lockup"))
                .map((k) => (
                  <button key={k} onClick={() => download(k)}>
                    <Download size={15} />
                    {k === "lockup" ? full(id) : title(k)} <span className="mono">SVG</span>
                  </button>
                ))}
            </div>
          </div>
          <Applications id={id} en={en} />
          <div className="folio ticks">
            <div className="mono">
              <span>Bera Labs</span>
              <span>Design　/　Engineering</span>
              <span>№ {number(id)}</span>
            </div>
            <div className="folio-logo">
              <Logo id={id} />
            </div>
            <div className="folio-bottom">
              <p className="display">
                {t("Een sterkere website.", "A stronger website.")}
                <br />
                <em>{t("Een slimmer bedrijf.", "A smarter business.")}</em>
              </p>
              <span className="mono">{concepts[id][0]}</span>
            </div>
          </div>
        </div>
        <SitePreview id={id} en={en} />
        <div className="rail study-row sheet-end">
          <a href="#overview">
            <ArrowUp size={16} />
            {t("Alle ontwerpen", "All concepts")}
          </a>
          <button
            onClick={() => {
              select(slide(1));
              specimen.current?.scrollIntoView();
            }}
          >
            {concepts[slide(1)][0]} <ArrowRight size={17} />
          </button>
        </div>
      </div>
    </main>
  );
}
