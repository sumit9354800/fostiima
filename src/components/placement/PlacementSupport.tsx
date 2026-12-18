import FinalPlacementsLinkText from "@/components/placement/FinalPlacementsLinkText";
import { PLACEMENT_SUPPORT } from "@/data/placement-page-content";

// DOCX section 2, added directly above the Placement Snapshot. Heading, bar and
// text use the styles of the page's existing sections.
export default function PlacementSupport() {
  const { heading, text } = PLACEMENT_SUPPORT;

  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold leading-tight text-[#061a3a] sm:text-4xl">
          {heading.lead}{" "}
          <span className="block text-[#c31e3b]">{heading.accent}</span>
        </h2>

        <div className="mt-5 h-1 w-14 bg-[#e5b83f]" />

        <p className="mt-6 text-sm leading-7 text-slate-600 sm:text-base">
          <FinalPlacementsLinkText
            text={text}
            linkClassName="font-semibold text-[#c31e3b] underline underline-offset-4 transition-colors hover:text-[#061a3a]"
          />
        </p>
      </div>
    </section>
  );
}
