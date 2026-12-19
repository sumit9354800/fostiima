// Content for /placement/summer-internship from
// "Summer Internship Page – SEO Content & Replacement Guide.docx" (project
// root). Every string is copied from the document's "NEW TEXT (paste this)"
// boxes as written (spelling, punctuation, en dashes and curly quotes
// included). The "H1" / "H2" / "H3" / "Para" labels in the document are tag
// instructions and are not part of the text. Do not reword here.
//
// The batch-specific paragraphs for 2024–2026 (section 3B and the new Key
// Highlights text, 4B) are on that batch in src/data/placement/summer-internship.ts.

/** DOCX 1A. The H1 is shown with "(SIP)" in red, as before; the words are the document's. */
export const SUMMER_INTERNSHIP_HERO = {
  h1: "PGDM Summer Internship in Delhi – Summer Internship Programme (SIP)",
  h1Accent: "(SIP)",
  /** DOCX 1B. */
  intro:
    "The PGDM summer internship in Delhi at FOSTIIMA Business School gives students hands-on industry exposure as part of their management education. Through the Summer Internship Programme (SIP), students apply classroom learning to real business work in their chosen specialisation. Explore the specialisation-wise profile of FOSTIIMA students across different summer internship batches.",
} as const;

/** DOCX section 5 (new section after Key Highlights). */
export const SUMMER_INTERNSHIP_FAQ_HEADING = "Frequently Asked Questions about PGDM Summer Internship in Delhi";

export const SUMMER_INTERNSHIP_FAQS = [
  {
    id: "sip-faq-what-is-sip",
    question: "What is the PGDM summer internship at FOSTIIMA?",
    answer:
      "The Summer Internship Programme (SIP) is part of FOSTIIMA’s PGDM. Students work with organisations and gain practical industry exposure in their area of specialisation.",
  },
  {
    id: "sip-faq-specialisations-covered",
    question: "Which specialisations are covered in the PGDM summer internship in Delhi at FOSTIIMA?",
    answer:
      "Students intern in Finance, HR, Marketing & Sales (including Digital Marketing), Operations & Logistics, and Research & Consulting.",
  },
  {
    id: "sip-faq-most-interns-2024-2026",
    question: "Which specialisation had the most interns in the 2024–2026 batch?",
    answer:
      "Marketing & Sales (including Digital Marketing) had the most, at 45% of students, followed by Finance at 35%.",
  },
  {
    id: "sip-faq-internship-domains",
    question: "In which domains did FOSTIIMA students do their summer internships?",
    answer:
      "Students of the 2024–2026 batch interned in domains such as consulting, human resources, logistics operations and manufacturing.",
  },
  {
    id: "sip-faq-other-batches",
    question: "Can I see summer internship data for other batches?",
    answer:
      "Yes. Use the “Select Batch” dropdown on this page to view the specialisation-wise internship data for each SIP batch.",
  },
  {
    id: "sip-faq-learn-more",
    question: "How can I learn more about the PGDM summer internship in Delhi at FOSTIIMA?",
    answer:
      "Contact the admissions team at admissions@fostiima.org or +91-76783 91245.",
  },
] as const;

/** DOCX 3B: shown under the 2024–2026 batch heading. */
export const SIP_2024_2026_INTRO =
  "The 2024–2026 batch interned across five specialisations, with Marketing & Sales (including Digital Marketing) and Finance taking the largest share of students. Others interned in Research & Consulting, HR, and Operations & Logistics. The table and chart below show the full specialisation-wise distribution.";

/** DOCX 4B: replaces the 2024–2026 Key Highlights paragraph. */
export const SIP_2024_2026_HIGHLIGHTS =
  "The 2024–2026 batch at FOSTIIMA gained strong industry exposure through their summer internships. Students interned in domains such as consulting, human resources, logistics operations and manufacturing. For the batch, the internship was a valuable first step into the corporate world.";
