import type { GameLook } from "@/content/games";

/** Every scene is drawn on a frame of this size and cropped, never squeezed, to the box it stands in. */
const frame = { width: 360, height: 720 } as const;
const ink = "#17131F";

const islandOutline =
  "M-120 14 C-132 -40 -84 -78 -34 -70 C2 -100 74 -92 96 -46 C140 -30 136 34 92 48 C62 86 6 66 -20 74 C-70 88 -112 62 -120 14 Z";

const islands = [
  { x: 176, y: 350, size: 1.5, turn: -12 },
  { x: 50, y: 110, size: 0.8, turn: 40 },
  { x: 310, y: 610, size: 0.95, turn: 160 },
  { x: 330, y: 150, size: 0.5, turn: 80 },
  { x: 46, y: 590, size: 0.55, turn: 10 },
] as const;

const flags = [
  { x: 110, y: 372 },
  { x: 232, y: 346 },
] as const;

const ripples = [
  { x: 20, y: 232 },
  { x: 226, y: 214 },
  { x: 250, y: 500 },
  { x: 60, y: 486 },
  { x: 130, y: 664 },
  { x: 190, y: 60 },
] as const;

function SeaScene() {
  return (
    <>
      <rect {...frame} fill="#1C8FB0" />
      {islands.map(({ x, y, size, turn }) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${turn}) scale(${size})`}>
          <g transform="scale(1.16)">
            <path className="scene-tide" d={islandOutline} fill="#3FB3CC" />
          </g>
          <path d={islandOutline} fill="#FFE7A6" />
          <path d={islandOutline} transform="scale(0.8)" fill="#5DBB63" />
        </g>
      ))}
      <g transform="translate(176 350) rotate(-12) scale(1.2)">
        <path d="M-30 -70 C2 -100 74 -92 96 -46 C140 -30 136 34 92 48 L20 10 Z" fill="#F2643D" />
        <path d="M-120 14 C-132 -40 -84 -78 -30 -70 L20 10 L-20 74 C-70 88 -112 62 -120 14 Z" fill="#3C9A55" />
      </g>
      {flags.map(({ x, y }) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <path d="M0 0 v-54" stroke={ink} strokeWidth="5" strokeLinecap="round" />
          <path d="M2 -54 l36 12 l-36 13 Z" fill="#FFFFFF" />
        </g>
      ))}
      {ripples.map(({ x, y }) => (
        <path
          key={`${x}-${y}`}
          className="scene-ripple"
          d={`M${x} ${y} q12 -14 24 0 t24 0 t24 0`}
          fill="none"
          stroke="#BFEAF2"
          strokeWidth="5"
          strokeLinecap="round"
        />
      ))}
    </>
  );
}

type Bay = "empty" | "tarp" | "orange" | "blue" | "violet" | "yellow" | "white";

const carColours: Record<Exclude<Bay, "empty" | "tarp">, string> = {
  orange: "#F2643D",
  blue: "#5CC4E0",
  violet: "#B79BFF",
  yellow: "#FFC531",
  white: "#FFFFFF",
};

const lot: readonly (readonly Bay[])[] = [
  ["orange", "empty", "blue", "violet"],
  ["yellow", "empty", "orange", "white"],
  ["empty", "blue", "tarp", "yellow"],
  ["tarp", "violet", "orange", "tarp"],
  ["white", "blue", "tarp", "violet"],
];
/** The one car with a free way out: it drives up through the two empty bays above it. */
const leavingCar = { row: 2, column: 1 } as const;
const bayLines = [0, 1, 2, 3, 4] as const;

function Car({ colour, noseUp }: { colour: string; noseUp: boolean }) {
  return (
    <g transform={noseUp ? undefined : "rotate(180 32 56)"}>
      <rect width="64" height="112" rx="18" fill={colour} />
      <path d="M10 40 Q32 26 54 40 L49 55 H15 Z M16 88 H48 L52 98 H12 Z" fill={ink} />
      <path d="M10 8 h7 M47 8 h7" stroke="#FFF6CF" strokeWidth="6" strokeLinecap="round" />
    </g>
  );
}

function Tarp() {
  return (
    <>
      <path d="M4 6 Q32 -6 60 6 L67 106 Q58 120 48 110 Q34 122 20 110 Q8 120 -3 106 Z" fill="#D9D4E6" />
      <path d="M20 12 L16 96 M44 12 L48 96" stroke="#A9A2BE" strokeWidth="5" strokeLinecap="round" />
      <text x="32" y="70" textAnchor="middle" className="scene-question">
        ?
      </text>
    </>
  );
}

function LotScene() {
  return (
    <>
      <rect {...frame} fill="#3B3848" />
      {lot.map((bays, row) => (
        <g key={row} transform={`translate(0 ${row * 144})`}>
          {bayLines.map((line) => (
            <rect key={line} x={line * 88 + 2} y="8" width="4" height="128" fill="#6B6680" />
          ))}
          {bays.map((bay, column) => {
            if (bay === "empty") return null;
            const leaving = row === leavingCar.row && column === leavingCar.column;
            return (
              <g key={column} transform={`translate(${column * 88 + 16} 16)`}>
                <g className={leaving ? "scene-drive" : undefined}>
                  {bay === "tarp" ? <Tarp /> : <Car colour={carColours[bay]} noseUp={(row + column) % 2 === 1} />}
                </g>
              </g>
            );
          })}
        </g>
      ))}
    </>
  );
}

/** Only the games without screenshots have a drawing. */
const scenes: Partial<Record<GameLook, () => React.ReactNode>> = { sea: SeaScene, lot: LotScene };

/** A drawing that stands in for a game's pictures until there are some; the bare panel colour where it has none. */
export function PlaceholderScene({ look }: { look: GameLook }) {
  const Scene = scenes[look];
  if (!Scene) return null;
  return (
    <svg
      viewBox={`0 0 ${frame.width} ${frame.height}`}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className="film-content"
    >
      <Scene />
    </svg>
  );
}
