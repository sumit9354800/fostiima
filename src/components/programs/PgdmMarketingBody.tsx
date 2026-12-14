import {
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
import type { RichText } from "@/data/program-content-types";
import {
  MKT_2027,
  MKT_ADMISSION,
  MKT_CAMPUS,
  MKT_CAREERS,
  MKT_CURRICULUM,
  MKT_FAQS,
  MKT_OVERVIEW,
  MKT_SPECIALIZATION,
  MKT_VS_MBA,
} from "@/data/pgdm-marketing-page-content";

// The /programs/pgdm-marketing body, below the hero: every approved section
// of the PGDM (Marketing) content document in its order
// (src/data/pgdm-marketing-page-content.ts). The opening sentence and the
// ten specializations come from the existing program data, as the document
// asks.

/** Body text inside a card (slightly smaller than the page's body text). */
function CardText({ value, className = "mt-5" }: { value: RichText; className?: string }) {
  return (
    <p className={`${className} text-base leading-7 text-slate-600`}>
      <Rich value={value} />
    </p>
  );
}

export default function PgdmMarketingBody({
  overview,
  specializations,
}: {
  overview: string;
  specializations: readonly string[];
}) {
  const { atAGlance, choose, neuroscience } = MKT_SPECIALIZATION;
  const { equivalence } = MKT_VS_MBA;

  return (
    <>
      <section className="bg-[#f8faff] px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-4xl">
            <h2 className={H2_CLASS}>{MKT_OVERVIEW.heading}</h2>
            <Paragraph value={overview} />
            <Paragraph value={MKT_OVERVIEW.text} />

            <h3 className={`mt-10 ${H3_CLASS}`}>{MKT_OVERVIEW.whoShouldApply.heading}</h3>
            <Paragraph value={MKT_OVERVIEW.whoShouldApply.text} className="mt-4" />
            <Bullets items={MKT_OVERVIEW.whoShouldApply.items} />
          </div>

          <div className="mt-16">
            <h2 className={`${H2_CLASS} max-w-4xl`}>{MKT_SPECIALIZATION.heading}</h2>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {specializations.map((subject) => (
                <div
                  key={subject}
                  className="group border border-slate-200 bg-white p-5 shadow-[0_8px_25px_rgba(6,27,58,0.05)] transition duration-300 hover:-translate-y-1 hover:border-[#d61f3c]/30 hover:shadow-[0_12px_30px_rgba(6,27,58,0.09)]"
                >
                  <div className="flex gap-3">
                    <span aria-hidden="true" className="mt-1 text-[#d61f3c] transition group-hover:translate-x-1">
                      ➤
                    </span>
                    <p className="font-medium leading-6 text-slate-700">{subject}</p>
                  </div>
                </div>
              ))}
            </div>

            <h3 className={`mt-12 ${H3_CLASS}`}>{atAGlance.heading}</h3>
            <Paragraph value={atAGlance.text} className="mt-4 max-w-4xl" />
            <Table table={atAGlance.table} />

            <div className="max-w-4xl">
              <LeadIn>{atAGlance.signals.leadIn}</LeadIn>
              <Bullets items={atAGlance.signals.items} className="mt-4" />
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              <div className={CARD_CLASS}>
                <h3 className={H3_CLASS}>{choose.heading}</h3>
                <p className="mt-4 text-base leading-7 text-slate-600">{choose.text}</p>
                <Numbered items={choose.items} />
                <p className="mt-5 text-base leading-7 text-slate-600">{choose.closing}</p>
              </div>

              <div className={CARD_CLASS}>
                <h3 className={H3_CLASS}>{neuroscience.heading}</h3>
                <p className="mt-4 text-base leading-7 text-slate-600">{neuroscience.text}</p>
                <Bullets items={neuroscience.items} />
                <p className="mt-5 text-base leading-7 text-slate-600">{neuroscience.closing}</p>
              </div>
            </div>
          </div>

          <div className="mt-20 max-w-4xl">
            <h2 className={H2_CLASS}>{MKT_CURRICULUM.heading}</h2>
            <Paragraph value={MKT_CURRICULUM.text} />
            <Bullets items={MKT_CURRICULUM.layers} />

            <LeadIn>{MKT_CURRICULUM.checks.leadIn}</LeadIn>
            <Bullets items={MKT_CURRICULUM.checks.items} className="mt-4" />

            <h3 className={`mt-10 ${H3_CLASS}`}>{MKT_CURRICULUM.skills.heading}</h3>
            <Paragraph value={MKT_CURRICULUM.skills.text} className="mt-4" />
            <Bullets items={MKT_CURRICULUM.skills.items} />

            <LeadIn>{MKT_CURRICULUM.skills.promotions.leadIn}</LeadIn>
            <Bullets items={MKT_CURRICULUM.skills.promotions.items} className="mt-4" />
          </div>

          <div className="mt-20">
            <div className="max-w-4xl">
              <h2 className={H2_CLASS}>{MKT_CAREERS.heading}</h2>
              <Paragraph value={MKT_CAREERS.text} />
              <Bullets items={MKT_CAREERS.ladder} />
            </div>

            <h3 className={`mt-12 ${H3_CLASS}`}>{MKT_CAREERS.roles.heading}</h3>
            <div className="mt-6 grid gap-6 lg:grid-cols-2">
              {MKT_CAREERS.roles.functions.map((role) => (
                <div key={role.heading} className={CARD_CLASS}>
                  <h4 className={H4_CLASS}>{role.heading}</h4>
                  <p className="mt-3 text-base leading-7 text-slate-600">{role.text}</p>
                </div>
              ))}
            </div>

            <div className="max-w-4xl">
              <h3 className={`mt-12 ${H3_CLASS}`}>{MKT_CAREERS.placements.heading}</h3>
              <Paragraph value={MKT_CAREERS.placements.text} className="mt-4" />
              <LeadIn>{MKT_CAREERS.placements.claims.leadIn}</LeadIn>
              <Bullets items={MKT_CAREERS.placements.claims.items} className="mt-4" />
            </div>
          </div>

          <div className="mt-20 max-w-4xl">
            <h2 className={H2_CLASS}>{MKT_VS_MBA.heading}</h2>
            <Paragraph value={MKT_VS_MBA.text} />

            <h3 className={`mt-10 ${H3_CLASS}`}>{equivalence.heading}</h3>
            {equivalence.paragraphs.map((paragraph, index) => (
              <Paragraph key={index} value={paragraph} className={index === 0 ? "mt-4" : "mt-5"} />
            ))}
            <Bullets items={equivalence.items} />

            <div className={`mt-8 ${CARD_CLASS}`}>
              <h4 className={H4_CLASS}>{equivalence.verify.heading}</h4>
              <p className="mt-3 text-base leading-7 text-slate-600">{equivalence.verify.text}</p>
              <Bullets items={equivalence.verify.items} />
            </div>
          </div>

          <div className="mt-20">
            <div className="max-w-4xl">
              <h2 className={H2_CLASS}>{MKT_ADMISSION.heading}</h2>
              <LeadIn className="mt-6">{MKT_ADMISSION.documents.leadIn}</LeadIn>
              <Bullets items={MKT_ADMISSION.documents.items} className="mt-4" />

              <h3 className={`mt-10 ${H3_CLASS}`}>{MKT_ADMISSION.exams.heading}</h3>
              <Paragraph value={MKT_ADMISSION.exams.text} className="mt-4" />
            </div>
            <Table table={MKT_ADMISSION.exams.table} />
            <div className="max-w-4xl">
              <Paragraph value={MKT_ADMISSION.exams.closing} />

              <h3 className={`mt-10 ${H3_CLASS}`}>{MKT_ADMISSION.process.heading}</h3>
              <LeadIn className="mt-4">{MKT_ADMISSION.process.leadIn}</LeadIn>
              <Bullets items={MKT_ADMISSION.process.items} className="mt-4" />
            </div>
          </div>

          <div className="mt-20 max-w-4xl">
            <h2 className={H2_CLASS}>{MKT_CAMPUS.heading}</h2>
            <Paragraph value={MKT_CAMPUS.text} />
            <Bullets items={MKT_CAMPUS.clusters} />
            <Paragraph value={MKT_CAMPUS.expressway} />
            <LeadIn>{MKT_CAMPUS.questions.leadIn}</LeadIn>
            <Bullets items={MKT_CAMPUS.questions.items} className="mt-4" />
            <Paragraph value={MKT_CAMPUS.lifeAt} className="mt-6" />
          </div>

          <div className="mt-20">
            <div className="max-w-4xl">
              <h2 className={H2_CLASS}>{MKT_2027.heading}</h2>
              <Paragraph value={MKT_2027.text} />
              <Bullets items={MKT_2027.shifts} />
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              <div className={CARD_CLASS}>
                <h3 className={H3_CLASS}>{MKT_2027.ai.heading}</h3>
                <CardText value={MKT_2027.ai.text} className="mt-4" />
                <Bullets items={MKT_2027.ai.items} />
              </div>

              <div className={CARD_CLASS}>
                <h3 className={H3_CLASS}>{MKT_2027.dpdp.heading}</h3>
                <p className="mt-4 text-base leading-7 text-slate-600">{MKT_2027.dpdp.text}</p>
                <Bullets items={MKT_2027.dpdp.stages} />
                <CardText value={MKT_2027.dpdp.penalties} />
                <p className="mt-5 text-base font-semibold leading-7 text-[#061b3a]">{MKT_2027.dpdp.changesLeadIn}</p>
                <Bullets items={MKT_2027.dpdp.changes} className="mt-3" />
              </div>

              <div className={CARD_CLASS}>
                <h3 className={H3_CLASS}>{MKT_2027.claims.heading}</h3>
                {MKT_2027.claims.paragraphs.map((paragraph, index) => (
                  <CardText key={index} value={paragraph} className={index === 0 ? "mt-4" : "mt-5"} />
                ))}
                <Bullets items={MKT_2027.claims.items} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="pgdm-marketing-faqs" className="bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className={H2_CLASS}>{MKT_FAQS.heading}</h2>
          <div className="mt-8 space-y-3">
            {MKT_FAQS.items.map((faq) => (
              <FaqEntry key={faq.question} question={faq.question} answer={faq.answer} level={3} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
