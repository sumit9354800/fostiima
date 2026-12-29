import type { StateLandingContent } from "@/components/state-landing/types";

// Schematic route map for the hero, in the style of the Haryana and Bihar maps
// (the original Haryana map, BiharRouteMap.tsx). It draws only what the page's own
// content gives it: the starting cities of its travel table (in table order)
// on one line leading to the Dwarka campus, and the ways of travel named in
// that table as badges. Not to scale and not geographic; no distances or times.
//
// viewBox units. The cities sit on one line on the right; it runs down and
// across to the campus (D).
const D = { x: 70, y: 270 };
const LINE_X = 290;
const FIRST_Y = 40;
// Gap between cities: 36, or less when more cities must fit on the straight
// part of the line (up to D.y - 30), as on the eight-city Haryana map.
const STEP_Y = 36;
const LAST_Y = D.y - 30;
const BADGE_W = 52;
const BADGE_GAP = 8;

export default function StateRouteMap({ id, map }: { id: string; map: StateLandingContent["routeMap"] }) {
  const { cities, modes } = map;
  const step = cities.length > 1 ? Math.min(STEP_Y, (LAST_Y - FIRST_Y) / (cities.length - 1)) : STEP_Y;
  const line = `M${LINE_X} ${FIRST_Y} V${LAST_Y} L${LINE_X - 30} ${D.y} H${D.x}`;
  const badgesStart = 130;

  return (
    <figure className="mx-auto w-full max-w-[440px]">
      <svg viewBox="0 0 360 336" role="img" aria-labelledby={`${id}-map-title ${id}-map-desc`} className="h-auto w-full">
        <title id={`${id}-map-title`}>{map.title}</title>
        <desc id={`${id}-map-desc`}>{map.description}</desc>

        <path d={line} fill="none" stroke="#5b80c8" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />

        {modes.map((mode, index) => {
          const x = badgesStart + index * (BADGE_W + BADGE_GAP);
          return (
            <g key={mode}>
              <rect x={x} y={D.y + 17} width={BADGE_W} height="19" rx="3" fill="#f4c542" />
              <text x={x + BADGE_W / 2} y={D.y + 31} textAnchor="middle" fontSize="12" fontWeight="700" fill="#071a38">
                {mode}
              </text>
            </g>
          );
        })}

        {cities.map((city, index) => {
          const y = FIRST_Y + step * index;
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
