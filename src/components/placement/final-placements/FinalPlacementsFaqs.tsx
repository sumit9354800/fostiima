import { FINAL_PLACEMENTS_FAQ_HEADING, FINAL_PLACEMENTS_FAQS } from "@/data/final-placements-page-content";

// DOCX section 6, after the batch content. An accordion of native <details>,
// so every answer is in the server HTML; the FAQPage JSON-LD uses the same list.
export default function FinalPlacementsFaqs() {
  return (
    <section id="final-placements-faqs" className="bg-white">
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <h2 className="text-2xl font-extrabold tracking-tight text-[#102a56] sm:text-3xl">
          {FINAL_PLACEMENTS_FAQ_HEADING}
        </h2>

        <div className="mt-8 space-y-3">
          {FINAL_PLACEMENTS_FAQS.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-2xl border border-slate-200 bg-white shadow-sm transition-colors open:border-[#c31e3b]/40"
            >
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 p-5 [&::-webkit-details-marker]:hidden">
                <h3 className="text-base font-bold leading-6 text-[#102a56] sm:text-lg">{faq.question}</h3>
                <span
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-xl leading-none text-[#c31e3b] transition-transform duration-200 group-open:rotate-45"
                >
                  +
                </span>
              </summary>

              <p className="px-5 pb-5 text-sm leading-7 text-slate-600 sm:text-base">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
