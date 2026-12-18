// The FAQs shown on the homepage: first the five added from
// "FOSTIIMA_Home_Page_SEO_Content_final.docx" (December 2026), then the six
// existing ones, unchanged, in the client-approved wording from
// "Fostiima- Schema Codes .docx". The homepage FAQ section
// (src/components/home/FAQSection.tsx) and its FAQPage JSON-LD
// (src/config/structured-data.ts) are both built from this list, so the
// visible text and the structured data always match. Ids and categories are
// those of the matching FAQ records in the database (the five new FAQs have
// no database record or category).

export type HomepageFaq = {
  id: string;
  question: string;
  answer: string;
  category?: string;
};

export const HOMEPAGE_FAQS: readonly HomepageFaq[] = [
  {
    id: "home-docx-choose-mba-delhi-ncr",
    question: "How do I choose among MBA colleges in Delhi NCR?",
    answer:
      "Check that the institute is approved by AICTE, compare the curriculum and faculty, look at placement support, and consider the campus location. FOSTIIMA Delhi offers an AICTE-approved program, 50+ IIM alumni faculty and a campus in Dwarka, New Delhi.",
  },
  {
    id: "home-docx-pgdm-equal-mba",
    question: "Is the PGDM at FOSTIIMA equal to an MBA?",
    answer:
      "Yes. FOSTIIMA’s two-year, full-time PGDM is AICTE approved and recognised by the Association of Indian Universities (AIU) as equivalent to an MBA degree.",
  },
  {
    id: "home-docx-specialisations",
    question:
      "Which specialisations are available for an MBA in Delhi NCR at FOSTIIMA?",
    answer:
      "You can choose from Marketing, Finance, HR, Business Analytics, International Business, and AI, Analytics & Operations.",
  },
  {
    id: "home-docx-location",
    question: "Where is FOSTIIMA Delhi located?",
    answer:
      "FOSTIIMA Business School is at Plot No. HAF-1, Dwarka Sector 9, New Delhi – 110077.",
  },
  {
    id: "home-docx-how-to-apply",
    question: "How can I apply to this MBA institute in Delhi?",
    answer:
      "Visit the Admissions page or contact the team at admissions@fostiima.org or +91-76783 91245 for eligibility details and the application process.",
  },
  {
    id: "q1-international-placements",
    question: "Does FOSTIIMA offer international placements?",
    answer: "Yes, some students do get international placements.",
    category: "Placements",
  },
  {
    id: "q2-scholarship",
    question: "Does FOSTIIMA provide scholarships to its students?",
    answer: "Yes, scholarships are provided to deserving candidates.",
    category: "Admissions",
  },
  {
    id: "q3-average-ctc",
    question: "What is the average CTC and median salary at FOSTIIMA?",
    answer:
      "The average CTC is ₹11.20 lakh and the median salary is ₹11.60 lakh per annum.",
    category: "Placements",
  },
  {
    id: "q4-other-branch",
    question: "Does FOSTIIMA have any other branches in India?",
    answer: "No, FOSTIIMA does not have any other branches in India.",
    category: "General",
  },
  {
    id: "q5-education-loan",
    question: "Does FOSTIIMA help students obtain education loans?",
    answer:
      "Yes. All nationalized banks offer education loans to students of the PGDM programme. Loans up to ₹4 lakh are processed by banks without collateral. Loans above ₹4 lakh are also offered subject to their respective norms.",
    category: "Admissions",
  },
  {
    id: "q6-dual-specialization",
    question: "Does FOSTIIMA offer dual specialization?",
    answer:
      "Yes, FOSTIIMA offers dual specialization, which students can opt for in the second year of the PGDM programme.",
    category: "Academics",
  },
];
