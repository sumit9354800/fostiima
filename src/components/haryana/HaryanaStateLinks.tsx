import Link from "next/link";

import { PAGE_X } from "@/components/haryana/haryana-layout";
import { isRoutePublic } from "@/config/local-only-routes";
import { BIHAR_PATH } from "@/data/bihar-landing-content";
import { HARYANA_PATH } from "@/data/haryana-landing-content";

// State pages that exist on the site. A state is listed only if its page is
// public in this build (isRoutePublic), so the local-only Haryana and Bihar
// pages are never linked from a production build. No other state page
// exists yet; the design reference's other states are placeholders.
const STATE_PAGES = [
  { name: "Haryana", href: HARYANA_PATH },
  { name: "Bihar", href: BIHAR_PATH },
];

// The design reference's "Coming from another state?" pills (Haryana
// page.pdf, page 3). The label is the reference's wording.
export default function HaryanaStateLinks() {
  const states = STATE_PAGES.filter((state) => isRoutePublic(state.href));
  if (states.length < 2) return null;

  return (
    <nav aria-labelledby="haryana-state-links" className={`border-t border-slate-200 bg-white py-10 ${PAGE_X}`}>
      <div className="mx-auto flex max-w-7xl flex-col gap-5 md:flex-row md:items-center md:gap-10">
        <p id="haryana-state-links" className="text-lg font-bold text-[#172f59]">
          Coming from another state?
        </p>
        <ul className="flex flex-wrap gap-3">
          {states.map((state) => {
            const isCurrent = state.href === HARYANA_PATH;

            return (
              <li key={state.href}>
                <Link
                  href={state.href}
                  aria-current={isCurrent ? "page" : undefined}
                  className={`inline-flex h-10 items-center rounded-full border px-5 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#123b79] focus-visible:ring-offset-2 ${
                    isCurrent
                      ? "border-[#123b79] bg-[#123b79] text-white"
                      : "border-slate-300 bg-white text-[#172f59] hover:border-[#123b79] hover:text-[#123b79]"
                  }`}
                >
                  {state.name}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
