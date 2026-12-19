import { Fragment, type ReactNode } from "react";

import { ADMISSIONS_PHONE } from "@/config/contact";
import { AWARDS_FAQ_HEADING, AWARDS_FAQS } from "@/data/awards-accreditation-page-content";

const ADMISSIONS_EMAIL = "admissions@fostiima.org";

// Contact details in an answer become links (targets as in the global
// footer, src/components/layout/Footer.tsx); the answer's text is unchanged.
const CONTACT_LINKS: { text: string; href: string }[] = [
  { text: ADMISSIONS_EMAIL, href: `mailto:${ADMISSIONS_EMAIL}` },
  { text: ADMISSIONS_PHONE.display, href: ADMISSIONS_PHONE.href },
  { text: "011-46126000", href: "tel:011-46126000" },
];

const CONTACT_PATTERN = new RegExp(
  `(${CONTACT_LINKS.map((link) => link.text.replace(/[.+]/g, "\\$&")).join("|")})`,
);

function withContactLinks(answer: string): ReactNode {
  return answer.split(CONTACT_PATTERN).map((part, index) => {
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

// DOCX section 3: new FAQ section after the Approval Records cards, before
// the footer. Native <details> accordion (every answer is in the server
// HTML), as on the Final Placements and Summer Internship pages; questions
// are H3s as the document sets them. The page's FAQPage JSON-LD is built
// from the same list (src/config/structured-data.ts).
export default function AwardsAccreditationFaqs() {
  return (
    <section id="awards-accreditation-faqs" className="scroll-mt-24 bg-white">
      <div className="mx-auto max-w-7xl px-5 pb-14 sm:px-6 sm:pb-16 lg:px-8 lg:pb-20">
        <h2 className="text-3xl font-bold tracking-tight text-[#102a56] sm:text-4xl">{AWARDS_FAQ_HEADING}</h2>

        <div className="mt-5 h-1 w-14 bg-[#e5b83f]" />

        <div className="mt-8 space-y-3">
          {AWARDS_FAQS.map((faq) => (
            <details
              key={faq.id}
              id={faq.id}
              className="group rounded-xl border border-[#a9bee0] bg-white transition-colors open:border-[#c31e3b]/40"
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

              <p className="px-5 pb-5 text-sm leading-7 text-[#526582] sm:text-base">{withContactLinks(faq.answer)}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
