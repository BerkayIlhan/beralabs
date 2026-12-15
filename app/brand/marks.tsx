import { BrandMark } from "@/components/identity";

// All outlines share a 100-unit cap height. Rounded letters overshoot the baseline.
// The small masters open the counters and thicken fine strokes below navbar size.
const marks = [
  {
    width: 102,
    path: "M20 0H73C91 0 101 9 101 22C101 35 93 44 81 48C92 51 98 58 98 69C98 87 82 100 59 100H0L4 81H59C69 81 76 76 76 68C76 62 71 59 63 59H8.5L12.5 40H65C73 40 79 35 79 28C79 22 75 19 67 19H16Z",
  },
  {
    width: 76,
    path: "M0 0H34C59 0 70 9 70 23C70 36 58 44 43 46C65 47 76 57 76 72C76 90 61 100 37 100H0V97C9 96 12 94 12 85V15C12 6 9 4 0 3Z M28 4V48L37 44C49 39 53 34 53 23C53 10 46 3 35 3C32 3 30 3.5 28 4Z M28 53V88C28 95 30 97 38 97C51 97 58 88 58 73C58 55 48 46 36 50Z",
    small:
      "M0 0H36C59 0 71 9 71 24C71 35 64 42 53 46C68 49 76 58 76 72C76 90 62 100 38 100H0V93L10 90V10L0 7Z M30 9V45L38 42C47 39 52 34 52 24C52 13 45 9 36 9Z M30 55V88Q30 92 37 92C50 92 56 85 56 72C56 56 46 50 38 52Z",
  },
  {
    width: 89,
    path: "M0 0H53C71 0 83 11 83 26C83 36 78 43 69 48C81 51 89 60 89 72C89 88 76 100 58 100H0V89H57C69 89 76 82 76 72C76 62 68 55 56 55H29V44H52C63 44 70 37 70 27C70 17 63 11 52 11H0Z M0 20H13V80H0Z",
    small:
      "M0 0H54C72 0 84 11 84 26Q84 40 71 48Q89 55 89 72C89 88 76 100 57 100H0V86H55C66 86 72 81 72 72C72 63 66 57 55 57H31V43H51C61 43 67 37 67 28S61 14 51 14H0Z M0 24H16V76H0Z",
  },
  { width: 115, path: "" }, // The editorial signature is paired with the original B.
  {
    width: 89,
    path: "M0 0H51C71 0 83 11 83 26C83 36 78 43 69 47C82 51 89 60 89 72C89 89 76 100 54 100H0V59L20 39V82H52C63 82 68 78 68 70C68 63 63 59 52 59H30L48 41C57 41 62 37 62 29C62 22 57 18 48 18H0Z",
  },
  {
    width: 94,
    path: "M18 0H57C80 0 94 9 94 25C94 41 79 49 58 50C77 52 86 60 86 72C86 90 69 100 43 100H0L19 80H42C55 80 63 75 63 66C63 59 57 55 45 55H29L42 44H48C62 44 71 39 71 30C71 23 65 20 54 20H0Z M0 31L22 31V63L0 86Z",
  },
] as const;

export type Direction = 0 | 1 | 2 | 3 | 4 | 5;
export type Artwork = "symbol" | "word" | "lockup";
type Drawing = { width: number; paths: [number, string][]; slant?: number; dot?: number };

// Refined Original — compact grotesk, angled e terminal, two-storey a.
const grotesk: Drawing = {
  width: 266,
  paths: [
    [
      0,
      "M0 0H39C59 0 70 10 70 26C70 36 64 44 54 47C67 49 74 58 74 71C74 89 61 100 40 100H0Z M17 14V41H37C47 41 53 36 53 27S47 14 37 14Z M17 55V86H39C51 86 57 80 57 70C57 61 50 55 38 55Z",
    ],
    [
      79,
      "M68 68H16C17 81 24 89 36 89C45 89 51 85 54 78L68 82C63 95 52 102 35 102C13 102 0 86 0 64C0 42 14 26 35 26C57 26 69 42 68 68Z M16 57H52C51 46 45 39 35 39S18 46 16 57Z",
    ],
    [156, "M0 28H16V41C21 30 29 25 43 27V43C27 41 16 47 16 65V100H0Z"],
    [
      202,
      "M3 47C6 33 17 26 34 26C54 26 63 35 63 51V100H48V90C43 98 35 102 24 102C9 102 0 94 0 81C0 67 10 60 28 57L47 54V51C47 43 43 39 33 39C24 39 19 43 18 50Z M47 65L31 68C21 70 16 73 16 80C16 86 21 90 29 90C40 90 47 83 47 73Z",
    ],
  ],
};

// Editorial Monogram — cut terminals, a narrow foot and a slight forward lean.
const cursive: Drawing = {
  width: 249,
  slant: -10,
  paths: [
    [0, marks[1].path],
    [
      78,
      "M49 81Q38 102 21 102C8 102 0 92 0 77C0 52 17 29 37 29C47 29 53 34 53 42C53 56 37 63 15 67C12 83 16 93 26 93Q37 93 47 79Z M16 63C33 60 41 51 41 40Q41 32 36 32C28 32 20 44 16 63Z",
    ],
    [
      140,
      "M0 100L5 49C6 40 4 39 -3 47L-5 45Q5 29 14 29C21 29 21 36 18 54C25 37 32 29 40 29C47 29 49 35 47 41C45 48 38 50 34 45L31 41C25 46 20 58 17 70L14 100Z",
    ],
    [
      192,
      "M51 31L46 83C45 93 48 93 55 84L57 86C51 96 45 102 38 102Q29 102 32 84C26 96 19 102 12 102C2 102 -4 92 -3 78C-1 52 17 29 33 29Q39 29 43 34L49 30Z M39 41C39 35 37 32 33 32C23 32 11 57 11 79Q11 93 17 93C25 93 35 74 37 55Z",
    ],
  ],
};

// Luxury Tech — open tracking and precise, low-contrast capitals.
const capitals: Drawing = {
  width: 355,
  paths: [
    [
      0,
      "M0 0H38C58 0 70 9 70 25Q70 42 53 47C67 49 75 59 75 72C75 90 62 100 41 100H0Z M11 9V43H37C51 43 59 37 59 26C59 15 51 9 37 9Z M11 52V91H40C56 91 64 84 64 72C64 59 55 52 39 52Z",
    ],
    [95, "M0 0H65V9H11V43H60V52H11V91H66V100H0Z"],
    [
      181,
      "M0 0H40C61 0 73 12 73 30C73 46 64 56 48 59L77 100H64L36 60H11V100H0Z M11 9V51H39C54 51 62 43 62 30S54 9 39 9Z",
    ],
    [263, "M0 100L40 0H52L92 100H80L69 72H22L11 100Z M26 63H66L46 11Z"],
  ],
};

// Editorial Wordmark — asymmetric bowls, flat beaks, round punctuation.
const roman: Drawing = {
  width: 264,
  dot: 255,
  paths: [
    [
      0,
      "M0 0H35C58 0 68 9 68 23C68 36 59 44 43 47C63 49 73 58 73 73C73 90 60 100 37 100H0V97L10 96V4L0 3Z M25 3V46H33C46 46 52 38 52 24C52 10 46 3 34 3Z M25 49V96L35 97C49 97 56 89 56 73C56 57 48 49 33 49Z",
    ],
    [
      77,
      "M54 81C50 95 41 102 28 102C11 102 0 89 0 68C0 47 12 31 30 31C46 31 55 42 54 61H14V64C14 84 21 94 33 94Q45 94 51 80Z M14 58H40C40 42 37 34 29 34S15 43 14 58Z",
    ],
    [
      134,
      "M0 100V97L8 96V40L0 39V37L21 31V48C25 37 32 31 39 31C45 31 49 35 49 40C49 45 46 48 41 48C35 48 35 40 32 40C29 40 22 49 22 58V96L33 97V100Z",
    ],
    [
      181,
      "M60 92Q56 102 47 102C40 102 36 98 35 91Q28 102 16 102C6 102 0 95 0 85C0 71 9 67 35 58V49C35 39 32 34 24 34C17 34 13 37 13 41C13 44 17 46 17 50C17 54 14 57 10 57C5 57 2 54 2 49C2 39 13 31 27 31C43 31 49 38 49 51V89C49 96 53 97 58 91Z M35 61C19 68 14 72 14 82C14 90 17 95 23 95Q30 95 35 87Z",
    ],
  ],
};

// Modern Wordmark — wide apertures and repeated diagonal cuts.
const modern: Drawing = {
  width: 291,
  paths: [
    [
      0,
      "M0 0H44C65 0 75 10 75 26C75 36 69 44 60 47C72 50 80 58 80 72C80 89 67 100 46 100H0Z M19 16V84H44C55 84 61 79 61 70C61 62 55 57 44 57H24L36 42H42C51 42 56 37 56 29C56 20 50 16 41 16Z",
    ],
    [
      85,
      "M74 69H18Q21 87 39 87Q51 87 57 78L71 85Q60 102 38 102C16 102 0 86 0 64C0 42 16 26 38 26C61 26 76 43 74 69Z M18 56H56Q53 41 38 41Q22 41 18 56Z",
    ],
    [167, "M0 28H18V41C24 30 33 25 47 27V45C28 43 18 50 18 68V100H0Z"],
    [
      214,
      "M76 28V100H58V90C52 98 44 102 33 102C14 102 0 85 0 64S14 26 34 26C44 26 53 30 58 38V28Z M58 64C58 51 50 42 38 42S18 51 18 64C18 76 26 86 38 86S58 77 58 64Z",
    ],
  ],
};

// Hybrid — bracketed serifs meet a broad, softly squared lowercase.
const hybrid: Drawing = {
  width: 263,
  paths: [
    [
      0,
      "M0 0H40C61 0 71 9 71 24C71 36 63 45 49 47C68 49 76 59 76 73C76 91 62 100 41 100H0V96C7 95 9 94 9 87V13C9 6 7 5 0 4Z M26 6V45H37C49 45 54 38 54 25C54 12 48 5 36 5Z M26 50V86Q26 95 38 95C51 95 58 87 58 73C58 57 51 50 37 50Z",
    ],
    [
      80,
      "M62 81Q54 102 33 102Q0 102 0 66C0 45 14 28 34 28Q63 28 62 61H16C16 82 24 93 39 93Q51 93 59 79Z M16 56H46Q46 33 33 33Q19 33 16 56Z",
    ],
    [
      146,
      "M0 100V96Q8 95 8 88V47Q8 40 0 39V36L22 28L23 45C29 33 36 28 43 28Q52 28 52 37Q52 46 44 46C38 46 38 41 34 41Q29 41 24 53V88Q24 95 36 96V100Z",
    ],
    [
      198,
      "M65 94V97Q59 102 52 102Q41 102 39 91Q31 102 18 102C7 102 0 95 0 84C0 68 15 63 39 57V51C39 38 35 33 27 33Q17 33 17 44Q17 54 9 54C4 54 2 51 2 46C2 36 15 28 30 28C47 28 55 36 55 51V86Q55 96 65 94Z M39 62C22 66 16 71 16 81Q16 94 26 94Q33 94 39 86Z",
    ],
  ],
};

const words = [grotesk, cursive, capitals, roman, modern, hybrid];
const scale = [1.04, 1.27, 1.26, 1, 1.05, 1.16];
const gap = [27, 30, 38, 0, 33, 30];

function SymbolPath({ id, small }: { id: Direction; small: boolean }) {
  const shape = marks[id];
  if (id === 3)
    return (
      <g transform="translate(0 -3.33) scale(3.33333)">
        <BrandMark />
      </g>
    );
  return <path fillRule="evenodd" d={small && "small" in shape ? shape.small : shape.path} />;
}

export function Logo({
  id,
  kind = "lockup",
  small = false,
}: {
  id: Direction;
  kind?: Artwork;
  small?: boolean;
}) {
  const word = words[id],
    single = kind === "symbol";
  const paired = kind === "lockup" && id !== 3;
  const factor = paired ? scale[id] : 1;
  const start = paired ? marks[id].width * factor + gap[id] : 0;
  const slant = word.slant ?? 0;
  const lean = slant ? 18 : 0;
  const w = single ? marks[id].width : start + word.width + lean;
  const h = factor * 100;
  const top = (h - 100) / 2;
  return (
    <svg
      data-logo={kind}
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`-2 -3 ${w + 4} ${h + 7}`}
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      {(single || paired) && (
        <g transform={`scale(${factor})`}>
          <SymbolPath id={id} small={small} />
        </g>
      )}
      {!single && (
        <g transform={`translate(${start + lean} ${top}) skewX(${slant})`} fillRule="evenodd">
          {word.paths.map(([x, d]) => (
            <path key={x} transform={`translate(${x} 0)`} d={d} />
          ))}
          {word.dot && <circle cx={word.dot} cy="94" r="7.5" fill="#ff601e" />}
        </g>
      )}
    </svg>
  );
}
