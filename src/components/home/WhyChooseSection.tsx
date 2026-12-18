import { ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";

import { HOME_WHY_CHOOSE } from "@/data/home-page-content";

// DOCX section 4 ("NEW SECTION – Your MBA in Delhi NCR"), between the Programs
// carousel and "Beyond the Classroom". Headings and colours follow the
// Programs section above it; the Apply Now button uses the site's existing
// red button style and links to the Admissions page (no new form).
export default function WhyChooseSection() {
  const { heading, intro, points, closing, apply } = HOME_WHY_CHOOSE;

  return (
    <section className="bg-white py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center font-serif text-3xl font-bold leading-tight text-[#123b79] sm:text-4xl">
          {heading.lead}{" "}
          <span className="text-[#c31e3b]">{heading.accent}</span>
        </h2>

        <p className="mx-auto mt-4 max-w-3xl text-center text-sm leading-7 text-slate-600 sm:text-base">
          {intro}
        </p>

        <ul className="mt-8 grid gap-3 sm:grid-cols-2 sm:gap-4">
          {points.map((point) => (
            <li
              key={point}
              className="flex items-start gap-3 rounded-xl border border-slate-200 bg-[#fbfcff] p-4 text-sm leading-6 text-slate-700 sm:text-[15px]"
            >
              <CheckCircle2
                className="mt-0.5 h-5 w-5 shrink-0 text-[#c31e3b]"
                aria-hidden="true"
              />
              <span>{point}</span>
            </li>
          ))}
        </ul>

        <p className="mx-auto mt-8 max-w-3xl text-center text-sm leading-7 text-slate-600 sm:text-base">
          {closing.before}
          <Link
            href={closing.link.href}
            className="font-semibold text-[#123b79] underline decoration-[#c31e3b]/40 underline-offset-4 transition-colors hover:text-[#c31e3b]"
          >
            {closing.link.label}
          </Link>
          {closing.after}
        </p>

        <div className="mt-6 flex justify-center">
          <Link
            href={apply.href}
            className="inline-flex items-center gap-2 bg-[#c31e3b] px-6 py-3 text-sm font-bold text-white transition-colors duration-200 hover:bg-[#a91731]"
          >
            {apply.label}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
