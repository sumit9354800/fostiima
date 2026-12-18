// Content for /placement/final-placements from "Final Placements Page – SEO
// Content & Replacement Guide.docx" (project root, December 2026). Each "NEW
// TEXT (paste this)" block is copied here as written. Headings the document
// says to keep (batch titles, chart titles, "Glimpse of FOSTIIMA Placements …")
// are unchanged and still come from src/data/placement/final-placements.ts.

// 1. Top banner. `accent` is the word shown in red, as on the existing page.
export const FINAL_PLACEMENTS_HERO = {
  h1: "Final Placements – MBA College with 100% Placement Assistance in Delhi",
  accent: "Placements",
  text: "FOSTIIMA Business School in Dwarka, New Delhi, is among the MBA colleges with 100% placement assistance in Delhi, and this page shows the placement record behind that. Explore placement highlights and the careers FOSTIIMA students have built across different batches. Select a batch to see its industry-wise and domain-wise placement data, key recruiters and the students placed.",
};

// 3B and 4: the 2023–2025 batch only (src/data/placement/final-placements.ts).
export const BATCH_2023_25 = {
  intro:
    "Students from the 2023–2025 batch were placed in sectors including BFSI, FMCG, retail, e-commerce and EdTech. Finance was the leading domain at 34%, followed by Marketing at 23%. Students also took roles in Operations, Analytics, Digital, Sales and HR.",
  highlightsHeading: "Key Highlights of Placement 2023–2025",
  highlights:
    "Students of the 2023–2025 batch were placed with reputed banks and companies across Finance, Marketing, Operations, Analytics, Digital, Sales and HR. Recruiters included BlackRock, Deloitte, Accenture, Wipro, HCL, Kotak Bank, Axis Bank, ICICI Bank, HDFC Bank, ICICI Securities, IDFC, RBL, Aditya Birla Capital, Ameriprise, Genpact, MakeMyTrip, PepsiCo, Piramal and Asian Paints.",
};

// 6. New FAQ section after "Glimpse of Placements". Also the source of the
// page's FAQPage JSON-LD (src/config/structured-data.ts).
export const FINAL_PLACEMENTS_FAQ_HEADING =
  "Frequently Asked Questions about MBA Colleges with 100% Placement Assistance in Delhi";

export const FINAL_PLACEMENTS_FAQS = [
  {
    question: "Is FOSTIIMA one of the MBA colleges with 100% placement assistance in Delhi?",
    answer:
      "Yes. FOSTIIMA Business School in Dwarka, New Delhi, provides placement assistance to its students. This page shows the batch-wise placement record, the recruiters and the students placed.",
  },
  {
    question: "Which companies recruit from FOSTIIMA?",
    answer:
      "Recruiters for the 2023–2025 batch included BlackRock, Deloitte, Accenture, Wipro, HCL, Kotak Bank, Axis Bank, ICICI Bank, HDFC Bank, ICICI Securities, IDFC, RBL, Aditya Birla Capital, Ameriprise, Genpact, MakeMyTrip, PepsiCo, Piramal and Asian Paints.",
  },
  {
    question: "In which domains were FOSTIIMA students placed in the 2023–2025 batch?",
    answer:
      "Finance was the leading domain at 34%, followed by Marketing at 23%. Students were also placed in Operations, Analytics, Digital, Sales and HR.",
  },
  {
    question: "What roles did FOSTIIMA students get in final placements?",
    answer:
      "Students joined as Management Trainees, Executive Trainees, Deputy Managers, Analysts, Branch Managers and Associate Solution Advisors, among other roles.",
  },
  {
    question: "Can I see placement data for other batches?",
    answer: "Yes. Use the “Select Batch” dropdown on this page to view the placement data for each batch.",
  },
  {
    question: "How can I learn more about placements at this MBA college with 100% placement assistance in Delhi?",
    answer: "Contact the admissions team at admissions@fostiima.org or +91-76783 91245.",
  },
] as const;
