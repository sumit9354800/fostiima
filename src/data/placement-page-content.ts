// Content for /placement from "FOSTIIMA PLACEMENT CONTENT.docx" (project root,
// December 2026), a replacement guide: each "NEW TEXT (paste this)" block is
// copied here as written. The document keeps every label, the stat cards, the
// card texts, the checklist, the domain tiles, the CTA sub-line and the Apply
// Now button as they are; those stay in the components and src/data/placement.ts.
//
// Two-colour headings: `lead` is shown in the heading colour and `accent` on its
// own line in red, as on the existing page. The full heading is
// `${lead} ${accent}`, exactly the document's text.

export type SplitHeading = { lead: string; accent: string };

/** The full text of a two-colour heading. */
export const headingText = (heading: SplitHeading) => `${heading.lead} ${heading.accent}`;

/** The text linked to the Final Placements page in the support paragraph and FAQ 2. */
export const FINAL_PLACEMENTS_LINK = { text: "Final Placements page", href: "/placement/final-placements" } as const;

// 1. Top banner
export const PLACEMENT_HERO = {
  h1: { lead: "Placement Opportunities at FOSTIIMA:", accent: "An MBA College with Good Placements in Delhi" },
  text: "FOSTIIMA Business School is among the MBA colleges with good placements, offering students valuable industry exposure through strong corporate connections, industry interactions and dedicated placement support. These initiatives help students develop industry-relevant skills and prepare for career opportunities across leading organisations.",
} satisfies { h1: SplitHeading; text: string };

// 2. New section, directly above the Placement Snapshot
export const PLACEMENT_SUPPORT = {
  heading: { lead: "Placement Support That Prepares", accent: "Students Before Recruiters Arrive" },
  text: "Good placements begin long before recruiters arrive on campus, and this is what distinguishes MBA colleges with good placements. At FOSTIIMA Business School, New Delhi, students are supported by a Placement Cell headed by IIMA alumni, a Pan IIT-IIM alumni network and regular interaction with industry professionals, and they can move into roles across a wide range of business functions, from Finance and Marketing to Analytics and Operations. To see where our students have been placed, visit the Final Placements page.",
} satisfies { heading: SplitHeading; text: string };

// 3. Placement Snapshot
export const PLACEMENT_SNAPSHOT_HEADING = "FOSTIIMA Placements at a Glance (2023–25 Batch)";

// 4. The FOSTIIMA Difference (card titles are in src/data/placement.ts)
export const PLACEMENT_ADVANTAGE_HEADING: SplitHeading = { lead: "The FOSTIIMA", accent: "Placement Advantage" };

// 5. Corporate Linkages
export const PLACEMENT_CORPORATE_HEADING: SplitHeading = {
  lead: "Industry Linkages That Make FOSTIIMA",
  accent: "an MBA College with Placement Support",
};

// 6. Career Domains
export const PLACEMENT_DOMAINS = {
  heading: { lead: "Career Domains", accent: "Open to FOSTIIMA Students" },
  text: "FOSTIIMA students are placed across a wide range of business functions. The domains below show the career paths open to you after completing the program.",
} satisfies { heading: SplitHeading; text: string };

// 7. New section, after Corporate Linkages / Career Domains and before the CTA box
export const PLACEMENT_FAQ_HEADING = "Frequently Asked Questions About MBA Colleges with Good Placements";

/** Also the source of the page's FAQPage JSON-LD (src/config/structured-data.ts). */
export const PLACEMENT_FAQS = [
  {
    question: "What sets MBA colleges with good placements apart from others?",
    answer:
      "They have a dedicated placement cell, regular contact with industry, an active alumni network and recruiters from several business functions. They also publish results batch by batch. Together, these give students both the preparation and the access they need to secure good roles.",
  },
  {
    question: "Is FOSTIIMA one of the MBA colleges in Delhi with good placement support?",
    answer:
      "Yes. FOSTIIMA Business School is in Dwarka Sector 9, New Delhi, and offers a two-year, full-time, AICTE-approved PGDM. Its Placement Cell is headed by IIMA alumni. For the 2023–25 batch, the highest package was ₹30.0 LPA, the average package was ₹11.20 LPA, and 128+ companies visited campus. Full batch-wise results are on the Final Placements page.",
  },
  {
    question: "What does the FOSTIIMA Placement Cell do?",
    answer:
      "The Placement Cell organises campus placements, arranges interactions between students and industry professionals, and connects students with FOSTIIMA’s Pan IIT-IIM alumni network. It is headed by IIMA alumni.",
  },
  {
    question: "How does the Pan IIT-IIM alumni network help students?",
    answer:
      "Many alumni hold leadership positions across industries. Through them, students gain industry insight, mentoring and access to recruiters that a classroom alone cannot provide.",
  },
  {
    question: "Which career domains can FOSTIIMA students enter?",
    answer:
      "Students can enter Finance, Human Resources, Marketing, Sales, Digital Marketing, Operations, Logistics, Analytics, and Research & Consulting.",
  },
  {
    question: "What should I check when comparing MBA colleges with placement support?",
    answer:
      "Check who heads the placement cell, how often students interact with industry, how strong the alumni network is, which job functions recruiters hire for, and whether the college publishes batch-wise placement results. If a college does not publish results by batch, you cannot verify its placement claims.",
  },
] as const;

// 8. Bottom call-to-action box
export const PLACEMENT_CTA_HEADING = "Build Your Management Career at FOSTIIMA";
