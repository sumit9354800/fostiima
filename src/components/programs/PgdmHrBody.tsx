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
} from "@/components/programs/ContentBlocks";
import {
  HR_ADMISSION,
  HR_APPLY,
  HR_BUTTONS,
  HR_CAREERS,
  HR_CURRICULUM,
  HR_DUAL,
  HR_FAQS,
  HR_FEES,
  HR_FORMATS,
  HR_OVERVIEW,
  HR_RECOGNITION,
  HR_SPECIALISATIONS,
  HR_WHY,
} from "@/data/pgdm-hr-page-content";

// The /programs/pgdm-human-resource-management body, below the hero: every
// approved section of the HR page copy in its order
// (src/data/pgdm-hr-page-content.ts).

const CARD_TEXT = "mt-3 text-base leading-7 text-slate-600";

export default function PgdmHrBody() {
  const { fullForm, highlights, whoShouldApply } = HR_OVERVIEW;

  return (
    <>
      <section className="bg-[#f8faff] px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-4xl">
            <h2 className={H2_CLASS}>{HR_OVERVIEW.heading}</h2>
            <Paragraph value={HR_OVERVIEW.text} />
          </div>

          <div className="mt-9 grid gap-6 lg:grid-cols-3">
            <div className={CARD_CLASS}>
              <h3 className={H3_CLASS}>{fullForm.heading}</h3>
              <Bullets items={fullForm.items} />
            </div>
            <div className={CARD_CLASS}>
              <h3 className={H3_CLASS}>{highlights.heading}</h3>
              <Bullets items={highlights.items} />
            </div>
            <div className={CARD_CLASS}>
              <h3 className={H3_CLASS}>{whoShouldApply.heading}</h3>
              <Bullets items={whoShouldApply.items} />
            </div>
          </div>

          <div className="mt-20">
            <h2 className={`${H2_CLASS} max-w-4xl`}>{HR_SPECIALISATIONS.heading}</h2>
            {HR_SPECIALISATIONS.groups.map((group) => (
              <div key={group.heading} className="mt-10">
                <h3 className={H3_CLASS}>{group.heading}</h3>
                <div className="mt-5 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {group.areas.map((area) => (
                    <div key={area.heading} className={CARD_CLASS}>
                      <h4 className={H4_CLASS}>{area.heading}</h4>
                      <p className={CARD_TEXT}>{area.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-20 max-w-4xl">
            <h2 className={H2_CLASS}>{HR_CURRICULUM.heading}</h2>
            <h3 className={`mt-8 ${H3_CLASS}`}>{HR_CURRICULUM.structure.heading}</h3>
            <Paragraph value={HR_CURRICULUM.structure.text} className="mt-4" />
            <h3 className={`mt-10 ${H3_CLASS}`}>{HR_CURRICULUM.skills.heading}</h3>
            <Bullets items={HR_CURRICULUM.skills.items} />
          </div>

          <div className="mt-16 max-w-4xl">
            <h2 className={H2_CLASS}>{HR_DUAL.heading}</h2>
            <Paragraph value={HR_DUAL.text} />
          </div>

          <div className="mt-20">
            <h2 className={`${H2_CLASS} max-w-4xl`}>{HR_ADMISSION.heading}</h2>
            <div className="mt-9 grid gap-6 lg:grid-cols-2">
              <div className={CARD_CLASS}>
                <h3 className={H3_CLASS}>{HR_ADMISSION.eligibility.heading}</h3>
                <Bullets items={HR_ADMISSION.eligibility.items} />
              </div>
              <div className={CARD_CLASS}>
                <h3 className={H3_CLASS}>{HR_ADMISSION.exams.heading}</h3>
                <p className={`mt-5 ${CARD_TEXT}`}>{HR_ADMISSION.exams.text}</p>
              </div>
              <div className={CARD_CLASS}>
                <h3 className={H3_CLASS}>{HR_ADMISSION.selection.heading}</h3>
                <Numbered items={HR_ADMISSION.selection.steps} />
                <p className={`mt-5 ${CARD_TEXT}`}>{HR_ADMISSION.selection.note}</p>
              </div>
              <div className={CARD_CLASS}>
                <h3 className={H3_CLASS}>{HR_ADMISSION.documents.heading}</h3>
                <Bullets items={HR_ADMISSION.documents.items} />
                <Paragraph value={HR_ADMISSION.dates} className="mt-5" />
              </div>
            </div>
          </div>

          <div className="mt-20">
            <h2 className={`${H2_CLASS} max-w-4xl`}>{HR_FEES.heading}</h2>
            <div className="mt-9 grid gap-6 lg:grid-cols-3">
              <div className={CARD_CLASS}>
                <h3 className={H3_CLASS}>{HR_FEES.total.heading}</h3>
                <Paragraph value={HR_FEES.total.text} className="mt-4" />
              </div>
              <div className={CARD_CLASS}>
                <h3 className={H3_CLASS}>{HR_FEES.includes.heading}</h3>
                <Bullets items={HR_FEES.includes.items} />
              </div>
              <div className={CARD_CLASS}>
                <h3 className={H3_CLASS}>{HR_FEES.selectGroup.heading}</h3>
                <Paragraph value={HR_FEES.selectGroup.text} className="mt-4" />
              </div>
            </div>
          </div>

          <div className="mt-20 max-w-4xl">
            <h2 className={H2_CLASS}>{HR_CAREERS.heading}</h2>
            <h3 className={`mt-8 ${H3_CLASS}`}>{HR_CAREERS.roles.heading}</h3>
            <Bullets items={HR_CAREERS.roles.items} />
            <Paragraph value={HR_CAREERS.roles.growth} />
            <h3 className={`mt-10 ${H3_CLASS}`}>{HR_CAREERS.recruiters.heading}</h3>
            <Paragraph value={HR_CAREERS.recruiters.text} className="mt-4" />
            <h3 className={`mt-10 ${H3_CLASS}`}>{HR_CAREERS.support.heading}</h3>
            <Paragraph value={HR_CAREERS.support.text} className="mt-4" />
          </div>

          <div className="mt-20 max-w-4xl">
            <h2 className={H2_CLASS}>{HR_RECOGNITION.heading}</h2>
            <Bullets items={HR_RECOGNITION.items} />
          </div>

          <div className="mt-16 max-w-4xl">
            <h2 className={H2_CLASS}>{HR_FORMATS.heading}</h2>
            <Paragraph value={HR_FORMATS.text} />
            <Bullets items={HR_FORMATS.items} />
            <Paragraph value={HR_FORMATS.closing} />
          </div>

          <div className="mt-16 max-w-4xl">
            <h2 className={H2_CLASS}>{HR_WHY.heading}</h2>
            <Bullets items={HR_WHY.items} />
          </div>
        </div>
      </section>

      <section id="pgdm-hr-faqs" className="bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className={H2_CLASS}>{HR_FAQS.heading}</h2>
          <div className="mt-8 space-y-3">
            {HR_FAQS.items.map((faq) => (
              <FaqEntry key={faq.question} question={faq.question} answer={faq.answer} level={3} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f8faff] px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h4 className={H2_CLASS}>{HR_APPLY.heading}</h4>
          <p className={`mt-5 ${BODY_CLASS}`}>{HR_APPLY.text}</p>
          <FormButtons buttons={HR_BUTTONS} className="mt-8" center />
        </div>
      </section>
    </>
  );
}
