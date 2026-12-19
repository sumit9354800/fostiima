// Content for /awards-accreditation from
// "Awards & Accreditations Page – SEO Content & Replacement Guide.docx"
// (project root). Every string is copied from the document's "NEW TEXT (paste
// this)" boxes as written (punctuation, en dashes and curly apostrophes
// included). The "H1" / "H2" / "H3" / "Para" labels in the document are tag
// instructions, not text. Do not reword here.

/** DOCX 1A. Shown as "Awards" + red "& Accreditations" (as before) + the rest. */
export const AWARDS_HERO = {
  h1: "Awards & Accreditations – AICTE Approved Institute in Delhi",
  /** Part of the H1 shown in red, as on the previous heading. */
  h1Accent: "& Accreditations",
  /** DOCX 1B. */
  intro:
    "Awards and accreditations reflect the recognition an institute has earned from national education bodies. As an AICTE approved institute in Delhi, FOSTIIMA Business School keeps these records open for students and parents to view. This page brings together its NBA record and its AICTE Extension of Approval records for each academic year.",
} as const;

/** DOCX 2B: under the "Approval Records" heading, above the three cards. */
export const APPROVAL_RECORDS_INTRO =
  "Below are FOSTIIMA’s NBA record for 2025–26 and its AICTE Extension of Approval records for the academic years 2025–26 and 2026–27.";

/** DOCX section 3 (new section after the Approval Records cards). */
export const AWARDS_FAQ_HEADING = "Frequently Asked Questions about FOSTIIMA as an AICTE Approved Institute in Delhi";

export const AWARDS_FAQS = [
  {
    id: "awards-faq-is-aicte-approved",
    question: "Is FOSTIIMA an AICTE approved institute in Delhi?",
    answer:
      "Yes. FOSTIIMA Business School in Dwarka, New Delhi, is AICTE approved. Its approval records are listed on this page.",
  },
  {
    id: "awards-faq-aicte-records",
    question: "Which AICTE approval records are available on this page?",
    answer:
      "The page lists FOSTIIMA’s AICTE approval records for the academic years 2025–26 and 2026–27.",
  },
  {
    id: "awards-faq-aicte-2026-27",
    question: "What does the AICTE Approval 2026–27 record show?",
    answer:
      "It records the institution’s online application for Extension of Approval for the academic year 2026–27.",
  },
  {
    id: "awards-faq-nba-record",
    question: "Does FOSTIIMA have an NBA record?",
    answer:
      "Yes. The page lists FOSTIIMA’s NBA (National Board of Accreditation) record for 2025–26.",
  },
  {
    id: "awards-faq-location",
    question: "Where is this AICTE approved institute in Delhi located?",
    answer:
      "FOSTIIMA Business School is at Plot No. HAF-1, Dwarka Sector 9, New Delhi – 110077.",
  },
  {
    id: "awards-faq-contact",
    question: "How can I contact FOSTIIMA about its approvals and accreditations?",
    answer:
      "Email admissions@fostiima.org or call +91-76783 91245 or 011-46126000, between 9:00 am and 6:00 pm.",
  },
] as const;
