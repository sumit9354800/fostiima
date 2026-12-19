import type { Metadata } from "next";
import Link from "next/link";
import { permanentRedirect } from "next/navigation";
import { ArrowRight } from "lucide-react";

import { Bullets, FaqEntry } from "@/components/programs/ContentBlocks";
import {
  PROGRAMS_BANNER,
  PROGRAMS_DUAL_SPECIALIZATION,
  PROGRAMS_FAQS,
  PROGRAMS_HOW_TO_CHOOSE,
  PROGRAMS_INTRO,
  PROGRAMS_WHY_CHOOSE,
} from "@/data/programs-page-content";
import { getHomePrograms, getPrograms, type ProgramKey } from "@/data/programs";
import { buildPageMetadata, withPageSeo } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import { PAGE_STRUCTURED_DATA } from "@/config/structured-data";

type ProgramsPageProps = {
  searchParams: Promise<{ program?: string | string[] }>;
};

const pageMetadata: Metadata = buildPageMetadata({
  title: "PGDM Programmes & Specialisations",
  description:
    "Compare FOSTIIMA Business School's PGDM programmes in Delhi: Marketing, Finance, HR, Business Analytics, International Business and AI & Analytics.",
  path: "/programs",
});

// Intro paragraph: the words "View Programme" link to this page (/programs),
// like the card CTAs. The quotation marks stay outside the link; the text is
// unchanged (src/data/programs-page-content.ts). Same style as the page's
// other in-text links (src/components/programs/ContentBlocks.tsx).
const INTRO_LINK_TEXT = "View Programme";
const [introBefore, ...introRest] = PROGRAMS_INTRO.text.split(INTRO_LINK_TEXT);
const introAfter = introRest.join(INTRO_LINK_TEXT);

export default async function ProgramsPage({
  searchParams,
}: ProgramsPageProps) {
  // The old site served each programme at /programs?program=<key>. Send those
  // URLs to the programme's own page so they stop duplicating this one.
  const { program: programParam } = await searchParams;
  const key = Array.isArray(programParam) ? programParam[0] : programParam;
  const programsByKey = getPrograms();

  if (key && Object.hasOwn(programsByKey, key)) {
    permanentRedirect(`/programs/${programsByKey[key as ProgramKey].slug}`);
  }

  const programs = getHomePrograms();

  return (
    <main className="min-h-screen bg-[#f8fafc]">
      <JsonLd data={PAGE_STRUCTURED_DATA["/programs"]} />

      <section className="bg-[#061a3a] px-6 py-16 text-white sm:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#e5b83f]">
            Programmes
          </p>
          <h1 className="mt-3 text-3xl font-bold sm:text-4xl">
            {PROGRAMS_BANNER.heading}
          </h1>
          <p className="mt-4 max-w-3xl text-base text-white/80 sm:text-lg">
            {PROGRAMS_BANNER.text}
          </p>
        </div>
      </section>

      <section className="px-6 pt-12 sm:px-8 lg:pt-16">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-2xl font-bold text-[#123b79] sm:text-3xl">
            {PROGRAMS_INTRO.heading}
          </h2>
          <p className="mt-4 max-w-4xl text-base leading-7 text-slate-600">
            {introBefore}
            <Link
              href="/programs"
              className="font-semibold text-[#d61f3c] underline-offset-4 hover:underline"
            >
              {INTRO_LINK_TEXT}
            </Link>
            {introAfter}
          </p>
        </div>
      </section>

      <section className="px-6 py-12 sm:px-8 lg:py-16">
        <ul className="mx-auto grid max-w-7xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {programs.map((program) => (
            <li key={program.slug}>
              {/* Card look and hover as before. Image, title, duration and
                  description link to the programme page; the "View programme"
                  CTA is its own link to this page (/programs), as requested.
                  Links cannot be nested, so the two are siblings. */}
              <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_8px_25px_rgba(18,59,121,0.06)] transition hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(18,59,121,0.12)]">
                <Link
                  href={`/programs/${program.slug}`}
                  className="flex flex-1 flex-col"
                >
                  <div className="relative aspect-[1.65/1] overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element -- same markup as the homepage programme cards */}
                    <img
                      src={program.imageUrl}
                      alt={program.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="flex flex-1 flex-col px-5 pt-5">
                    <h2 className="text-lg font-bold text-[#123b79]">
                      {program.title}
                    </h2>
                    <p className="mt-1 text-sm font-medium text-slate-500">
                      {program.duration}
                    </p>
                    <p className="mt-3 flex-1 text-sm text-slate-600">
                      {program.description}
                    </p>
                  </div>
                </Link>

                <div className="flex flex-col px-5 pb-5">
                  <Link
                    href="/programs"
                    className="mt-4 inline-flex items-center text-xs font-bold uppercase tracking-[0.12em] text-[#c31e3b]"
                  >
                    View programme
                    <ArrowRight size={14} className="ml-1.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-white px-6 py-12 sm:px-8 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-2xl font-bold text-[#123b79] sm:text-3xl">
            {PROGRAMS_DUAL_SPECIALIZATION.heading}
          </h2>
          <p className="mt-4 max-w-4xl text-base leading-7 text-slate-600">
            {PROGRAMS_DUAL_SPECIALIZATION.text}
          </p>
          <h3 className="mt-8 text-lg font-bold text-[#123b79]">
            {PROGRAMS_DUAL_SPECIALIZATION.benefitsHeading}
          </h3>
          <Bullets items={PROGRAMS_DUAL_SPECIALIZATION.benefits} />
        </div>
      </section>

      <section className="px-6 py-12 sm:px-8 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-2xl font-bold text-[#123b79] sm:text-3xl">
            {PROGRAMS_HOW_TO_CHOOSE.heading}
          </h2>
          <p className="mt-4 max-w-4xl text-base leading-7 text-slate-600">
            {PROGRAMS_HOW_TO_CHOOSE.text}
          </p>
          <Bullets items={PROGRAMS_HOW_TO_CHOOSE.items} />
        </div>
      </section>

      <section className="bg-white px-6 py-12 sm:px-8 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-2xl font-bold text-[#123b79] sm:text-3xl">
            {PROGRAMS_WHY_CHOOSE.heading}
          </h2>
          <p className="mt-4 max-w-4xl text-base leading-7 text-slate-600">
            {PROGRAMS_WHY_CHOOSE.text}
          </p>
          <Bullets items={PROGRAMS_WHY_CHOOSE.items} />
        </div>
      </section>

      <section className="px-6 py-12 sm:px-8 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-2xl font-bold text-[#123b79] sm:text-3xl">
            {PROGRAMS_FAQS.heading}
          </h2>
          <div className="mt-8 space-y-3">
            {PROGRAMS_FAQS.items.map((faq) => (
              <FaqEntry
                key={faq.question}
                question={faq.question}
                answer={faq.answer}
                level={3}
              />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export const metadata: Metadata = withPageSeo("/programs", pageMetadata);
