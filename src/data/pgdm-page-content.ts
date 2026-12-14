// /programs/pgdm body content from "FOSTIIMA PGDM Page_ Content Copy.docx"
// (December 2026), in the document's wording, headings and order. This is
// the page's whole body: the earlier template copy (category line, duration,
// "Build Your Future with PGDM", "Program Curriculum", "Interested in PGDM?")
// is no longer shown on this page.
//
// Not included, pending confirmation from the client (the document marks
// them [CONFIRM] or asks for a check before publishing):
// - Accreditation: "NBA 2025-26 application filed [CONFIRM: current status]"
// - Eligibility: "Reservation or category relaxation: [CONFIRM]"
// - Admission step 5: "[CONFIRM: fee and confirmation steps]" (the step's own
//   sentence is included)
// - Selection score: "Weightage of each component: [CONFIRM if public]"
// - "What the Fee Covers" (only a [CONFIRM] placeholder)
// - "Career Roles by Function" table ("Match these to the latest placement
//   report before publishing")
// - "Key Dates for the 2027–29 Batch" (heading with no dates)
// - "View the equivalence document." (no AIU document exists on the site)
//
// The document's [Apply Now] / [Download Brochure] / [Request a Call Back] /
// [Apply Online] buttons are PGDM_BUTTONS below; they open the site's
// existing popup forms (src/lib/open-form.ts).

import { ADMISSIONS_PHONE } from "@/config/contact";
import type { DataTable, RichText } from "@/data/program-content-types";
import type { SiteFormKey } from "@/lib/open-form";

/** The document's button rows, in its wording, by position on the page. */
export const PGDM_BUTTONS = {
  intro: [
    { label: "Apply Now", form: "apply" },
    { label: "Download Brochure", form: "brochure" },
  ],
  fee: [{ label: "Apply Now", form: "apply" }],
  placements: [
    { label: "Apply Now", form: "apply" },
    { label: "Download Brochure", form: "brochure" },
  ],
  start: [
    { label: "Apply Online", form: "apply" },
    { label: "Request a Call Back", form: "callback" },
    { label: "Download Brochure", form: "brochure" },
  ],
} as const satisfies Record<string, readonly { label: string; form: SiteFormKey }[]>;

/** The page's H1 and the paragraph under it (shown in the hero). */
export const PGDM_HERO = {
  heading: "PGDM Colleges in Delhi NCR: FOSTIIMA's 2-Year Full-Time PGDM Course",
  intro:
    "Comparing PGDM colleges in Delhi NCR? FOSTIIMA offers a two-year, full-time PGDM course in Delhi at Dwarka Sector 9. AICTE approves it, and the AIU recognises it as equivalent to an MBA. Admissions are open for the 2027–29 batch.",
};

export const PGDM_OVERVIEW = {
  heading: "PGDM Program Overview: FOSTIIMA, a PGDM Institute in Delhi",
  text: "The PGDM is a two-year, full-time management program. You learn the theory, then use it through cases, simulations and a summer internship. The program covers:",
  items: [
    "Marketing and sales",
    "Finance and accounting",
    "Human capital and organisational behaviour",
    "Operations and supply chain",
    "Business analytics and technology",
    "Strategy and international business",
  ],
} as const;

export const PGDM_AT_A_GLANCE = {
  heading: "PGDM Course in Delhi: Details at a Glance",
  table: {
    headers: ["Field", "Details"],
    rows: [
      ["Program", "PGDM (Post Graduate Diploma in Management)"],
      ["Duration", "2 years, full-time"],
      ["Structure", "4 semesters, 54 courses"],
      ["Approval", "AICTE-approved"],
      ["Equivalence", "AIU-recognised as equivalent to an MBA"],
      ["Eligibility", "Bachelor's degree, minimum 50% or equivalent CGPA"],
      ["Entrance exams", "CAT, XAT, CMAT"],
      ["Fee", "₹11,95,000"],
      ["Campus", "Plot No. HAF-1, Dwarka Sector 9, New Delhi 110077"],
      ["Next batch", "2027–29"],
      ["Highest / average / median package", "₹30 LPA / ₹11.20 LPA / ₹11.60 LPA"],
    ],
  } satisfies DataTable,
};

export const PGDM_RECOGNITION = {
  heading: "PGDM Recognition: AICTE Approval and MBA Equivalence",
  items: [
    [
      { text: "AICTE approval:", bold: true },
      " the PGDM is AICTE-approved. View the approval records for ",
      { text: "2025-26", href: "/awards-accreditation/aicte-approval-2025-26" },
      " and ",
      { text: "2026-27", href: "/awards-accreditation/aicte-approval-2026-27" },
      ".",
    ],
    [
      { text: "MBA equivalence:", bold: true },
      " the AIU recognises the 2-year full-time PGDM as equivalent to an MBA degree from premier Indian universities.",
    ],
  ] satisfies RichText[],
};

export const PGDM_ADMISSION = {
  heading: "PGDM Admission in Delhi NCR 2027–29: Eligibility, Exams & Selection",
  eligibility: {
    heading: "PGDM Eligibility Criteria",
    items: [
      "A Bachelor's degree in any discipline, recognised by the UGC, with a minimum of 50% marks or an equivalent CGPA.",
      "Final-year students, and those who have completed the degree requirements and await results, can also apply.",
    ],
  },
  exams: {
    heading: "Accepted Entrance Exams",
    text: "FOSTIIMA considers CAT, XAT and CMAT scores for admission to the PGDM program.",
    table: {
      headers: ["Exam", "Expected cut-off"],
      rows: [
        ["CAT", "70 percentile"],
        ["XAT", "70 percentile"],
        ["CMAT", "85 percentile"],
      ],
    } satisfies DataTable,
  },
  process: {
    heading: "Admission Process Step by Step",
    steps: [
      "Apply online and meet the eligibility criteria.",
      "The institute shortlists the application forms of eligible applicants.",
      "Shortlisted applicants take part in the selection round: a writing ability test, group discussion and a personal, Skype or online interview.",
      "The institute calculates a weighted average score from your overall performance.",
      "Selected applicants receive an offer and confirm the seat.",
    ],
  },
  selection: {
    heading: "What the Selection Score Includes",
    items: [
      "Academic performance at school and graduation",
      "CAT, XAT or CMAT score",
      "Writing ability",
      "Group discussion",
      "Personal, Skype or online interview",
    ],
    note: "Applicants with at least two years of relevant work experience and extra-curricular accomplishments receive special consideration.",
  },
  apply: [
    "Start your application on the ",
    { text: "How to Apply", href: "/how-to-apply" },
    " page.",
  ] satisfies RichText,
};

type CourseGroup = { readonly heading?: string; readonly courses: readonly string[] };

/**
 * Semesters as the document lists them (its order and spelling). The same
 * 54 courses as the PGDM entry in src/data/programs.ts, which other pages
 * use; tests/pgdm-page-content.test.ts checks the two stay in step.
 */
export const PGDM_CURRICULUM: {
  readonly heading: string;
  readonly intro: string;
  readonly semesters: readonly { readonly heading: string; readonly groups: readonly CourseGroup[] }[];
} = {
  heading: "PGDM Course Details: Curriculum & Subjects Semester-Wise",
  intro:
    "The PGDM program has four semesters and 54 courses. Subjects move from management foundations to functional depth, then to strategy and leadership.",
  semesters: [
    {
      heading: "PGDM Semester I: Management Foundations (18 courses)",
      groups: [
        {
          heading: "Core subjects",
          courses: [
            "Accounting For Managers & Financial Reporting",
            "Managerial Economics",
            "Marketing Management - I",
            "Decision Science",
            "Business Statistics",
            "Technology & Operations Management",
            "Legal Aspects of Business",
            "Managing Self, People & Organization - I",
            "Human Capital Management - I",
          ],
        },
        {
          heading: "Skills and tools",
          courses: [
            "Basic & Advanced Excel",
            "Computer Applications in Management",
            "Effective Business Communication",
            "Written Analysis of Cases",
            "Quantitative & Logical Skills",
            "Digital Marketing-I",
            "Aptitude Building Course - I",
            "Attitude Building & Personality Development - I",
            "Contemporary Business Review - I",
          ],
        },
      ],
    },
    {
      heading: "PGDM Semester II: Functional Depth (20 courses)",
      groups: [
        {
          heading: "Core subjects",
          courses: [
            "Marketing Management - II",
            "Sales & Distribution Management",
            "Marketing Research",
            "Financial Management",
            "Managerial Accounting",
            "Financial Services & Insurance",
            "International Business",
            "Supply Chain Management",
            "Strategic Management",
            "Managing Self, People & Organization - II",
            "Human Capital Management - II",
            "Managing E-Business",
            "Business Analytics",
            "Legal Aspects of Business - II",
          ],
        },
        {
          heading: "Skills and tools",
          courses: [
            "Tableau and Power BI",
            "Digital Marketing - II",
            "High Impact Soft Skills - I",
            "Aptitude Building Course - II",
            "Attitude Building & Personality Development - II",
            "Contemporary Business Review - II",
          ],
        },
      ],
    },
    {
      heading: "PGDM Semester III: Integration and Emerging Technologies (9 courses)",
      groups: [
        {
          courses: [
            "Perspectives in Banking",
            "Management Information System",
            "The Entrepreneur Manager",
            "Business Simulation Models",
            "Transforming Business Through Emerging Technologies",
            "Digital Marketing - III",
            "High Impact Soft Skills - II",
            "Aptitude Building Course - III",
            "Contemporary Business Review - III",
          ],
        },
      ],
    },
    {
      heading: "PGDM Semester IV: Strategy and Leadership (7 courses)",
      groups: [
        {
          courses: [
            "Strategic Financial Management",
            "Strategic Marketing Management",
            "Strategic International Business",
            "Strategic Human Capital Management",
            "Strategic Analytics & Operations Management",
            "Management of Technology, Innovation & Change",
            "Corporate Social Responsibility & Business Ethics",
          ],
        },
      ],
    },
  ],
};

export const PGDM_CURRICULUM_HIGHLIGHTS = {
  heading: "Curriculum Highlights",
  items: [
    [
      { text: "Career-readiness courses in every year:", bold: true },
      " Aptitude Building, Attitude Building & Personality Development and High Impact Soft Skills",
    ],
    [
      { text: "Digital and data skills:", bold: true },
      " Digital Marketing I–III, Tableau and Power BI, Business Analytics",
    ],
    [
      { text: "Business simulation and current affairs:", bold: true },
      " Business Simulation Models and Contemporary Business Review I–III",
    ],
    [
      { text: "Strategy in Semester IV:", bold: true },
      " each function is revisited at the strategic level",
    ],
  ] satisfies RichText[],
};

export const PGDM_SPECIALIZATIONS = {
  heading: "PGDM Specializations and Dual Specialization Options",
  text: "Students choose a dual specialization in the second year of the PGDM program. Explore each specialization on its own page:",
  items: [
    { text: "PGDM (Marketing)", href: "/programs/pgdm-marketing" },
    { text: "PGDM (Finance)", href: "/programs/pgdm-finance" },
    { text: "PGDM (HR)", href: "/programs/pgdm-human-resource-management" },
    { text: "PGDM (Business Analytics)", href: "/programs/business-analytics" },
    { text: "International Business Specialization", href: "/programs/international-business" },
    { text: "AI, Analytics & Operations Specialization", href: "/programs/ai-analytics-operations" },
  ],
} as const;

export const PGDM_TEACHING = {
  heading: "How the PGDM Program Is Taught",
  parts: [
    {
      heading: "Case Method and Simulations",
      text: [
        "Students work through Harvard and IIM case studies and simulation labs. The Business Simulation Models course in Semester III puts decisions under realistic conditions.",
      ],
    },
    {
      heading: "Tools Students Work With",
      text: ["Students use Bloomberg terminals, Excel, Tableau and Power BI."],
    },
    {
      heading: "Faculty",
      text: [
        "The program is taught by 50+ IIM alumni faculty with 30 to 40 years of corporate and academic experience. ",
        { text: "View all faculty", href: "/faculties" },
        ".",
      ],
    },
  ] satisfies { heading: string; text: RichText }[],
  internship: "The program also includes a 2-month summer internship.",
};

export const PGDM_FEES = {
  heading: "PGDM Fees in Delhi: Fee, Payment and Scholarships",
  fee: {
    heading: "PGDM Fee at FOSTIIMA",
    text: [
      "The fee for the 2-year full-time PGDM at FOSTIIMA is ₹11,95,000. See the ",
      { text: "Fee Structure", href: "/fee-structure" },
      " page for the payment schedule.",
    ] satisfies RichText,
  },
  loans: {
    heading: "Education Loan and Scholarship",
    items: [
      "All nationalized banks offer education loans to PGDM students.",
      "Banks process loans up to ₹4 lakh without collateral. Larger loans are offered subject to each bank's norms.",
      "Scholarships are provided to deserving candidates.",
    ],
  },
};

export const PGDM_PLACEMENTS = {
  heading: "PGDM Placements and Career Paths After the Program",
  snapshot: {
    heading: "FOSTIIMA Placement Snapshot",
    table: {
      headers: ["Measure", "Figure"],
      rows: [
        ["Highest package", "₹30 LPA"],
        ["Average package", "₹11.20 LPA"],
        ["Median salary", "₹11.60 LPA"],
        ["Placement assistance", "100%"],
      ],
    } satisfies DataTable,
    text: "Roles span Marketing, BFSI, Consulting, Analytics and Tech.",
  },
  recruiters: {
    heading: "Companies That Recruit From FOSTIIMA",
    text: "Deloitte, KPMG, Oxane Partners, Colgate-Palmolive, Mondelēz International, Wipro, IndiaMART, Khimji Ramdas, Axis Bank, Ecom Express, ICICI Bank, JK Tyre, IndusInd Bank, Kotak Mahindra Bank, The Times of India, Infosys, KENT RO and Tata Chemicals.",
  },
};

export const PGDM_WHY_CHOOSE = {
  heading: "Why Choose FOSTIIMA Among PGDM Colleges in Delhi",
  items: [
    [{ text: "Founded by IIM-A alumni:", bold: true }, " conceived and managed by the 1973 batch of IIM Ahmedabad."],
    [{ text: "50+ IIM alumni faculty:", bold: true }, " with 30 to 40 years of experience."],
    [{ text: "Applied learning:", bold: true }, " Harvard and IIM cases, simulation labs and Bloomberg terminals."],
    [{ text: "Internship built in:", bold: true }, " a 2-month summer internship."],
    [{ text: "Placement support:", bold: true }, " 100% placement assistance."],
    [{ text: "Delhi NCR campus:", bold: true }, " a smart campus in Dwarka Sector 9 with a digital library and partner hostel."],
  ] satisfies RichText[],
};

export const PGDM_FAQ_HEADING = "PGDM Course FAQs";

/**
 * "PGDM Course FAQs". `category` is the document's H3 group heading; the
 * questions are its H4s. Groups are shown in the order they first appear.
 */
export const PGDM_FAQS: readonly {
  readonly id: string;
  readonly category: string;
  readonly question: string;
  readonly answer: string;
}[] = [
  {
    id: "pgdm-what-is-pgdm",
    category: "About the PGDM Program",
    question: "What is PGDM?",
    answer: "PGDM stands for Post Graduate Diploma in Management. It is a 2-year, full-time management program awarded by an autonomous AICTE-approved institute, covering marketing, finance, HR, operations and analytics.",
  },
  {
    id: "pgdm-duration",
    category: "About the PGDM Program",
    question: "What is the duration of the PGDM program at FOSTIIMA?",
    answer: "The PGDM at FOSTIIMA is a 2-year full-time program delivered across four semesters.",
  },
  {
    id: "pgdm-equal-to-mba",
    category: "PGDM vs MBA",
    question: "Is PGDM equal to MBA?",
    answer: "FOSTIIMA's PGDM is recognised by the AIU as equivalent to an MBA from premier Indian universities. The institute awards a diploma, and a university awards a degree.",
  },
  {
    id: "pgdm-government-jobs-abroad",
    category: "PGDM vs MBA",
    question: "Is PGDM valid for government jobs and abroad?",
    answer: "Many recruiters and universities accept an AIU equivalence certificate, but rules differ. Check the job notice or the university's admission rules before you apply.",
  },
  {
    id: "pgdm-eligibility-criteria",
    category: "Eligibility and Admission",
    question: "What is the eligibility for PGDM?",
    answer: "You need a Bachelor's degree in any discipline recognised by the UGC, with at least 50% marks or an equivalent CGPA. Final-year students and those awaiting results can also apply.",
  },
  {
    id: "pgdm-accepted-exams",
    category: "Eligibility and Admission",
    question: "Which entrance exams are accepted for PGDM at FOSTIIMA?",
    answer: "FOSTIIMA considers CAT, XAT and CMAT scores. The expected cut-offs are 70 percentile for CAT and XAT and 85 percentile for CMAT.",
  },
  {
    id: "pgdm-after-btech-bcom-ba",
    category: "Eligibility and Admission",
    question: "Can I do PGDM after BTech, BCom or BA?",
    answer: "Yes. Graduates from any discipline can apply. The first-year subjects cover accounting, statistics and economics from the basics.",
  },
  {
    id: "pgdm-selection",
    category: "Eligibility and Admission",
    question: "How are PGDM candidates selected?",
    answer: "The institute shortlists eligible applicants, then calculates a weighted score from academics, entrance exam score, writing ability, group discussion and interview. Two or more years of relevant experience receive special consideration.",
  },
  {
    id: "pgdm-fee-delhi",
    category: "Fees, Loans and Placements",
    question: "What is the PGDM fee in Delhi at FOSTIIMA?",
    answer: "The PGDM fee at FOSTIIMA is ₹11,95,000. See the Fee Structure page for the payment schedule.",
  },
  {
    id: "pgdm-average-package",
    category: "Fees, Loans and Placements",
    question: "What is the average package after PGDM at FOSTIIMA?",
    answer: "The average CTC is ₹11.20 lakh, the median is ₹11.60 lakh and the highest package is ₹30 LPA.",
  },
  {
    id: "pgdm-career-opportunities",
    category: "Fees, Loans and Placements",
    question: "What are the career opportunities after PGDM at FOSTIIMA?",
    answer: "PGDM graduates are placed in marketing, finance, HR, analytics and operations roles. Recruiters include Deloitte, KPMG, Colgate-Palmolive, Wipro and Axis Bank.",
  },
  {
    id: "pgdm-scholarships-loans",
    category: "Fees, Loans and Placements",
    question: "Does FOSTIIMA provide scholarships and education loans?",
    answer: "Scholarships are provided to deserving candidates, and all nationalized banks offer education loans to PGDM students. Loans up to ₹4 lakh are processed without collateral.",
  },
  {
    id: "pgdm-why-fostiima",
    category: "Fees, Loans and Placements",
    question: "Why choose FOSTIIMA for PGDM in Delhi?",
    answer: "FOSTIIMA was founded by IIM Ahmedabad alumni and offers an AICTE-approved, AIU-recognised PGDM with 50+ IIM alumni faculty, Harvard and IIM case pedagogy, a 2-month internship and 100% placement assistance, on a Dwarka campus.",
  },
];

export const PGDM_START = {
  heading: "Start Your PGDM Journey at FOSTIIMA",
  text: "Ready to apply to a PGDM in Delhi? Apply online, request a call back from our admissions team or download the brochure.",
  contact: [
    "Call ",
    { text: ADMISSIONS_PHONE.display, href: ADMISSIONS_PHONE.href },
    " or email ",
    { text: "admissions@fostiima.org", href: "mailto:admissions@fostiima.org" },
    ".",
  ] satisfies RichText,
};
