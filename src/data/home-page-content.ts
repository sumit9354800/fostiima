// Homepage copy from "FOSTIIMA_Home_Page_SEO_Content_final.docx" (project
// root, December 2026), copied exactly. The About section (label, H1 and both
// paragraphs) is not here: it is managed in the Admin Panel (home_about) and
// was already updated there on 18 Dec 2026. The five new FAQs are in
// src/data/homepage-faqs.ts, with the existing six.

// 1. Top banner: alt text for the campus image (the hero video's poster).
export const HOME_BANNER_ALT =
  "FOSTIIMA Delhi campus – MBA institute in Dwarka, New Delhi";

// 3. Our Programs section. `accent` is the part shown in red, as before.
export const HOME_PROGRAMS_HEADING = {
  lead: "MBA in Delhi NCR: Industry-aligned Programs",
  accent: "Built for Your Future",
};

export const HOME_PROGRAMS_SUBLINE =
  "AICTE-approved, MBA-equivalent PGDM programs designed to build skills, knowledge and leadership for tomorrow’s challenges.";

// 4. New section after the Programs carousel. "Explore our programs" links to
// /programs, and the Apply Now button goes to the Admissions page
// (/how-to-apply, "Admissions Process" in the site menu), as the DOCX asks.
export const HOME_WHY_CHOOSE = {
  heading: {
    lead: "Why Choose FOSTIIMA as Your",
    accent: "MBA Institute in Delhi?",
  },
  intro:
    "If you are comparing MBA colleges in Delhi NCR, these are the points that matter most:",
  points: [
    "Founded by alumni of the 1973 batch of IIM Ahmedabad",
    "50+ IIM alumni as mentors and faculty",
    "Harvard case pedagogy, simulation labs, Bloomberg terminals and a 2-month summer internship",
    "100% placement assistance, with packages up to ₹30 LPA and an average package of ₹11.20 LPA",
    "Specialisations in Marketing, Finance, HR, Business Analytics, International Business and AI, Analytics & Operations",
    "Smart, air-conditioned campus in Dwarka Sector 9, with a digital library and partner hostel facilities",
  ],
  closing: {
    before: "Ready to start your MBA in Delhi NCR? ",
    link: { label: "Explore our programs", href: "/programs" },
    after: " or speak to the admissions team.",
  },
  apply: { label: "Apply Now", href: "/how-to-apply" },
} as const;

// 5. FAQ section heading. `accent` is the part shown in red, as before.
export const HOME_FAQ_HEADING = {
  lead: "FAQs About",
  accent: "MBA Colleges in Delhi NCR",
};
