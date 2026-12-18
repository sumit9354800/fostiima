// /programs/pgdm body content from "FOSTIIMA PGDM Page_ Content Copy.docx"
// (December 2026), in the document's wording, headings and order, updated from
// "FOSTIIMA_PGDM_Page_SEO_Content.docx" (14 December 2026). That second
// document replaces the H1, the hero paragraph, the overview, the curriculum
// heading and intro, the "Why Choose" section, the FAQs and the closing box,
// and adds the "PGDM Dual Specialization" section; its wording is copied as
// written (including its curly apostrophes). Its notes to the developer are
// not published. Its "AICTE APPROVED" / "2 Year Full-Time Program" labels and
// "EXPLORE ADMISSIONS" button were already gone from this page, so there is
// nothing to keep. This is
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
  heading: "PGDM Courses in Delhi",
  intro:
    "FOSTIIMA’s AICTE-approved PGDM is a two-year, full-time management program in Delhi that builds business knowledge, analytical skills, leadership ability and industry readiness.",
};

/** Replaces the earlier overview heading, its paragraph and the six-item "The program covers:" list. */
export const PGDM_OVERVIEW = {
  heading: "Build Your Future with PGDM Courses in Delhi",
  text: "Looking for PGDM courses in Delhi that combine classroom learning with real business exposure? FOSTIIMA Business School’s two-year, full-time PGDM is AICTE approved and built for students who want a career-ready management qualification. Based in Dwarka, New Delhi, the program runs across four semesters and covers core management subjects, digital and analytics skills, and personality development. Through cases, simulations and industry-focused courses, you graduate ready for the corporate world.",
} as const;

/** New section: shown between the overview and the curriculum. */
export const PGDM_DUAL_SPECIALIZATION = {
  heading: "PGDM Dual Specialization at FOSTIIMA",
  text: "A PGDM dual specialization lets you build depth in two functional areas instead of just one. For example, you can pair Marketing with Finance, or Human Resources with Business Analytics. This gives you a wider skill set and more career options after your PGDM.",
  whyHeading: "Why choose a dual specialization?",
  items: [
    "Apply for a wider range of job roles across industries",
    "Stand out in interviews with a balanced, cross-functional profile",
    "Stay flexible as business needs and job trends change",
    "Build the all-round thinking needed for leadership roles",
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
  heading: "PGDM Curriculum: Semester-wise Subjects",
  intro:
    "The PGDM curriculum is spread over four semesters. The first two semesters build strong fundamentals in accounting, economics, marketing, HR and statistics. The later semesters focus on strategy, analytics, digital marketing, entrepreneurship and emerging technologies.",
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
  heading: "Why Choose FOSTIIMA for PGDM Courses in Delhi NCR?",
  text: "Choosing among PGDM courses in Delhi NCR can be confusing. FOSTIIMA keeps it simple with a practical curriculum, skill-based training and a well-connected campus in Dwarka Sector 9.",
  items: [
    "AICTE-approved, two-year full-time PGDM program",
    "Industry-relevant subjects such as Business Analytics, Tableau and Power BI, Digital Marketing and Advanced Excel",
    "Aptitude building and soft skills training in every semester",
    "Case-based learning and business simulation models",
    "Convenient Delhi location with easy access from across NCR",
  ],
} as const;

export const PGDM_FAQ_HEADING = "Frequently Asked Questions about PGDM Courses in Delhi";

/** RichText as plain text, for the FAQPage JSON-LD (src/config/structured-data.ts). */
export function plainText(value: RichText | string): string {
  return typeof value === "string"
    ? value
    : value.map((part) => (typeof part === "string" ? part : part.text)).join("");
}

/**
 * The document's six FAQs (H3 question, paragraph answer), in its order. The
 * page's FAQPage JSON-LD is built from this list.
 */
export const PGDM_FAQS: readonly {
  readonly id: string;
  readonly question: string;
  readonly answer: RichText | string;
}[] = [
  {
    id: "pgdm-aicte-approved",
    question: "Is the PGDM at FOSTIIMA AICTE approved?",
    answer: "Yes. FOSTIIMA’s PGDM is an AICTE-approved program.",
  },
  {
    id: "pgdm-duration",
    question: "What is the duration of the PGDM program?",
    answer: "The PGDM is a two-year, full-time program divided into four semesters.",
  },
  {
    id: "pgdm-dual-specialization",
    question: "What is a PGDM dual specialization?",
    answer:
      "It means studying two specializations together, such as Marketing and Finance, so you gain strength in two areas and have more career choices.",
  },
  {
    id: "pgdm-vs-mba",
    question: "What is the difference between PGDM and MBA?",
    answer:
      "An MBA is awarded by a university, while a PGDM is offered by an autonomous institute. PGDM curricula can be updated more often to match industry needs. Both are two-year management programs.",
  },
  {
    id: "pgdm-why-fostiima",
    question: "Why choose FOSTIIMA among PGDM courses in Delhi NCR?",
    answer:
      "FOSTIIMA offers an industry-focused curriculum, skill-building courses, and a well-connected campus in Dwarka, New Delhi.",
  },
  {
    id: "pgdm-how-to-apply",
    question: "How can I apply for the PGDM program?",
    answer: [
      "Visit the ",
      { text: "Admissions page", href: "/how-to-apply" },
      " or contact the team at ",
      { text: "admissions@fostiima.org", href: "mailto:admissions@fostiima.org" },
      " or ",
      { text: ADMISSIONS_PHONE.display, href: ADMISSIONS_PHONE.href },
      " for eligibility and the application process.",
    ] satisfies RichText,
  },
];

export const PGDM_START = {
  heading: "Interested in PGDM Courses in Delhi NCR?",
  text: "Explore the admission process for FOSTIIMA’s PGDM and take the next step toward your management career.",
  /** The document: "Keep the “EXPLORE ADMISSIONS” button as it is" (the program template's link). */
  exploreAdmissions: { label: "Explore Admissions", href: "/how-to-apply" },
  contact: [
    "Call ",
    { text: ADMISSIONS_PHONE.display, href: ADMISSIONS_PHONE.href },
    " or email ",
    { text: "admissions@fostiima.org", href: "mailto:admissions@fostiima.org" },
    ".",
  ] satisfies RichText,
};
