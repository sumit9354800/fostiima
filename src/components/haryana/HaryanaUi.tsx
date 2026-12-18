import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

// Shared building blocks for the Haryana landing page sections. Class names
// are the /fostiima-strength ones (src/components/strength/), so the page
// uses the same eyebrow, heading, card and link styles.

export const SECTION_WHITE = "relative overflow-hidden bg-white px-5 py-16 sm:px-8 lg:px-12 lg:py-24";
export const SECTION_TINT = "relative overflow-hidden bg-[#f5f8fc] px-5 py-16 sm:px-8 lg:px-12 lg:py-24";
export const BODY_TEXT = "text-[15px] leading-7 text-slate-600";
export const CARD =
  "group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#123b79]/20 hover:shadow-[0_16px_35px_rgba(21,45,88,0.10)]";
export const TEXT_LINK = "font-semibold text-[#123b79] underline-offset-4 transition-colors hover:text-[#c31e3b] hover:underline";

export function Eyebrow({ children, tone = "red" }: { children: ReactNode; tone?: "red" | "gold" }) {
  const colour = tone === "gold" ? "text-[#f4c542]" : "text-[#c31e3b]";
  const line = tone === "gold" ? "bg-[#f4c542]" : "bg-[#c31e3b]";

  return (
    <div className="flex items-center gap-3">
      <span className={`h-px w-9 ${line}`} />
      <p className={`text-[10px] font-bold uppercase tracking-[0.2em] sm:text-md ${colour}`}>{children}</p>
    </div>
  );
}

/** Eyebrow and H2; `accent` is shown on its own line in red, as on the reference page. */
export function SectionHeading({
  eyebrow,
  lead,
  accent,
  id,
}: {
  eyebrow: string;
  lead: string;
  accent?: string;
  id?: string;
}) {
  return (
    <div>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2
        id={id}
        className="mt-5 text-3xl font-bold leading-tight tracking-[-0.025em] text-[#172f59] sm:text-4xl lg:text-[42px]"
      >
        {lead}
        {/* The space keeps the words apart in the heading's text (the span is a block). */}
        {accent && <> <span className="block text-[#c31e3b]">{accent}</span></>}
      </h2>
    </div>
  );
}

/** "Explore Curriculum →" style link. Internal paths use next/link. */
export function ArrowLink({ href, children, tone = "dark" }: { href: string; children: ReactNode; tone?: "dark" | "light" }) {
  const className =
    tone === "light"
      ? "group inline-flex items-center gap-3 text-sm font-semibold text-white transition-colors hover:text-[#f4c542]"
      : "group inline-flex items-center gap-2 text-sm font-semibold text-[#123b79] transition-colors hover:text-[#c31e3b]";

  const arrow =
    tone === "light" ? (
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 transition-all duration-300 group-hover:border-[#f4c542] group-hover:bg-[#f4c542] group-hover:text-[#071a38]">
        <ArrowRight size={15} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-0.5" />
      </span>
    ) : (
      <ArrowRight size={16} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
    );

  if (href.startsWith("/")) {
    return (
      <Link href={href} className={className}>
        {children}
        {arrow}
      </Link>
    );
  }

  return (
    <a href={href} className={className}>
      {children}
      {arrow}
    </a>
  );
}

/** Two-digit index shown in the corner of numbered cards ("01", "02", …). */
export function CardNumber({ index }: { index: number }) {
  return (
    <span className="text-[10px] font-bold tracking-[0.14em] text-slate-300">{String(index + 1).padStart(2, "0")}</span>
  );
}

/** The decorative circle in the corner of the reference page's cards. */
export function CardCircle() {
  return (
    <div
      aria-hidden="true"
      className="absolute -bottom-10 -right-10 h-24 w-24 rounded-full bg-[#123b79]/5 transition-transform duration-500 group-hover:scale-150"
    />
  );
}
