// Layout constants for the Haryana landing page only (the Bihar page keeps
// using HaryanaUi's SECTION_WHITE / SECTION_TINT, which are not changed).
//
// The site's floating action bar (src/components/floating/FloatingActions.tsx)
// is fixed at right-4 / sm:right-5 with 48 px buttons. Measured in the
// browser, it covers the last ~66 px of the viewport on phones and ~78 px from
// sm up. The right padding (76 px, then 84 px) keeps the page text clear of
// it at every width; from sm up both sides match so the content stays centred.
export const PAGE_X = "pl-5 pr-[4.75rem] sm:px-[5.25rem]";

const SECTION_Y = "py-16 lg:py-24";

export const HY_WHITE = `relative overflow-hidden bg-white ${PAGE_X} ${SECTION_Y}`;
export const HY_TINT = `relative overflow-hidden bg-[#f5f8fc] ${PAGE_X} ${SECTION_Y}`;
export const HY_NAVY = `relative isolate overflow-hidden bg-[#071a38] text-white ${PAGE_X} ${SECTION_Y}`;

/** Yellow highway badge ("NH 44"), as in the reference design. */
export const HIGHWAY_BADGE =
  "inline-flex items-center rounded bg-[#f4c542] px-2 py-0.5 text-xs font-bold tracking-wide text-[#071a38]";
