import { HARYANA_HIGHWAYS } from "@/components/haryana/haryana-highways";

// Schematic route map for the hero, after the design reference: the four
// highways from Haryana meeting at the Dwarka campus. Only cities that have
// travel text on the page are drawn. Not to scale; no distances or times.
//
// viewBox units. Dwarka (campus) sits at D; lines run at 0/45/90 degrees.
const D = { x: 215, y: 250 };

type Stop = { name: string; x: number; y: number; label: { x: number; y: number; anchor: "start" | "middle" | "end" } };

const STOPS: Stop[] = [
  { name: "Ambala", x: 180, y: 40, label: { x: 193, y: 45, anchor: "start" } },
  { name: "Karnal", x: 180, y: 95, label: { x: 193, y: 100, anchor: "start" } },
  { name: "Panipat", x: 180, y: 150, label: { x: 193, y: 155, anchor: "start" } },
  { name: "Sonipat", x: 215, y: 205, label: { x: 228, y: 210, anchor: "start" } },
  { name: "Hisar", x: 35, y: 200, label: { x: 35, y: 186, anchor: "middle" } },
  { name: "Rohtak", x: 105, y: 200, label: { x: 105, y: 186, anchor: "middle" } },
  { name: "Bahadurgarh", x: 165, y: 200, label: { x: 170, y: 222, anchor: "end" } },
  { name: "Gurugram", x: 175, y: 290, label: { x: 162, y: 295, anchor: "end" } },
  { name: "Faridabad", x: 255, y: 290, label: { x: 268, y: 295, anchor: "start" } },
];

const LINES = [
  "M180 40 V170 L215 205 V250", // NH 44
  "M35 200 H165 L215 250", // NH 9
  "M215 250 L175 290", // NH 48
  "M215 250 L255 290", // NH 19
];

const BADGES = [
  { code: "NH 44", x: 128, y: 40 },
  { code: "NH 9", x: 35, y: 220 },
  { code: "NH 48", x: 130, y: 316 },
  { code: "NH 19", x: 255, y: 316 },
];

const DESCRIPTION = `${HARYANA_HIGHWAYS.map(
  (highway) => `${highway.code}: ${highway.cities.join(", ")}`,
).join(". ")}. All four lead to FOSTIIMA, Dwarka Sector 9.`;

export default function HaryanaRouteMap() {
  return (
    <figure className="mx-auto w-full max-w-[440px]">
      <svg
        viewBox="0 0 360 336"
        role="img"
        aria-labelledby="haryana-map-title haryana-map-desc"
        className="h-auto w-full"
      >
        <title id="haryana-map-title">Schematic map of highways from Haryana to FOSTIIMA, Dwarka Sector 9</title>
        <desc id="haryana-map-desc">{DESCRIPTION}</desc>

        <g fill="none" stroke="#5b80c8" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
          {LINES.map((d) => (
            <path key={d} d={d} />
          ))}
        </g>

        {BADGES.map((badge) => (
          <g key={badge.code}>
            <rect x={badge.x - 23} y={badge.y - 9} width="46" height="19" rx="3" fill="#f4c542" />
            <text
              x={badge.x}
              y={badge.y + 4}
              textAnchor="middle"
              fontSize="12"
              fontWeight="700"
              fill="#071a38"
            >
              {badge.code}
            </text>
          </g>
        ))}

        {STOPS.map((stop) => (
          <g key={stop.name}>
            <circle cx={stop.x} cy={stop.y} r="6" fill="#071a38" stroke="#ffffff" strokeWidth="2.5" />
            <text
              x={stop.label.x}
              y={stop.label.y}
              textAnchor={stop.label.anchor}
              fontSize="16"
              fontWeight="600"
              fill="#ffffff"
            >
              {stop.name}
            </text>
          </g>
        ))}

        <circle cx={D.x} cy={D.y} r="16" fill="#c31e3b" fillOpacity="0.3" />
        <circle cx={D.x} cy={D.y} r="9" fill="#c31e3b" stroke="#ffffff" strokeWidth="3" />
        <text x="240" y="240" fontSize="16" fontWeight="800" fill="#f4c542">
          FOSTIIMA
        </text>
        <text x="240" y="262" fontSize="14" fill="#ffffff" fillOpacity="0.8">
          Dwarka Sec 9
        </text>
      </svg>
      <figcaption className="mt-2 text-center text-xs text-white/50">Schematic, not to scale</figcaption>
    </figure>
  );
}
