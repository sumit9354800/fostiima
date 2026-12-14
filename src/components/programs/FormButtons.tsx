"use client";

import { openSiteForm, type SiteFormKey } from "@/lib/open-form";

/** A button that opens one of the site's popup forms, or a link (e.g. WhatsApp). */
export type PageButton =
  | { readonly label: string; readonly form: SiteFormKey }
  | { readonly label: string; readonly href: string };

const PRIMARY =
  "inline-flex items-center bg-[#d61f3c] px-6 py-3 text-sm font-bold uppercase tracking-wide text-white transition hover:bg-[#b91934] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#061b3a] focus-visible:ring-offset-2";
const SECONDARY =
  "inline-flex items-center border border-[#061b3a] bg-white px-6 py-3 text-sm font-bold uppercase tracking-wide text-[#061b3a] transition hover:bg-[#061b3a] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d61f3c] focus-visible:ring-offset-2";

/**
 * Buttons that open the site's existing Apply / Call Back / Brochure popups.
 * The first button is primary (filled), like the page's existing CTA.
 */
export default function FormButtons({
  buttons,
  className = "",
  center = false,
}: {
  buttons: readonly PageButton[];
  className?: string;
  center?: boolean;
}) {
  return (
    <div className={`flex flex-wrap gap-3 ${center ? "justify-center" : ""} ${className}`}>
      {buttons.map((button, index) =>
        "href" in button ? (
          <a
            key={button.label}
            href={button.href}
            target="_blank"
            rel="noopener noreferrer"
            className={index === 0 ? PRIMARY : SECONDARY}
          >
            {button.label}
          </a>
        ) : (
          <button
            key={button.label}
            type="button"
            onClick={() => openSiteForm(button.form)}
            className={index === 0 ? PRIMARY : SECONDARY}
          >
            {button.label}
          </button>
        ),
      )}
    </div>
  );
}
