// Groups the DOCX travel rows (HARYANA_TRAVEL.rows) by the national highway
// that links each city to Delhi, for the route map and the "find your route"
// cards. City names must match a travel row's `from` exactly; the test in
// tests/haryana-landing-content.test.ts checks that every row is used once.
//
// The highway codes and direction labels come from the design reference
// (Haryana page.pdf). The reference also shows Rewari (NH 48) and Palwal
// (NH 19); they are left out because the page has no travel text for them.
// No distances or times are added here: each city shows the DOCX route and
// time text.
export const HARYANA_HIGHWAYS = [
  { code: "NH 44", direction: "From the north", cities: ["Sonipat", "Panipat", "Karnal", "Ambala"] },
  { code: "NH 9", direction: "From the west", cities: ["Rohtak / Bahadurgarh", "Hisar"] },
  { code: "NH 48", direction: "From the south-west", cities: ["Gurugram"] },
  { code: "NH 19", direction: "From the south", cities: ["Faridabad"] },
] as const;
