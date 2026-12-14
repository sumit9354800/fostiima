// /programs/pgdm-human-resource-management body content from
// "PGDM in Human Resource Management page copy.docx", in the document's
// wording, headings and order. This is the page's whole body: the earlier
// template copy (category line, duration, "Build Your Future with PGDM (HR)",
// the plain specialisation list, "Interested in PGDM (HR)?") is no longer
// shown on this page.
//
// Every line of the document is shown as supplied, including the bracketed
// notes ("[replace with the approved semester-wise syllabus]", "[insert
// opening date, last date, test and interview dates]") and the line
// "Fostiima's AIU status:", which has no value in the document.
//
// The document's button rows (Apply Now · Download Brochure · Request a
// Callback · WhatsApp Admissions) open the site's popup forms and the
// admissions WhatsApp chat.

import { WHATSAPP_URL } from "@/config/contact";
import type { PageButton } from "@/components/programs/FormButtons";
import type { RichText } from "@/data/program-content-types";

export const HR_BUTTONS: readonly PageButton[] = [
  { label: "Apply Now", form: "apply" },
  { label: "Download Brochure", form: "brochure" },
  { label: "Request a Callback", form: "callback" },
  { label: "WhatsApp Admissions", href: WHATSAPP_URL },
];

export const HR_HERO = {
  heading: "PGDM in Human Resource Management (PGDM HR) at Fostiima Business School, Delhi",
  intro:
    "PGDM in Human Resource Management (PGDM HR) at Fostiima Business School is an AICTE-approved, 2-year full-time programme in Dwarka, New Delhi. It covers talent acquisition, learning and development, performance and compensation management, HR analytics and employee relations. Applications are open for the 2027-29 batch.",
};

export const HR_OVERVIEW = {
  heading: "PGDM HR Programme Overview",
  text: "Fostiima's PGDM in Human Resource Management (PGDM HR) prepares you to hire, develop, reward and retain people, and to support those decisions with data. The curriculum is designed by the Dean and faculty with inputs from academicians, industry experts and leading global B-schools, and is reviewed periodically. Teaching is research and case-study based.",
  fullForm: {
    heading: "PGDM HR Full Form and Meaning",
    items: [
      [{ text: "Full form:", bold: true }, " Post Graduate Diploma in Management (Human Resource Management)."],
      [{ text: "Also called:", bold: true }, " PGDM HRM, PGDM in HR."],
      [{ text: "Qualification type:", bold: true }, " a diploma from an AICTE-approved institute. MBA equivalence is covered under Recognition below."],
    ] satisfies RichText[],
  },
  highlights: {
    heading: "Programme Highlights",
    items: [
      "Ten HR specialisation areas, from Talent Acquisition to Leadership, Power and Control",
      "Dual specialisation option in the second year",
      "Laptop, books and study material included in the fee",
      "A team-building and leadership camp, plus a 4 to 5 day international exposure programme, included in the fee",
      "Add-on courses with separate certificates, including Advanced Excel, Power BI / Tableau, Business Analytics and AI with Prompt Engineering",
      "Core faculty who are IIM graduates, as stated by Fostiima",
      "Campus in Dwarka Sector 9, New Delhi",
    ],
  },
  whoShouldApply: {
    heading: "Who Should Apply",
    items: [
      "Final-year students and recent graduates from any stream",
      "Professionals with 2+ years of experience moving into people roles",
      "Operations, sales or admin staff who already manage people and want formal HR training",
    ],
  },
};

export const HR_SPECIALISATIONS = {
  heading: "PGDM HR Specialisation Areas",
  groups: [
    {
      heading: "Talent and Learning",
      areas: [
        { heading: "Talent Acquisition", text: "Workforce planning, sourcing, structured interviewing and offer management. You produce a hiring plan and funnel report." },
        { heading: "Learning and Development", text: "Skill-gap analysis, training design and measuring impact. You produce a training needs analysis and programme outline." },
        { heading: "Manpower Development in Technological Change", text: "Reskilling and workforce transition as technology changes jobs. You produce a reskilling roadmap for an affected role." },
      ],
    },
    {
      heading: "Performance and Rewards",
      areas: [
        { heading: "Performance Management", text: "Goal-setting, appraisal design, feedback and calibration. You produce an appraisal framework for a job family." },
        { heading: "Compensation Management", text: "Job evaluation, pay benchmarking, incentives and statutory benefits. You produce a salary structure that complies with current rules." },
      ],
    },
    {
      heading: "People Analytics, Inclusion and Relations",
      areas: [
        { heading: "HR Analytics", text: "Workforce data, dashboards, attrition and hiring analysis. You produce a dashboard with a recommendation memo." },
        { heading: "Diversity and Inclusion", text: "Inclusive hiring, pay-equity checks and workplace policy. You produce an inclusion audit of a hiring process." },
        { heading: "Employee Relations and Organisational Relations", text: "Grievance handling, disciplinary procedure and labour compliance. You produce a disciplinary case file." },
      ],
    },
    {
      heading: "Leadership and Behaviour",
      areas: [
        { heading: "Managerial Interpersonal Skills and Group Dynamics", text: "Feedback, negotiation, team conflict and facilitation. You produce a recorded role-play with a development plan." },
        { heading: "Leadership, Power and Control", text: "How authority and influence shape organisational decisions. You produce a leadership case analysis." },
      ],
    },
  ],
};

export const HR_CURRICULUM = {
  heading: "PGDM HR Curriculum and Skills",
  structure: {
    heading: "How the Two Years Are Structured",
    text: [
      "In the PGDM in Human Resource Management, Year 1 builds management fundamentals such as organisational behaviour, economics, accounting and finance, marketing, operations and statistics. Year 2 concentrates on HR through the specialisation areas above, with a summer internship between the years ",
      { text: "[replace with the approved semester-wise syllabus]", bold: true },
      ".",
    ] satisfies RichText,
  },
  skills: {
    heading: "Skills and Add-On Certifications",
    items: [
      "Structured interviewing, salary structuring and HR dashboards",
      "Labour-law compliance, including the four Labour Codes in force since 21 November 2025",
      "Add-on courses: Predictive Analytics, Advanced Excel, Digital Marketing, Business Analytics, Big Data Analytics, AI with Prompt Engineering, Power BI / Tableau and Fund Accounting",
      "A separate certificate is awarded for an add-on course when you score above 75% in its exam",
    ],
  },
};

export const HR_DUAL = {
  heading: "PGDM in HR and Marketing: Dual Specialisation",
  // "programmes page" links to /programs.
  text: [
    "Fostiima's PGDM offers a dual specialisation option in the second year, so you can pair HR with a second area . HR with Marketing suits employer branding, campus hiring campaigns and internal communications roles. See the ",
    { text: "programmes page", href: "/programs" },
    " for all specialisation options.",
  ] satisfies RichText,
};

export const HR_ADMISSION = {
  heading: "PGDM in Human Resource Management Eligibility and Admission Process 2027-29",
  eligibility: {
    heading: "Eligibility",
    items: [
      "Bachelor's degree from a UGC-recognised university, in any discipline",
      "At least 50% marks or equivalent CGPA",
      "Final-year students and those awaiting results can apply",
      "Special consideration for 2+ years of relevant work experience",
    ],
  },
  exams: {
    heading: "Accepted Entrance Exams",
    text: "CAT, XAT, CMAT or FEAT (the Fostiima Eligibility and Aptitude Test). Expected cut-offs are about the 70th percentile for CAT or XAT and the 85th percentile for CMAT.",
  },
  selection: {
    heading: "Selection Process",
    steps: [
      "Submit your application online or in person.",
      "Written aptitude test.",
      "Group discussion.",
      "Personal interview.",
      "Offer letter, then fee payment.",
    ],
    note: "Leadership potential, academic ability and personal characteristics are evaluated.",
  },
  documents: {
    heading: "Documents Required",
    items: [
      "Application form, filled in capitals",
      "Photocopies of school and graduation certificates and mark sheets",
      "One self-attested passport-size photograph on the form, plus two extra",
      "Photocopies of CAT, XAT, CMAT or FEAT score sheets",
      "Optional application kit (prospectus, bulletins and form): Rs. 1,200 by demand draft or the payment gateway",
    ],
  },
  dates: [
    "Application dates for 2027-29: ",
    { text: "[insert opening date, last date, test and interview dates]", bold: true },
    ".",
  ] satisfies RichText,
};

export const HR_FEES = {
  heading: "PGDM HR Fees at Fostiima 2027-29",
  total: {
    heading: "Total Fee and Instalments",
    text: [
      "The total fee is Rs. 11,95,000 for two years, including registration fee. For Full payment schedule See ",
      { text: "Fee Structure", bold: true, href: "/fee-structure" },
    ] satisfies RichText,
  },
  includes: {
    heading: "What the Fee Includes",
    items: [
      "Laptop, books and study material",
      "Team-building and leadership camp",
      "A 4 to 5 day international exposure programme with a university or college in the Middle East or Far East (students should hold a passport)",
    ],
  },
  selectGroup: {
    heading: "Select Group Fee Track",
    text: "A Select Group track costs Rs. 12,75,000 for two years. Eligibility is 75 percentile or more in CAT or XAT and 60% or above throughout 10th, 12th and graduation.",
  },
};

export const HR_CAREERS = {
  heading: "Career Opportunities After PGDM HR",
  roles: {
    heading: "Job Roles After PGDM in Human Resource Management",
    items: [
      [{ text: "Recruiter / Talent Acquisition Executive:", bold: true }, " source, screen, coordinate interviews and manage offers"],
      [{ text: "Learning and Development Coordinator:", bold: true }, " run training needs analysis and delivery"],
      [{ text: "Compensation and Benefits Analyst:", bold: true }, " benchmark pay, build structures and support payroll"],
      [{ text: "HR Analyst:", bold: true }, " build dashboards and analyse attrition and hiring"],
      [{ text: "Employee Relations Executive:", bold: true }, " handle grievances, disciplinary process and compliance"],
      [{ text: "HR Operations Executive:", bold: true }, " run appraisal cycles and maintain HR systems"],
      [{ text: "Engagement and Inclusion Specialist:", bold: true }, " run surveys and inclusion programmes"],
    ] satisfies RichText[],
    growth: "With experience, graduates move towards HR Business Partner, HR Head and Chief People Officer roles.",
  },
  recruiters: {
    heading: "Industries and Recruiters",
    text: "Fostiima reports that its 2023-25 PGDM batch averaged placements above Rs. 11.15 lakh per annum across all specialisations. Recruiters have included ICICI Bank, Axis Bank, Kotak, Deloitte, BlackRock, Wipro, TCS, ITC, Nestle, Mondelez and Asian Paints.",
  },
  support: {
    heading: "Internships and Placement Support",
    text: [
      "Summer internship profile data by specialisation, including HR, is published on the ",
      { text: "Summer Internship", href: "/placement/summer-internship" },
      " page. Batch-wise recruiter and industry data is on the ",
      { text: "Final Placements", href: "/placement/final-placements" },
      " page.",
    ] satisfies RichText,
  },
};

export const HR_RECOGNITION = {
  heading: "Recognition: AICTE Approval and AIU Equivalence",
  items: [
    [
      "Fostiima's PGDM is AICTE-approved. Approval records for 2025-26 and 2026-27 are on the ",
      { text: "Awards and Accreditations", href: "/awards-accreditation" },
      " page.",
    ],
    ["A PGDM is treated as equivalent to an MBA only when the Association of Indian Universities (AIU) grants equivalence. AIU grants it to two-year full-time PGDMs from AICTE-approved autonomous institutes that are accredited, and the approval stays valid only while AICTE approval and accreditation remain valid."],
    ["Equivalence matters for PhD admission, UGC-NET and government posts that ask for \"MBA or equivalent\". Private-sector hiring rarely asks for it."],
    ["Fostiima's AIU status:"],
  ] satisfies RichText[],
};

export const HR_FORMATS = {
  heading: "PGDM HR vs Executive, Online and Distance HR Programmes",
  text: "Looking at the best or top PG executive human capital management options? Format comes first.",
  items: [
    [{ text: "Full-time PGDM HR (this programme):", bold: true }, " 2 years on campus for freshers and early-career applicants."],
    [{ text: "Executive or weekend PGDM / PG programme in HR or human capital management:", bold: true }, " usually 1 to 2 years for working professionals with several years of experience."],
    [{ text: "Online or distance PG diploma in HR:", bold: true }, " self-paced, with no campus placement support."],
  ] satisfies RichText[],
  closing: "Labels such as PGDM-HRDM, PGP in HR and Organisational Strategy (PGP-HR&OS) and MHRDM are used by other institutes for their own HR programmes. Check duration, approval and eligibility on each institute's page.",
};

export const HR_WHY = {
  heading: "Why Study PGDM HR at Fostiima",
  items: [
    [{ text: "Campus:", bold: true }, " Dwarka Sector 9, New Delhi"],
    [{ text: "Teaching:", bold: true }, " research and case-study based delivery"],
    [{ text: "Industry interaction:", bold: true }, " conclaves, conferences and the ", { text: "Margdarshak", href: "/margdarshak" }, " programme"],
    [{ text: "Faculty:", bold: true }, " core faculty who are IIM graduates, as stated by Fostiima"],
    [{ text: "Placements:", bold: true }, " batch-wise recruiter data on the ", { text: "Final Placements", href: "/placement/final-placements" }, " page"],
  ] satisfies RichText[],
};

export const HR_FAQS = {
  heading: "PGDM HR FAQs",
  items: [
    { question: "What is the full form of PGDM HR?", answer: "Post Graduate Diploma in Management (Human Resource Management). It is a 2-year full-time programme covering recruitment, learning and development, performance, compensation, employee relations and HR analytics." },
    { question: "What is PGDM in Human Resource Management?", answer: "PGDM in Human Resource Management is a 2-year full-time postgraduate programme that trains students to manage hiring, development, pay, performance and employee relations. Fostiima's version is AICTE-approved, open to graduates of any discipline, and runs on campus in Dwarka, New Delhi." },
    { question: "Is PGDM HR the same as PGDM HRM?", answer: "Yes. Institutes use both labels for the HR specialisation. Compare syllabus and approvals, not the abbreviation." },
    { question: "What is the eligibility for PGDM in Human Resource Management at Fostiima?", answer: "A bachelor's degree from a UGC-recognised university in any discipline, with at least 50% marks or equivalent CGPA. Final-year students can apply." },
    { question: "Which entrance exams are accepted?", answer: "CAT, XAT, CMAT or the Fostiima Eligibility and Aptitude Test (FEAT). Shortlisted candidates then take a group discussion and a personal interview." },
    { question: "What are the PGDM HR fees at Fostiima?", answer: "Rs. 11,95,000 for two years, including registration fee, payable in seven instalments. The first, Rs. 75,000, is due on receipt of the offer letter." },
    { question: "Is PGDM HR equivalent to an MBA in HR?", answer: "Only with AIU equivalence, which applies to two-year full-time PGDMs from accredited, AICTE-approved autonomous institutes. Ask the college for its AIU letter." },
    { question: "Can I do PGDM in HR and Marketing together?", answer: "Fostiima offers a dual specialisation option in the second year. HR with Marketing suits employer branding, talent marketing and engagement roles." },
    { question: "What jobs can I get after PGDM HR?", answer: "Recruiter, talent acquisition executive, L&D coordinator, compensation analyst, HR analyst, employee relations executive and HR operations roles." },
    { question: "Do I need an HR or commerce background?", answer: "No. Any graduation stream qualifies. Year 1 covers management fundamentals before HR specialisation begins." },
    { question: "Is work experience required?", answer: "No. Applicants with 2+ years of relevant experience receive special consideration." },
    { question: "Is there an online or distance PGDM in HR?", answer: "Online and distance HR diplomas exist, but they differ from a 2-year full-time PGDM in format and campus placement support. Fostiima's PGDM HR is full-time on campus." },
    { question: "How is PGDM HR different from executive human capital management programmes?", answer: "Executive programmes are usually weekend or part-time formats for experienced professionals. PGDM HR is full-time and open to freshers and experienced applicants." },
    { question: "Does the programme cover the new Labour Codes?", answer: "The four Labour Codes came into force on 21 November 2025, consolidating 29 central labour laws." },
  ],
};

export const HR_APPLY = {
  // Marked H4 in the document and rendered as an <h4>.
  heading: "Apply for PGDM HR 2027-29",
  text: "Applications are open for the 2027-29 batch.",
};
