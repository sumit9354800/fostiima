import FinalPlacementsLinkText from "@/components/placement/FinalPlacementsLinkText";
import { PLACEMENT_FAQ_HEADING, PLACEMENT_FAQS } from "@/data/placement-page-content";

// DOCX section 7: the FAQs as an accordion (native <details>, so every answer
// is in the server HTML and works without JavaScript). The page's FAQPage
// JSON-LD is built from the same PLACEMENT_FAQS list.
export default function PlacementFaqs() {
  return (
    <section id="placement-faqs" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold leading-tight text-[#061a3a] sm:text-4xl">{PLACEMENT_FAQ_HEADING}</h2>

        <div className="mt-5 h-1 w-14 bg-[#e5b83f]" />

        <div className="mt-10 space-y-3">
          {PLACEMENT_FAQS.map((faq) => (
            <details
              key={faq.question}
              className="group border border-[#dbe3ee] bg-[#f8fafc] transition-colors open:border-[#c31e3b]/40 open:bg-white"
            >
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 p-5 sm:px-6 [&::-webkit-details-marker]:hidden">
                <h3 className="text-base font-bold leading-6 text-[#061a3a] sm:text-lg">{faq.question}</h3>
                <span
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-xl leading-none text-[#c31e3b] transition-transform duration-200 group-open:rotate-45"
                >
                  +
                </span>
              </summary>

              <p className="px-5 pb-5 text-sm leading-7 text-slate-600 sm:px-6 sm:text-base">
                <FinalPlacementsLinkText
                  text={faq.answer}
                  linkClassName="font-semibold text-[#c31e3b] underline underline-offset-4 transition-colors hover:text-[#061a3a]"
                />
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
