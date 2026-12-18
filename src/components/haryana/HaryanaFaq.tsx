"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

import { SectionHeading } from "@/components/haryana/HaryanaUi";
import { EYEBROWS, HARYANA_FAQ_HEADING, HARYANA_FAQS } from "@/data/haryana-landing-content";

// The accordion from the shared FAQSection (src/components/home/FAQSection.tsx),
// with the DOCX heading. FAQSection's H2 ("Frequently Asked Questions") and its
// description are fixed, so it is not changed for this page. The page's
// FAQPage JSON-LD is built from the same HARYANA_FAQS list
// (src/config/structured-data.ts), and every answer is in the server HTML.
export default function HaryanaFaq() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section id="haryana-faqs" className="relative scroll-mt-24 overflow-hidden bg-[#f5f8fc] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
      <div className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-[#dbeafe]/50 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-[#fee2e2]/50 blur-3xl" />

      <div className="relative mx-auto max-w-5xl">
        <div className="mb-10 max-w-3xl">
          <SectionHeading eyebrow={EYEBROWS.faq} lead={HARYANA_FAQ_HEADING} />
        </div>

        <div className="space-y-3">
          {HARYANA_FAQS.map((faq, index) => {
            const isOpen = openId === faq.id;

            return (
              <div
                key={faq.id}
                className={`overflow-hidden rounded-xl border bg-white transition-all duration-300 ${
                  isOpen ? "border-[#c31e3b]/30 shadow-md" : "border-slate-200 shadow-sm hover:border-[#102a56]/20"
                }`}
              >
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpenId((current) => (current === faq.id ? null : faq.id))}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${faq.id}`}
                    className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left sm:px-6"
                  >
                    <span className="flex min-w-0 items-center gap-4">
                      <span
                        aria-hidden="true"
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-sm font-bold transition-colors ${
                          isOpen ? "bg-[#c31e3b] text-white" : "bg-[#dbeafe] text-[#1555a5]"
                        }`}
                      >
                        {index + 1}
                      </span>
                      <span className="text-sm font-semibold leading-6 text-[#102a56] sm:text-base">{faq.question}</span>
                    </span>

                    <ChevronDown
                      aria-hidden="true"
                      className={`h-5 w-5 shrink-0 text-[#102a56] transition-transform duration-300 ${
                        isOpen ? "rotate-180 text-[#c31e3b]" : ""
                      }`}
                    />
                  </button>
                </h3>

                <div
                  id={`faq-answer-${faq.id}`}
                  // Collapsed answers stay in the HTML (for search engines) but
                  // are hidden from screen readers until opened.
                  aria-hidden={!isOpen}
                  className={`grid transition-all duration-300 ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="min-h-0 overflow-hidden">
                    <div className="border-t border-slate-100 px-5 pb-5 pt-4 pl-[76px] sm:px-6 sm:pl-[76px]">
                      <p className="text-sm leading-7 text-slate-600">{faq.answer}</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
