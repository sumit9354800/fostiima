// Blog post /blog/mba-entrance-exams-2027-cat-vs-xat-vs-cmat-vs-mat.
// Source: "FOSTIIMA_Blog_3_MBA_Entrance_Exams_2027_FINAL.docx" (December 2026).
//
// The post itself is created in the Admin panel (CMS database). This file holds:
// - the values the post's SEO entry and BlogPosting/FAQPage JSON-LD use, and
// - MBA_ENTRANCE_EXAMS_2027_BLOCKS: the post body in the exact shape the Admin
//   blog API stores ({ type, content, level?, data? }), so the visible post and
//   its JSON-LD come from the same text.
// If the post is edited in the Admin panel, update this file to match.
//
// Deliberately NOT included (see the Blog 3 implementation report):
// - the author notes (SEO details, cannibalisation fix, fact-check notes);
// - the DOCX's embedded JPG (not approved as the cover) and the two graphics
//   (files not supplied). Their alt texts are kept in MBA_ENTRANCE_EXAMS_2027_IMAGES.

export const MBA_ENTRANCE_EXAMS_2027_SLUG = "mba-entrance-exams-2027-cat-vs-xat-vs-cmat-vs-mat";

export const MBA_ENTRANCE_EXAMS_2027_PATH = `/blog/${MBA_ENTRANCE_EXAMS_2027_SLUG}`;

export const MBA_ENTRANCE_EXAMS_2027_URL = `https://www.fostiima.org${MBA_ENTRANCE_EXAMS_2027_PATH}`;

export const MBA_ENTRANCE_EXAMS_2027_BLOG = {
  // H1 (the post title in the Admin panel).
  headline: "MBA Entrance Exams 2027: CAT vs XAT vs CMAT vs MAT vs CUET PG, Which One Should You Take?",
  metaTitle: "MBA Entrance Exams 2027: CAT vs XAT vs CMAT vs MAT",
  metaDescription:
    "Not sure which MBA entrance exam to take for 2027? Compare CAT, XAT, CMAT, MAT and CUET PG on pattern, difficulty, dates and college options.",
  ogTitle: "MBA Entrance Exams 2027: CAT vs XAT vs CMAT vs MAT",
  ogDescription:
    "A simple side-by-side comparison of CAT, XAT, CMAT, MAT and CUET PG, with a clear way to pick the exam that fits your profile.",
  // Excerpt proposal, built only from the two intro paragraphs (no new claims).
  excerpt:
    "The 2027 MBA season can feel like alphabet soup. This guide compares CAT, XAT, CMAT, MAT and CUET PG side by side and ends with a simple way to decide which exam fits your profile, your timeline and the colleges you want.",
  category: "MBA Entrance Exams",
  author: "FOSTIIMA Business School",
  // Primary and supporting keywords from the DOCX.
  keywords: [
    "mba entrance exams 2027",
    "cat vs xat vs cmat vs mat",
    "which mba entrance exam",
    "mba entrance exam comparison",
  ],
} as const;

// File names and alt texts from DOCX section 5. None of these files exist yet.
export const MBA_ENTRANCE_EXAMS_2027_IMAGES = {
  cover: {
    fileName: "mba-entrance-exams-2027-comparison.webp",
    size: "1200 x 630",
    alt: "Comparison of CAT, XAT, CMAT, MAT and CUET PG MBA entrance exams for 2027",
  },
  comparisonTable: {
    fileName: "mba-entrance-exam-comparison-table.webp",
    alt: "Side-by-side table showing conductor, date and format of five MBA entrance exams",
  },
  decisionFlowchart: {
    fileName: "mba-entrance-exam-decision-flowchart.webp",
    alt: "Flowchart helping students choose an MBA entrance exam based on their target college",
  },
} as const;

// Date-sensitive. DOCX wording, which matches the CAT 2026 Information Bulletin
// ("likely to be declared by the first week of January, 2027"). The official
// result status could not be confirmed from iimcat.ac.in on 2026-12-23: confirm
// it there before publishing and update this one cell if the result is out.
export const CAT_2026_KEY_DATE = "Held 29 Nov 2026; result expected in early Jan 2027";

export const MBA_ENTRANCE_EXAMS_2027_FAQ_HEADING = "Frequently Asked Questions";

// DOCX section 3, word for word (Q1–Q6 prefixes kept as the client wrote them).
export const MBA_ENTRANCE_EXAMS_2027_FAQS = [
  {
    question: "Q1. Which MBA entrance exam is the easiest to crack?",
    answer:
      "No exam is easy in absolute terms. CAT and XAT attract the toughest competition, while CMAT and MAT are generally seen as more accessible. What matters most is the cut-off of the colleges you want, so check which scores each college accepts before you choose.",
  },
  {
    question: "Q2. Can I still take an entrance exam for 2027 admission after CAT?",
    answer:
      "Yes. XAT is on 3 January 2027, CMAT is on 11 February 2027, and MAT runs several sessions a year. Registration for some of these may already be closed, so confirm the current status on each official website.",
  },
  {
    question: "Q3. Is CAT compulsory for MBA or PGDM admission in Delhi NCR?",
    answer:
      "No. CAT is needed for the IIMs and some other institutes, but many AICTE-approved PGDM colleges also accept XAT, CMAT or MAT scores, and some run their own selection process. Check each college’s admission page for the exams it accepts.",
  },
  {
    question: "Q4. Can one entrance exam score be used for many colleges?",
    answer:
      "Yes. A valid score can be sent to every college that accepts that exam. Each college then runs its own shortlisting, usually followed by a group discussion and personal interview.",
  },
  {
    question: "Q5. Should I take CMAT or MAT?",
    answer:
      "Many students take both. CMAT is held by NTA once a year, while MAT is held in several sessions a year, which gives you more chances to retake. Pick based on your timeline and the colleges on your list.",
  },
  {
    question: "Q6. Is a CUET PG score valid for PGDM colleges?",
    answer:
      "CUET PG scores are generally used by universities that take part in CUET PG for their MBA programmes. Autonomous PGDM institutes usually rely on CAT, XAT, CMAT, MAT or their own tests, so confirm before you depend on it.",
  },
] as const;

// DOCX section 4.
export const MBA_ENTRANCE_EXAMS_2027_CTA = {
  text: '<strong>Planning for the 2027–29 PGDM batch? Check accepted scores and the admission steps on the <a href="https://www.fostiima.org/how-to-apply">How to Apply</a> page, then apply to FOSTIIMA Business School or talk to our admissions team today.</strong>',
  buttonLabel: "Apply Now",
  buttonHref: "https://www.fostiima.org/how-to-apply",
} as const;

// One block as the Admin blog API stores it.
export type CmsBlockPayload = {
  type: "heading" | "paragraph" | "table" | "list" | "cta";
  content: string;
  level?: 2 | 3;
  data?: Record<string, unknown>;
};

const link = (href: string, text: string) => `<a href="${href}">${text}</a>`;
const h2 = (content: string): CmsBlockPayload => ({ type: "heading", content, level: 2 });
const p = (content: string): CmsBlockPayload => ({ type: "paragraph", content });

// Post body, in order. Section headings are H2 (the DOCX styles every content
// heading the same); FAQ questions are H3 under the H2 FAQ heading.
export const MBA_ENTRANCE_EXAMS_2027_BLOCKS: readonly CmsBlockPayload[] = [
  p("If you are finishing graduation or already working, the 2027 MBA season can feel like alphabet soup. CAT was held on 29 November 2026, but XAT, CMAT and MAT are still ahead, and CUET PG runs on its own calendar. The useful question is not “which exam is the toughest?” but “which exam fits my profile, my timeline and the colleges I want?”"),
  p("This guide compares the five exams side by side and ends with a simple way to decide. Dates were checked in December 2026 and can change, so confirm each one on the official website before you register."),

  h2("The five exams at a glance"),
  {
    type: "table",
    content: "",
    data: {
      headers: ["Exam", "Conducted by", "Key date", "Format", "Best suited for"],
      rows: [
        ["CAT", "IIMs (IIM Indore conducted 2026)", CAT_2026_KEY_DATE, "Computer-based, 2 hours, three sections (VARC, DILR, QA)", "IIMs and top-ranked B-schools"],
        ["XAT", "XLRI Jamshedpur", "3 Jan 2027, 2 pm to 5 pm", "Computer-based, 3 hours, includes Decision Making", "XLRI and many private B-schools"],
        ["CMAT", "NTA", "11 February 2027 (Thursday), as per NTA", "Computer-based, 3 hours, 100 questions", "AICTE-approved management institutes"],
        ["MAT", "AIMA", "Several sessions a year; December 2026 sessions on 20 and 27 Dec", "Paper-based and computer-based options, 200 questions in 150 minutes", "Wide range of mid-tier and private colleges"],
        ["CUET PG", "NTA", "Announced by NTA each year", "Computer-based, subject-wise papers", "MBA programmes of participating universities"],
      ],
    },
  },

  h2("CAT: the IIM gateway"),
  p("CAT is the most competitive of the five because every serious IIM aspirant sits it. The paper tests verbal ability and reading comprehension, data interpretation and logical reasoning, and quantitative ability. A strong CAT percentile opens the widest set of doors, but the competition also means a good score can still miss a particular cut-off."),
  p(`If you already wrote CAT 2026, your next step is to read your percentile correctly. Our guide to ${link("https://www.fostiima.org/blog/cat-score-vs-percentile-percentile-data-and-insights", "CAT score vs percentile")} explains how raw marks convert, and the list of ${link("https://www.fostiima.org/blog/best-mba-colleges-accepting-cat-scores", "MBA colleges accepting CAT scores")} shows where that percentile can take you.`),

  h2("XAT: decision-making under pressure"),
  p(`XAT is run by XLRI and stands out for its Decision Making section, which tests how you judge situations that have no single clean answer. It also carries a general knowledge section and an essay that some institutes consider during selection. Students who enjoy case-style thinking often find XAT a better fit than a pure speed-and-accuracy test. For syllabus basics, see our ${link("https://www.fostiima.org/blog/xat-2025-notification-registration-exam-dates-pattern-syllabus-preparation-tips", "XAT exam guide")}.`),

  h2("CMAT: the NTA route to AICTE-approved colleges"),
  p(`CMAT is conducted by the National Testing Agency as a computer-based test with 100 questions across five sections: quantitative techniques, logical reasoning and data interpretation, language comprehension, general awareness, and innovation and entrepreneurship. Many AICTE-approved institutes accept it, which makes it a practical second or third score. See which colleges use it in ${link("https://www.fostiima.org/blog/best-mba-colleges-accepting-cmat-score-in-delhi", "MBA colleges accepting CMAT scores in Delhi")}.`),

  h2("MAT: the flexible one"),
  p("MAT is conducted by AIMA and is offered in multiple sessions through the year, in both paper-based and computer-based modes. That flexibility is its biggest advantage: if one session goes badly, another is usually not far away. It is widely accepted across private B-schools, though each college decides its own cut-off."),

  // Heading kept exactly as in the DOCX ("programmers"); see the report.
  h2("CUET PG: for university MBA programmers"),
  p(`CUET PG is used by universities that take part in the NTA process for their postgraduate programmes, including MBA. It is a different track from CAT, XAT, CMAT and MAT, so treat it as a separate plan. Our ${link("https://www.fostiima.org/blog/the-cuet-pg-mba-syllabus-2025-preparation", "CUET PG MBA syllabus guide")} covers what the paper includes. Autonomous PGDM institutes generally do not use it, so check before you rely on it.`),

  h2("How to choose: match the exam to your profile"),
  {
    type: "table",
    content: "",
    data: {
      headers: ["If this describes you", "Start with", "Add as backup"],
      rows: [
        ["You are aiming for an IIM or a top-ranked B-school", "CAT", "XAT, then CMAT"],
        ["You think well in case-style situations and want XLRI-type programmes", "XAT", "CAT"],
        ["You want an AICTE-approved PGDM in Delhi NCR and need a quick turnaround", "CMAT", "MAT"],
        ["You want multiple attempts within one admission season", "MAT", "CMAT"],
        ["You prefer a university MBA programme", "CUET PG", "MAT or CMAT"],
      ],
    },
  },

  h2("Can you take more than one exam?"),
  p("Yes, and most serious applicants do. A sensible stack is one primary exam, one national backup and one flexible backup. Avoid booking more than three exams in a single season: spreading preparation too thin usually costs more percentile points than a fourth attempt gains."),
  p("If your CAT result falls short of your target, you still have time. XAT, CMAT and MAT results can be ready before many colleges close their final rounds."),

  h2("Four mistakes aspirants make"),
  {
    type: "list",
    content: "",
    data: {
      ordered: false,
      items: [
        "<strong>Choosing by difficulty rumours.</strong> An exam that feels easier on paper can still have a high cut-off at your target college.",
        "<strong>Ignoring the college’s accepted-exam list.</strong> A great score is useless if the college does not accept that exam.",
        `<strong>Forgetting the second round.</strong> Most colleges shortlist on score and then decide through a group discussion and personal interview. Practise with our ${link("https://www.fostiima.org/blog/gd-topics-group-discussion-topics-for-mba-admission-2024", "GD topics for MBA admission")}.`,
        "<strong>Registering late.</strong> Several 2027 registration windows have already closed or are about to, so check deadlines first.",
      ],
    },
  },

  h2("Is CAT compulsory for PGDM in Delhi NCR?"),
  p(`No. CAT is required for the IIMs and some other institutes, but many AICTE-approved PGDM colleges accept XAT, CMAT or MAT as well, and some use their own selection process. Before you plan, check the college’s eligibility rules, for example in our ${link("https://www.fostiima.org/blog/mba-eligibility-admission-criteria-minimum-qualification-and-percentage-entrance-exams-2024", "MBA eligibility criteria guide")}.`),

  h2("What your score unlocks at FOSTIIMA"),
  // Includes the DOCX's last sentence and link exactly as written. The linked
  // page (/mba-colleges-in-delhi-without-cat) did not exist yet on 2026-12-23;
  // the sentence itself says "Once our dedicated page is live".
  p(`FOSTIIMA Business School in Dwarka offers a two-year, AICTE-approved ${link("https://www.fostiima.org/programs/pgdm", "PGDM")}. The entrance scores accepted for the 2027–29 batch, the documents you need and the group discussion and interview stages are listed on the ${link("https://www.fostiima.org/how-to-apply", "How to Apply")} page, and you can view the institute’s approval records on the ${link("https://www.fostiima.org/awards-accreditation", "awards and accreditation")} page. Once our dedicated page is live, you can also read about ${link("https://www.fostiima.org/mba-colleges-in-delhi-without-cat", "MBA colleges in Delhi without CAT")}.`),

  h2("Quick decision checklist"),
  {
    type: "list",
    content: "",
    data: {
      ordered: true,
      items: [
        "Write down your five target colleges.",
        "List the exams each one accepts.",
        "Pick the one exam that appears on most lists, then add one backup.",
        "Mark registration, exam and result dates on one calendar.",
        "Start group discussion and interview practice before results arrive.",
      ],
    },
  },

  h2(MBA_ENTRANCE_EXAMS_2027_FAQ_HEADING),
  ...MBA_ENTRANCE_EXAMS_2027_FAQS.flatMap((faq): CmsBlockPayload[] => [
    { type: "heading", content: faq.question, level: 3 },
    p(faq.answer),
  ]),

  { type: "cta", content: "", data: { ...MBA_ENTRANCE_EXAMS_2027_CTA } },
];
