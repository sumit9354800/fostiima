import FormButtons from "@/components/programs/FormButtons";
import {
  BODY_CLASS,
  Bullets,
  CARD_CLASS,
  FaqEntry,
  H2_CLASS,
  H3_CLASS,
  H4_CLASS,
  LeadIn,
  Numbered,
  Paragraph,
  Rich,
  Table,
} from "@/components/programs/ContentBlocks";
import {
  AIOPS_ABOUT,
  AIOPS_ADMISSION,
  AIOPS_APPLY,
  AIOPS_CAREERS,
  AIOPS_ELIGIBILITY,
  AIOPS_FACULTY,
  AIOPS_FAQS,
  AIOPS_FEES,
  AIOPS_PLACEMENTS,
  AIOPS_SKILLS,
  AIOPS_SYLLABUS,
  AIOPS_WHO,
} from "@/data/ai-analytics-operations-page-content";

// The /programs/ai-analytics-operations body, below the hero: every section
// of the AI and Analytics with Operations page copy in its order
// (src/data/ai-analytics-operations-page-content.ts).

const CARD_TEXT = "mt-4 text-base leading-7 text-slate-600";

export default function AiAnalyticsOperationsBody() {
  const { why, whyFostiima } = AIOPS_ABOUT;
  const { year1, aiSubjects, opsSubjects, tools, projects, certifications } = AIOPS_SYLLABUS;
  const { academic, exams, streams, coding } = AIOPS_ELIGIBILITY;
  const { structure, includes, scholarships, loans } = AIOPS_FEES;
  const { aiRoles, opsRoles, industries, salary, growth } = AIOPS_CAREERS;
  const { highlights, recruiters, internships, voices } = AIOPS_PLACEMENTS;

  return (
    <>
      <section className="bg-[#f8faff] px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-4xl">
            <h2 className={H2_CLASS}>{AIOPS_ABOUT.heading}</h2>
            {AIOPS_ABOUT.paragraphs.map((paragraph) => (
              <Paragraph key={paragraph} value={paragraph} />
            ))}

            <h3 className={`mt-10 ${H3_CLASS}`}>{why.heading}</h3>
            {why.paragraphs.map((paragraph, index) => (
              <Paragraph key={index} value={paragraph} className={index === 0 ? "mt-4" : "mt-5"} />
            ))}
            <LeadIn>{why.leadIn}</LeadIn>
          </div>
          <Table table={why.table} className="mt-4" />

          <div className="mt-12 max-w-4xl">
            <h3 className={H3_CLASS}>{whyFostiima.heading}</h3>
            <Bullets items={whyFostiima.items} />
          </div>

          <div className="mt-20">
            <div className="max-w-4xl">
              <h2 className={H2_CLASS}>{AIOPS_SYLLABUS.heading}</h2>
              <Paragraph value={AIOPS_SYLLABUS.text} />

              <h3 className={`mt-10 ${H3_CLASS}`}>{year1.heading}</h3>
              <Paragraph value={year1.text} className="mt-4" />
            </div>
            <Table table={year1.table} rowHeaders={false} className="mt-6 max-w-4xl" />
            <Paragraph value={year1.closing} className="mt-5 max-w-4xl" />

            <h3 className={`mt-12 ${H3_CLASS}`}>{aiSubjects.heading}</h3>
            <Table table={aiSubjects.table} />

            <h3 className={`mt-12 ${H3_CLASS}`}>{opsSubjects.heading}</h3>
            <Paragraph value={opsSubjects.text} className="mt-4 max-w-4xl" />
            <Table table={opsSubjects.table} />

            <div className={`mt-8 max-w-4xl ${CARD_CLASS}`}>
              <h4 className={H4_CLASS}>{opsSubjects.concepts.heading}</h4>
              <Bullets items={opsSubjects.concepts.items} className="mt-4" />
            </div>

            <h3 className={`mt-12 ${H3_CLASS}`}>{tools.heading}</h3>
            <Table table={tools.table} />

            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              <div className={CARD_CLASS}>
                <h3 className={H3_CLASS}>{projects.heading}</h3>
                <p className={CARD_TEXT}>{projects.text}</p>
                <Numbered items={projects.items} />
              </div>
              <div className={CARD_CLASS}>
                <h3 className={H3_CLASS}>{certifications.heading}</h3>
                <p className={CARD_TEXT}>{certifications.text}</p>
                <Bullets items={certifications.items} />
              </div>
            </div>
          </div>

          <div className="mt-20">
            <h2 className={H2_CLASS}>{AIOPS_SKILLS.heading}</h2>
            <Paragraph value={AIOPS_SKILLS.text} className="mt-5 max-w-4xl" />
            <Table table={AIOPS_SKILLS.table} />
          </div>

          <div className="mt-20">
            <h2 className={`${H2_CLASS} max-w-4xl`}>{AIOPS_ELIGIBILITY.heading}</h2>
            <div className="mt-9 grid gap-6 lg:grid-cols-2">
              <div className={CARD_CLASS}>
                <h3 className={H3_CLASS}>{academic.heading}</h3>
                <p className={CARD_TEXT}>{academic.text}</p>
                <p className={CARD_TEXT}>
                  <Rich value={academic.selectGroup} />
                </p>
                <Bullets items={academic.items} className="mt-3" />
              </div>
              <div className={CARD_CLASS}>
                <h3 className={H3_CLASS}>{exams.heading}</h3>
                <Bullets items={exams.items} />
              </div>
              <div className={CARD_CLASS}>
                <h3 className={H3_CLASS}>{streams.heading}</h3>
                <p className={CARD_TEXT}>{streams.text}</p>
              </div>
              <div className={CARD_CLASS}>
                <h3 className={H3_CLASS}>{coding.heading}</h3>
                <p className={CARD_TEXT}>{coding.text}</p>
              </div>
            </div>
          </div>

          <div className="mt-20">
            <h2 className={`${H2_CLASS} max-w-4xl`}>{AIOPS_ADMISSION.heading}</h2>
            <div className="mt-9 grid gap-6 lg:grid-cols-2">
              <div className={CARD_CLASS}>
                <h3 className={H3_CLASS}>{AIOPS_ADMISSION.apply.heading}</h3>
                <Numbered items={AIOPS_ADMISSION.apply.steps} />
              </div>
              <div className={CARD_CLASS}>
                <h3 className={H3_CLASS}>{AIOPS_ADMISSION.documents.heading}</h3>
                <Bullets items={AIOPS_ADMISSION.documents.items} />
              </div>
            </div>
          </div>

          <div className="mt-20">
            <h2 className={`${H2_CLASS} max-w-4xl`}>{AIOPS_FEES.heading}</h2>
            <h3 className={`mt-8 ${H3_CLASS}`}>{structure.heading}</h3>
            <Paragraph value={structure.total} className="mt-4 max-w-4xl" />
            <Table table={structure.table} className="mt-6 max-w-4xl" />
            <Paragraph value={structure.selectGroup} className="mt-5 max-w-4xl" />

            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              <div className={CARD_CLASS}>
                <h3 className={H3_CLASS}>{includes.heading}</h3>
                <Bullets items={includes.items} />
              </div>
              <div className={CARD_CLASS}>
                <h3 className={H3_CLASS}>{scholarships.heading}</h3>
                <p className={CARD_TEXT}>{scholarships.text}</p>
              </div>
              <div className={CARD_CLASS}>
                <h3 className={H3_CLASS}>{loans.heading}</h3>
                <p className={CARD_TEXT}>{loans.text}</p>
              </div>
            </div>
          </div>

          <div className="mt-20">
            <h2 className={`${H2_CLASS} max-w-4xl`}>{AIOPS_CAREERS.heading}</h2>
            <Paragraph value={AIOPS_CAREERS.text} className="mt-5 max-w-4xl" />

            <h3 className={`mt-10 ${H3_CLASS}`}>{aiRoles.heading}</h3>
            <Table table={aiRoles.table} />

            <h3 className={`mt-12 ${H3_CLASS}`}>{opsRoles.heading}</h3>
            <Table table={opsRoles.table} />

            <div className="mt-12 grid gap-8 lg:grid-cols-2">
              <div className="min-w-0">
                <h3 className={H3_CLASS}>{industries.heading}</h3>
                <Bullets items={industries.items} />
              </div>
              <div className="min-w-0">
                <p className="text-base font-bold text-[#061b3a] sm:text-lg">{industries.tableIntro}</p>
                <Table table={industries.table} className="mt-4" />
              </div>
            </div>

            <div className="max-w-4xl">
              <h3 className={`mt-12 ${H3_CLASS}`}>{salary.heading}</h3>
              <Paragraph value={salary.text} className="mt-4" />

              <h3 className={`mt-12 ${H3_CLASS}`}>{growth.heading}</h3>
              <Table table={growth.table} />
            </div>
          </div>

          <div className="mt-20">
            <h2 className={H2_CLASS}>{AIOPS_PLACEMENTS.heading}</h2>
            <div className="mt-8 grid gap-8 lg:grid-cols-2">
              <div className="min-w-0">
                <h3 className={H3_CLASS}>{highlights.heading}</h3>
                <Table table={highlights.table} />
              </div>
              <div className="min-w-0">
                <p className="text-base font-bold text-[#061b3a] sm:text-lg">{highlights.domainIntro}</p>
                <Table table={highlights.domains} className="mt-4" />
              </div>
            </div>

            <div className="max-w-4xl">
              <h3 className={`mt-12 ${H3_CLASS}`}>{recruiters.heading}</h3>
              {recruiters.paragraphs.map((paragraph, index) => (
                <Paragraph key={index} value={paragraph} className={index === 0 ? "mt-4" : "mt-5"} />
              ))}

              <h3 className={`mt-12 ${H3_CLASS}`}>{internships.heading}</h3>
              <Paragraph value={internships.text} className="mt-4" />
              <Table table={internships.table} />
            </div>

            <h3 className={`mt-12 ${H3_CLASS}`}>{voices.heading}</h3>
            <div className="mt-6 grid gap-6 lg:grid-cols-3">
              {voices.quotes.map((voice) => (
                <figure key={voice.quote} className={CARD_CLASS}>
                  <blockquote className="text-base leading-7 text-slate-600">
                    {"“"}
                    {voice.quote}
                    {"”"}
                  </blockquote>
                  <figcaption className="mt-4 text-sm font-semibold text-[#061b3a]">({voice.by})</figcaption>
                </figure>
              ))}
            </div>
          </div>

          <div className="mt-20">
            <h2 className={`${H2_CLASS} max-w-4xl`}>{AIOPS_FACULTY.heading}</h2>
            <Paragraph value={AIOPS_FACULTY.text} className="mt-5 max-w-4xl" />
            <Table table={AIOPS_FACULTY.table} />
          </div>

          <div className="mt-20 max-w-4xl">
            <h2 className={H2_CLASS}>{AIOPS_WHO.heading}</h2>
            <Bullets items={AIOPS_WHO.items} />
          </div>
        </div>
      </section>

      <section id="ai-analytics-operations-faqs" className="bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className={H2_CLASS}>{AIOPS_FAQS.heading}</h2>
          <div className="mt-8 space-y-3">
            {AIOPS_FAQS.items.map((faq) => (
              <FaqEntry key={faq.question} question={faq.question} answer={faq.answer} level={3} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f8faff] px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className={H2_CLASS}>{AIOPS_APPLY.heading}</h2>
          <p className={`mt-5 ${BODY_CLASS}`}>{AIOPS_APPLY.text}</p>
          <ul className="mt-6 space-y-2">
            {AIOPS_APPLY.contact.map((line, index) => (
              <li key={index} className={BODY_CLASS}>
                <Rich value={line} />
              </li>
            ))}
          </ul>
          <FormButtons buttons={AIOPS_APPLY.buttons} className="mt-8" center />
        </div>
      </section>
    </>
  );
}
