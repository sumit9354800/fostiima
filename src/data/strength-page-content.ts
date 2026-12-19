// Content for /fostiima-strength from
// "FOSTIIMA Strength Page – SEO Content & Replacement Guide.docx" (project
// root). Every string is copied from the document's "NEW TEXT (paste this)"
// boxes as written (punctuation and curly apostrophes included). The "H1" …
// "H4" / "Para" labels in the document are tag instructions, not text. Do not
// reword here. Text the document says to keep stays in the components and
// in src/data/strength.ts.

/** DOCX 1A. "FOSTIIMA" stays in red, as in the previous heading. */
export const STRENGTH_HERO = {
  h1: "The FOSTIIMA Difference for Students Exploring MBA Colleges with International Exposure",
  h1Accent: "FOSTIIMA",
  /** DOCX 1B. */
  intro:
    "If you are exploring MBA colleges with international exposure, look for a program that helps you build a broader business outlook. At FOSTIIMA Business School, New Delhi, students learn from faculty with IIM backgrounds and corporate experience, study a curriculum that is reviewed periodically, and connect with an alumni network working across Indian and transnational corporations. Together, these help students develop the skills and perspective that today’s business environment demands.",
} as const;

/** Section headings the DOCX replaces (3A, 3C, 4A, 5A). */
export const STRENGTH_HEADINGS = {
  faculty: "Faculty Who Bring Industry Experience into the Classroom",
  facultyMethodology: "A Blend of Theory and Experiential Learning",
  curriculum: "A Contemporary Curriculum Built for Industry",
  corporateLinkages: "Connections with Indian and Transnational Companies",
} as const;

/** DOCX section 7 (new section after the Placement Highlight box). */
export const STRENGTH_FAQ_HEADING = "Frequently Asked Questions About MBA Colleges with International Exposure";

export const STRENGTH_FAQS = [
  {
    id: "strength-faq-what-to-look-for",
    question: "What should I look for in MBA colleges with international exposure?",
    answer:
      "Look at how the program connects you to the wider business world. This can include faculty with corporate experience, contact with multinational companies, an alumni network across industries and a curriculum that keeps pace with business trends. Ask each college exactly what it offers before you apply.",
  },
  {
    id: "strength-faq-broader-outlook",
    question: "How does FOSTIIMA help students develop a broader business outlook?",
    answer:
      "Students connect with FOSTIIMA’s Pan IIT-IIM alumni network, whose members work in Indian and transnational corporations. They also interact with industry professionals and learn from faculty with corporate experience.",
  },
  {
    id: "strength-faq-who-teaches",
    question: "Who teaches at FOSTIIMA Business School?",
    answer:
      "FOSTIIMA’s faculty includes IIM graduates who have worked in the corporate world. They bring practical business experience into the classroom.",
  },
  {
    id: "strength-faq-curriculum-relevant",
    question: "How does FOSTIIMA keep its curriculum relevant?",
    answer:
      "The curriculum is reviewed periodically, so that it stays in line with the needs of industry.",
  },
  {
    id: "strength-faq-learning-approach",
    question: "What learning approach does FOSTIIMA follow?",
    answer:
      "FOSTIIMA combines management theory with experiential learning, including case studies and interaction with industry professionals, so that students can apply concepts to real business situations.",
  },
  {
    id: "strength-faq-program",
    question: "Which program does FOSTIIMA offer?",
    answer:
      "FOSTIIMA offers a two-year, full-time, AICTE-approved PGDM program at its campus in Dwarka Sector 9, New Delhi.",
  },
] as const;
