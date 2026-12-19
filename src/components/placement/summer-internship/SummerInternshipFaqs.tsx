import { Fragment, type ReactNode } from "react";

import { ADMISSIONS_PHONE } from "@/config/contact";
import {
  SUMMER_INTERNSHIP_FAQ_HEADING,
  SUMMER_INTERNSHIP_FAQS,
} from "@/data/placement/summer-internship-page-content";

const ADMISSIONS_EMAIL = "admissions@fostiima.org";

// The admissions email and phone in an answer become mailto:/tel: links; the
// answer's text is unchanged.
const CONTACT_LINKS: { text: string; href: string }[] = [
  { text: ADMISSIONS_EMAIL, href: `mailto:${ADMISSIONS_EMAIL}` },
  { text: ADMISSIONS_PHONE.display, href: ADMISSIONS_PHONE.href },
];

function withContactLinks(answer: string): ReactNode {
  const pattern = new RegExp(`(${CONTACT_LINKS.map((link) => link.text.replace(/[.+]/g, "\\$&")).join("|")})`);

  return answer.split(pattern).map((part, index) => {
    const link = CONTACT_LINKS.find((item) => item.text === part);

    return link ? (
      <a
        key={index}
        href={link.href}
        className="font-semibold text-[#102a56] underline-offset-4 hover:text-[#c31e3b] hover:underline"
      >
        {part}
      </a>
    ) : (
      <Fragment key={index}>{part}</Fragment>
    );
  });
}

// DOCX section 5: new FAQ section after the Key Highlights box, before the
// footer. Same accordion as the Final Placements page (native <details>, so
// every answer is in the server HTML); questions are H3s as the document
// sets them. The page's FAQPage JSON-LD is built from the same list
// (src/config/structured-data.ts).
export default function SummerInternshipFaqs() {
  return (
    <section id="summer-internship-faqs" className="scroll-mt-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <h2 className="text-2xl font-extrabold tracking-tight text-[#102a56] sm:text-3xl">
          {SUMMER_INTERNSHIP_FAQ_HEADING}
        </h2>

        <div className="mt-8 space-y-3">
          {SUMMER_INTERNSHIP_FAQS.map((faq) => (
            <details
              key={faq.id}
              id={faq.id}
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

              <p className="px-5 pb-5 text-sm leading-7 text-slate-600 sm:text-base">{withContactLinks(faq.answer)}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
