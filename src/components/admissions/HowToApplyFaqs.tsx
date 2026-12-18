import type { HowToApplyData } from "@/data/how-to-apply";

type HowToApplyFaqsProps = {
  faqs: HowToApplyData["faqs"];
};

/**
 * How to Apply FAQs: the Fee Structure page's FAQ accordion (FeeFaqs.tsx),
 * with its own section id. Each question is an H3 inside a native disclosure.
 */
export default function HowToApplyFaqs({ faqs }: HowToApplyFaqsProps) {
  return (
    <section id="how-to-apply-faqs" className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-[#102a56] sm:text-3xl">
          {faqs.heading}
        </h2>

        <div className="mt-8 space-y-3">
          {faqs.items.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-2xl border border-slate-200 bg-white shadow-sm open:border-[#c31e3b]/40"
            >
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 p-5 [&::-webkit-details-marker]:hidden">
                <h3 className="text-base font-bold leading-6 text-[#102a56] sm:text-lg">
                  {faq.question}
                </h3>
                <span
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-xl leading-none text-[#c31e3b] transition group-open:rotate-45"
                >
                  +
                </span>
              </summary>

              <div className="px-5 pb-5 text-sm leading-7 text-slate-600 sm:text-base">
                <p>{faq.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
