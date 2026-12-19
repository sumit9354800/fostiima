import { STRENGTH_FAQ_HEADING, STRENGTH_FAQS } from "@/data/strength-page-content";

// DOCX section 7: new FAQ section after the Placement Highlight box (end of
// the Key Strengths section), before the footer. Native <details> accordion
// (every answer is in the server HTML), as on the other DOCX-updated pages,
// in this page's section styling. Questions are H3s as the document sets
// them. The page's FAQPage JSON-LD is built from the same list
// (src/config/structured-data.ts).
export default function StrengthFaqs() {
  return (
    <section
      id="strength-faqs"
      className="relative scroll-mt-24 overflow-hidden bg-[#f5f8fc] px-5 py-16 sm:px-8 lg:px-12 lg:py-24"
    >
      <div className="relative mx-auto max-w-7xl">
        <h2 className="max-w-4xl text-3xl font-bold leading-tight tracking-[-0.025em] text-[#172f59] sm:text-4xl lg:text-[42px]">
          {STRENGTH_FAQ_HEADING}
        </h2>

        <div className="mt-10 space-y-3">
          {STRENGTH_FAQS.map((faq) => (
            <details
              key={faq.id}
              id={faq.id}
              className="group rounded-2xl border border-slate-200 bg-white transition-colors open:border-[#c31e3b]/30"
            >
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 p-5 sm:p-6 [&::-webkit-details-marker]:hidden">
                <h3 className="text-base font-bold leading-6 text-[#172f59] sm:text-lg">{faq.question}</h3>
                <span
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-xl leading-none text-[#c31e3b] transition-transform duration-200 group-open:rotate-45"
                >
                  +
                </span>
              </summary>

              <p className="px-5 pb-5 text-[15px] leading-7 text-slate-600 sm:px-6 sm:pb-6">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
