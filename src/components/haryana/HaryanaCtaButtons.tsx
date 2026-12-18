"use client";

import { ArrowRight } from "lucide-react";

import type { CtaButton } from "@/data/haryana-landing-content";
import { openSiteForm } from "@/lib/open-form";

// Buttons in the /fostiima-strength hero style. They open the site's existing
// Apply / Call Back / Brochure popups (src/components/floating/FloatingActions.tsx)
// through openSiteForm(), so the forms, validation, CRM and tracking are the
// ones used everywhere else on the site.

const PRIMARY =
  "group inline-flex h-12 items-center justify-center gap-2 bg-[#c31e3b] px-6 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#a81731] focus:outline-none focus:ring-2 focus:ring-[#c31e3b] focus:ring-offset-2";

const SECONDARY_ON_DARK =
  "inline-flex h-12 items-center justify-center gap-2 border border-white/20 bg-white/5 px-6 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:border-white/40 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/40 focus:ring-offset-2 focus:ring-offset-[#071a38]";

const SECONDARY_ON_LIGHT =
  "inline-flex h-12 items-center justify-center gap-2 border border-[#123b79]/25 bg-white px-6 text-sm font-semibold text-[#123b79] transition-all duration-300 hover:border-[#123b79] hover:bg-[#123b79] hover:text-white focus:outline-none focus:ring-2 focus:ring-[#123b79] focus:ring-offset-2";

export default function HaryanaCtaButtons({
  buttons,
  tone = "dark",
  className = "",
}: {
  buttons: readonly CtaButton[];
  /** "dark" on the navy sections, "light" on white or tinted ones. */
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <div className={`flex flex-col gap-3 sm:flex-row sm:flex-wrap ${className}`}>
      {buttons.map((button, index) => (
        <button
          key={button.label}
          type="button"
          onClick={() => openSiteForm(button.form)}
          className={
            index === 0
              ? `${PRIMARY} ${tone === "dark" ? "focus:ring-offset-[#071a38]" : ""}`
              : tone === "dark"
                ? SECONDARY_ON_DARK
                : SECONDARY_ON_LIGHT
          }
        >
          {button.label}
          {index === 0 && (
            <ArrowRight
              size={16}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          )}
        </button>
      ))}
    </div>
  );
}
