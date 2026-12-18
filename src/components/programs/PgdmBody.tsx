import Link from "next/link";

import FormButtons from "@/components/programs/FormButtons";
import {
  BODY_CLASS,
  Bullets,
  CARD_CLASS,
  FaqEntry,
  H2_CLASS,
  H3_CLASS,
  H4_CLASS,
  Numbered,
  Paragraph,
  Rich,
  Table,
} from "@/components/programs/ContentBlocks";
import {
  PGDM_ADMISSION,
  PGDM_AT_A_GLANCE,
  PGDM_BUTTONS,
  PGDM_CURRICULUM,
  PGDM_CURRICULUM_HIGHLIGHTS,
  PGDM_DUAL_SPECIALIZATION,
  PGDM_FAQ_HEADING,
  PGDM_FAQS,
  PGDM_FEES,
  PGDM_OVERVIEW,
  PGDM_PLACEMENTS,
  PGDM_RECOGNITION,
  PGDM_SPECIALIZATIONS,
  PGDM_START,
  PGDM_TEACHING,
  PGDM_WHY_CHOOSE,
} from "@/data/pgdm-page-content";

// The /programs/pgdm body, below the hero: every section of the PGDM content
// copy in the document's order (src/data/pgdm-page-content.ts).

export default function PgdmBody() {
  const { eligibility, exams, process, selection } = PGDM_ADMISSION;

  return (
    <>
      <section className="bg-[#f8faff] px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div>
            <h2 className={`${H2_CLASS} max-w-4xl`}>{PGDM_AT_A_GLANCE.heading}</h2>
            <Table table={PGDM_AT_A_GLANCE.table} className="mt-6 max-w-4xl" />
          </div>

          <div className="mt-16 max-w-4xl">
            <h2 className={H2_CLASS}>{PGDM_OVERVIEW.heading}</h2>
            <Paragraph value={PGDM_OVERVIEW.text} />
          </div>

          <div className="mt-16 max-w-4xl">
            <h2 className={H2_CLASS}>{PGDM_DUAL_SPECIALIZATION.heading}</h2>
            <Paragraph value={PGDM_DUAL_SPECIALIZATION.text} />
            <h3 className={`mt-8 ${H3_CLASS}`}>{PGDM_DUAL_SPECIALIZATION.whyHeading}</h3>
            <Bullets items={PGDM_DUAL_SPECIALIZATION.items} />
          </div>

          <div className="mt-16 max-w-4xl">
            <h2 className={H2_CLASS}>{PGDM_RECOGNITION.heading}</h2>
            <Bullets items={PGDM_RECOGNITION.items} />
          </div>

          <div className="mt-16">
            <h2 className={`${H2_CLASS} max-w-4xl`}>{PGDM_ADMISSION.heading}</h2>

            <div className="mt-9 grid gap-6 lg:grid-cols-2">
              <div className={CARD_CLASS}>
                <h3 className={H3_CLASS}>{eligibility.heading}</h3>
                <Bullets items={eligibility.items} />
              </div>

              <div className={CARD_CLASS}>
                <h3 className={H3_CLASS}>{exams.heading}</h3>
                <p className="mt-5 text-base leading-7 text-slate-600">{exams.text}</p>
                <Table table={exams.table} />
              </div>

              <div className={CARD_CLASS}>
                <h3 className={H3_CLASS}>{process.heading}</h3>
                <Numbered items={process.steps} />
              </div>

              <div className={CARD_CLASS}>
                <h3 className={H3_CLASS}>{selection.heading}</h3>
                <Bullets items={selection.items} />
                <p className="mt-5 text-base leading-7 text-slate-600">{selection.note}</p>
              </div>
            </div>

            <Paragraph value={PGDM_ADMISSION.apply} className="mt-8" />
          </div>

          <div className="mt-20">
            <h2 className={`${H2_CLASS} max-w-4xl`}>{PGDM_CURRICULUM.heading}</h2>
            <Paragraph value={PGDM_CURRICULUM.intro} className="mt-5 max-w-4xl" />

            <div className="mt-9 grid gap-6 lg:grid-cols-2">
              {PGDM_CURRICULUM.semesters.map((semester) => (
                <div key={semester.heading} className={CARD_CLASS}>
                  <div className="flex items-center gap-3">
                    <span className="h-8 w-1 shrink-0 bg-[#d61f3c]" />
                    <h3 className={H3_CLASS}>{semester.heading}</h3>
                  </div>

                  {semester.groups.map((group, index) => (
                    <div key={group.heading ?? index}>
                      {group.heading && <h4 className={`mt-6 ${H4_CLASS}`}>{group.heading}</h4>}
                      <Bullets items={group.courses} className={group.heading ? "mt-3" : "mt-6"} />
                    </div>
                  ))}
                </div>
              ))}
            </div>

            <div className={`mt-6 ${CARD_CLASS}`}>
              <h3 className={H3_CLASS}>{PGDM_CURRICULUM_HIGHLIGHTS.heading}</h3>
              <Bullets items={PGDM_CURRICULUM_HIGHLIGHTS.items} />
            </div>
          </div>

          <div className="mt-20 max-w-4xl">
            <h2 className={H2_CLASS}>{PGDM_SPECIALIZATIONS.heading}</h2>
            <Paragraph value={PGDM_SPECIALIZATIONS.text} />
            <Bullets items={PGDM_SPECIALIZATIONS.items.map((item) => [item])} />
          </div>

          <div className="mt-16">
            <h2 className={H2_CLASS}>{PGDM_TEACHING.heading}</h2>
            <div className="mt-9 grid gap-6 lg:grid-cols-3">
              {PGDM_TEACHING.parts.map((part) => (
                <div key={part.heading} className={CARD_CLASS}>
                  <h3 className={H3_CLASS}>{part.heading}</h3>
                  <p className="mt-4 text-base leading-7 text-slate-600">
                    <Rich value={part.text} />
                  </p>
                </div>
              ))}
            </div>
            <Paragraph value={PGDM_TEACHING.internship} className="mt-6" />
          </div>

          <div className="mt-16">
            <h2 className={`${H2_CLASS} max-w-4xl`}>{PGDM_FEES.heading}</h2>
            <div className="mt-9 grid gap-6 lg:grid-cols-2">
              <div className={CARD_CLASS}>
                <h3 className={H3_CLASS}>{PGDM_FEES.fee.heading}</h3>
                <p className="mt-4 text-base leading-7 text-slate-600">
                  <Rich value={PGDM_FEES.fee.text} />
                </p>
                <FormButtons buttons={PGDM_BUTTONS.fee} className="mt-6" />
              </div>
              <div className={CARD_CLASS}>
                <h3 className={H3_CLASS}>{PGDM_FEES.loans.heading}</h3>
                <Bullets items={PGDM_FEES.loans.items} />
              </div>
            </div>
          </div>

          <div className="mt-16">
            <h2 className={`${H2_CLASS} max-w-4xl`}>{PGDM_PLACEMENTS.heading}</h2>

            <h3 className={`mt-9 ${H3_CLASS}`}>{PGDM_PLACEMENTS.snapshot.heading}</h3>
            <Table table={PGDM_PLACEMENTS.snapshot.table} className="mt-6 max-w-4xl" />
            <Paragraph value={PGDM_PLACEMENTS.snapshot.text} />

            <h3 className={`mt-10 ${H3_CLASS}`}>{PGDM_PLACEMENTS.recruiters.heading}</h3>
            <Paragraph value={PGDM_PLACEMENTS.recruiters.text} className="mt-4 max-w-4xl" />
            <FormButtons buttons={PGDM_BUTTONS.placements} className="mt-6" />
          </div>

          <div className="mt-16 max-w-4xl">
            <h2 className={H2_CLASS}>{PGDM_WHY_CHOOSE.heading}</h2>
            <Paragraph value={PGDM_WHY_CHOOSE.text} />
            <Bullets items={PGDM_WHY_CHOOSE.items} />
          </div>
        </div>
      </section>

      <section id="pgdm-faqs" className="bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className={H2_CLASS}>{PGDM_FAQ_HEADING}</h2>
          <div className="mt-8 space-y-3">
            {PGDM_FAQS.map((faq) => (
              <FaqEntry key={faq.id} question={faq.question} answer={faq.answer} level={3} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f8faff] px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className={H2_CLASS}>{PGDM_START.heading}</h2>
          <p className={`mt-5 ${BODY_CLASS}`}>{PGDM_START.text}</p>
          {/* Same link and style as the program template's "Explore Admissions" button. */}
          <Link
            href={PGDM_START.exploreAdmissions.href}
            className="mt-8 inline-flex items-center bg-[#d61f3c] px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-white transition hover:bg-[#b91934]"
          >
            {PGDM_START.exploreAdmissions.label}
            <span className="ml-2" aria-hidden="true">→</span>
          </Link>
          <p className={`mt-3 ${BODY_CLASS}`}>
            <Rich value={PGDM_START.contact} />
          </p>
          <FormButtons buttons={PGDM_BUTTONS.start} className="mt-8" center />
        </div>
      </section>
    </>
  );
}
