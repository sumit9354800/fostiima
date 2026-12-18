
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { buildPageMetadata, withPageSeo } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import AiAnalyticsOperationsBody from "@/components/programs/AiAnalyticsOperationsBody";
import FormButtons from "@/components/programs/FormButtons";
import PgdmBody from "@/components/programs/PgdmBody";
import PgdmHrBody from "@/components/programs/PgdmHrBody";
import PgdmMarketingBody from "@/components/programs/PgdmMarketingBody";
import ProgramHero from "@/components/programs/ProgramHero";
import { PAGE_STRUCTURED_DATA } from "@/config/structured-data";
import { AIOPS_HERO } from "@/data/ai-analytics-operations-page-content";
import { HR_BUTTONS, HR_HERO } from "@/data/pgdm-hr-page-content";
import { MKT_HERO } from "@/data/pgdm-marketing-page-content";
import { PGDM_BUTTONS, PGDM_HERO } from "@/data/pgdm-page-content";
import {
  programDetails,
  getProgramBySlug,
} from "@/data/programs";


type PageProps = {
  params: Promise<{ slug: string }>;
};

/**
 * Generate static pages for every program in programs.ts.
 */
export function generateStaticParams() {
  return programDetails.map((program) => ({
    slug: program.slug,
  }));
}

export const dynamicParams = false;

/**
 * Generate SEO metadata from the shared program data.
 */
export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const program = getProgramBySlug(slug);

  if (!program) {
    return {
      title: "Program Not Found | FOSTIIMA Business School",
    };
  }

  return withPageSeo(`/programs/${program.slug}`, buildPageMetadata({
    // e.g. "PGDM (Finance): 2-Year Full-Time Programme in Delhi" or
    // "International Business: PGDM Specialisation in Delhi".
    title: `${program.title.replace(/\s*-\s*Specialization$/i, "")}: ${
      program.duration.startsWith("2 Year")
        ? "2-Year Full-Time Programme"
        : "PGDM Specialisation"
    } in Delhi`,
    description: program.description,
    path: `/programs/${program.slug}`,
    image: program.heroImage || null,
    imageAlt: program.title,
  }));
}

export default async function ProgramDetailPage({
  params,
}: PageProps) {
  const { slug } = await params;
  const program = getProgramBySlug(slug);

  if (!program) {
    notFound();
  }

  const heroImage = program.heroImage || program.imageUrl;
  const structuredData = (
    <JsonLd data={PAGE_STRUCTURED_DATA[`/programs/${program.slug}`]} />
  );

  // The PGDM, PGDM (Marketing), PGDM (HR) and AI, Analytics & Operations
  // pages show the body from their content documents (src/data/*-page-content.ts)
  // instead of the template below.
  if (program.slug === "pgdm-human-resource-management") {
    return (
      <main className="min-h-screen bg-white">
        {structuredData}
        <ProgramHero heroImage={heroImage} heading={HR_HERO.heading} description={HR_HERO.intro}>
          <FormButtons buttons={HR_BUTTONS} className="mt-8" />
        </ProgramHero>
        <PgdmHrBody />
      </main>
    );
  }

  if (program.slug === "ai-analytics-operations") {
    return (
      <main className="min-h-screen bg-white">
        {structuredData}
        <ProgramHero heroImage={heroImage} heading={AIOPS_HERO.heading} description={AIOPS_HERO.intro} />
        <AiAnalyticsOperationsBody />
      </main>
    );
  }

  if (program.slug === "pgdm") {
    return (
      <main className="min-h-screen bg-white">
        {structuredData}
        {/* "AICTE APPROVED" and "2 Year Full-Time Program" are kept, as
            "FOSTIIMA_PGDM_Page_SEO_Content.docx" asks (src/data/programs.ts). */}
        <ProgramHero
          heroImage={heroImage}
          category={program.category}
          heading={PGDM_HERO.heading}
          duration={program.duration}
          description={PGDM_HERO.intro}
        >
          <FormButtons buttons={PGDM_BUTTONS.intro} className="mt-8" />
        </ProgramHero>
        <PgdmBody />
      </main>
    );
  }

  if (program.slug === "pgdm-marketing") {
    return (
      <main className="min-h-screen bg-white">
        {structuredData}
        <ProgramHero
          heroImage={heroImage}
          category={MKT_HERO.category}
          heading={MKT_HERO.heading}
          duration={MKT_HERO.duration}
          description={MKT_HERO.description}
        />
        <PgdmMarketingBody
          overview={program.overview}
          specializations={program.specialization?.subjects ?? []}
        />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white">
      {structuredData}

      <ProgramHero
        heroImage={heroImage}
        category={program.category}
        heading={program.title}
        duration={program.duration}
        description={program.description}
      />

      {/* Main Content */}
      <section className="bg-[#f8faff] px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          {/* Overview */}
          <div className="max-w-4xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#d61f3c] sm:text-sm">
              Program Overview
            </p>

            <h2 className="mt-3 font-serif text-3xl font-bold leading-tight text-[#061b3a] sm:text-4xl">
              Build Your Future with{" "}
              <span className="text-[#d61f3c]">
                {program.title}
              </span>
            </h2>

            <p className="mt-5 text-base leading-8 text-slate-600 sm:text-lg">
              {program.overview || program.description}
            </p>
          </div>

          {/* Program Highlights */}
          {program.highlights?.length > 0 && (
            <div className="mt-12">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#d61f3c] sm:text-sm">
                Why Choose This Program
              </p>

              <h2 className="mt-3 font-serif text-3xl font-bold text-[#061b3a] sm:text-4xl">
                Program Highlights
              </h2>

              <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {program.highlights.map((highlight, index) => (
                  <div
                    key={`${highlight}-${index}`}
                    className="group border border-slate-200 bg-white p-5 shadow-[0_8px_25px_rgba(6,27,58,0.05)] transition duration-300 hover:-translate-y-1 hover:border-[#d61f3c]/30 hover:shadow-[0_12px_30px_rgba(6,27,58,0.09)]"
                  >
                    <div className="flex gap-3">
                      <span className="mt-1 text-[#d61f3c] transition group-hover:translate-x-1">
                        ➤
                      </span>

                      <p className="font-medium leading-6 text-slate-700">
                        {highlight}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Specialization */}
          {program.specialization && (
            <div className="mt-16">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#d61f3c] sm:text-sm">
                Specialization
              </p>

              <h2 className="mt-3 font-serif text-3xl font-bold text-[#061b3a] sm:text-4xl">
                {program.specialization.title}
              </h2>

              <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {program.specialization.subjects.map(
                  (subject, index) => (
                    <div
                      key={`${subject}-${index}`}
                      className="group border border-slate-200 bg-white p-5 shadow-[0_8px_25px_rgba(6,27,58,0.05)] transition duration-300 hover:-translate-y-1 hover:border-[#d61f3c]/30 hover:shadow-[0_12px_30px_rgba(6,27,58,0.09)]"
                    >
                      <div className="flex gap-3">
                        <span className="mt-1 text-[#d61f3c] transition group-hover:translate-x-1">
                          ➤
                        </span>

                        <p className="font-medium leading-6 text-slate-700">
                          {subject}
                        </p>
                      </div>
                    </div>
                  ),
                )}
              </div>
            </div>
          )}

          {/* Curriculum */}
          {program.semesters.length > 0 && (
            <div className="mt-20">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#d61f3c] sm:text-sm">
                Curriculum
              </p>

              <h2 className="mt-3 font-serif text-3xl font-bold text-[#061b3a] sm:text-4xl">
                Program Curriculum
              </h2>

              <div className="mt-9 grid gap-6 lg:grid-cols-2">
                {program.semesters.map((semester) => (
                  <div
                    key={semester.title}
                    className="border border-slate-200 bg-white p-6 shadow-[0_8px_25px_rgba(6,27,58,0.05)] sm:p-7"
                  >
                    <div className="flex items-center gap-3">
                      <span className="h-8 w-1 bg-[#d61f3c]" />

                      <h3 className="font-serif text-2xl font-bold text-[#061b3a]">
                        {semester.title}
                      </h3>
                    </div>

                    <div className="mt-6 space-y-3">
                      {semester.subjects.map((subject, index) => (
                        <div
                          key={`${subject}-${index}`}
                          className="flex gap-3"
                        >
                          <span className="mt-1 text-[#d61f3c]">
                            ➤
                          </span>

                          <p className="text-sm leading-6 text-slate-600 sm:text-base">
                            {subject}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Bottom CTA */}
          <div className="relative mt-20 overflow-hidden bg-[#061b3a] p-8 text-center sm:p-12 lg:p-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.06] [background-image:linear-gradient(rgba(255,255,255,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.5)_1px,transparent_1px)] [background-size:42px_42px]"
            />

            <div className="relative">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#f5b82e]">
                Start Your Journey
              </p>

              <h2 className="mt-3 font-serif text-3xl font-bold text-white sm:text-4xl">
                Interested in{" "}
                <span className="text-[#d61f3c]">
                  {program.title}
                </span>
                ?
              </h2>

              <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-white/65 sm:text-base">
                Explore the admission process and take the next step
                towards your management education.
              </p>

              <Link
                href="/how-to-apply"
                className="mt-8 inline-flex items-center bg-[#d61f3c] px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-white transition hover:bg-[#b91934]"
              >
                Explore Admissions
                <span className="ml-2">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
