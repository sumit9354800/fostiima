import { BIHAR_TRAVEL } from "@/data/bihar-landing-content";

// Schematic route map for the hero, drawn in the same style as the Haryana
// page's map (src/components/haryana/HaryanaRouteMap.tsx). Only the six
// starting cities of the DOCX travel table (BIHAR_TRAVEL.rows) are drawn, in
// the table's order, and the two ways the table gives for reaching Delhi
// (train or flight). Not to scale and not geographic; no distances or times.
//
// viewBox units. The Bihar cities sit on one line on the right; it runs down
// and across to the Dwarka campus (D).
const D = { x: 70, y: 270 };
const LINE_X = 290;
const FIRST_Y = 40;
const STEP_Y = 36;

const CITIES = BIHAR_TRAVEL.rows.map((row) => row.from);

const LINE = `M${LINE_X} ${FIRST_Y} V${D.y - 30} L${LINE_X - 30} ${D.y} H${D.x}`;

const BADGES = [
  { label: "Train", x: 150, y: D.y + 26 },
  { label: "Flight", x: 205, y: D.y + 26 },
];

const DESCRIPTION = `By train or by flight from ${CITIES.slice(0, -1).join(", ")} and ${
  CITIES[CITIES.length - 1]
} to Delhi, then on to FOSTIIMA, Dwarka Sector 9.`;

export default function BiharRouteMap() {
  return (
    <figure className="mx-auto w-full max-w-[440px]">
      <svg viewBox="0 0 360 336" role="img" aria-labelledby="bihar-map-title bihar-map-desc" className="h-auto w-full">
        <title id="bihar-map-title">Schematic map of routes from Bihar cities to FOSTIIMA, Dwarka Sector 9</title>
        <desc id="bihar-map-desc">{DESCRIPTION}</desc>

        <path
          d={LINE}
          fill="none"
          stroke="#5b80c8"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {BADGES.map((badge) => (
          <g key={badge.label}>
            <rect x={badge.x - 23} y={badge.y - 9} width="46" height="19" rx="3" fill="#f4c542" />
            <text x={badge.x} y={badge.y + 4} textAnchor="middle" fontSize="12" fontWeight="700" fill="#071a38">
              {badge.label}
            </text>
          </g>
        ))}

        {CITIES.map((city, index) => {
          const y = FIRST_Y + STEP_Y * index;
          return (
            <g key={city}>
              <circle cx={LINE_X} cy={y} r="6" fill="#071a38" stroke="#ffffff" strokeWidth="2.5" />
              <text x={LINE_X - 14} y={y + 5} textAnchor="end" fontSize="16" fontWeight="600" fill="#ffffff">
                {city}
              </text>
            </g>
          );
        })}

        <circle cx={D.x} cy={D.y} r="16" fill="#c31e3b" fillOpacity="0.3" />
        <circle cx={D.x} cy={D.y} r="9" fill="#c31e3b" stroke="#ffffff" strokeWidth="3" />
        <text x={D.x} y={D.y - 26} textAnchor="middle" fontSize="16" fontWeight="800" fill="#f4c542">
          FOSTIIMA
        </text>
        <text x={D.x} y={D.y + 38} textAnchor="middle" fontSize="14" fill="#ffffff" fillOpacity="0.8">
          Dwarka Sec 9
        </text>
      </svg>
      <figcaption className="mt-2 text-center text-xs text-white/50">Schematic, not to scale</figcaption>
    </figure>
  );
}
