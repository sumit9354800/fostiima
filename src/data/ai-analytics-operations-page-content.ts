// /programs/ai-analytics-operations body content from
// "PGDM AI and Analytics with Operations  page copy.docx", in the
// document's wording, headings and order. This is the page's whole body: the
// earlier template copy ("Specialization" category line, "PGDM
// Specialization", "Build Your Future with AI, Analytics & Operations", the
// plain subject list, "Interested in …?") is no longer shown on this page.
//
// Every section of the document is used; it has no [CONFIRM] or pending
// items. Lists the document writes inline ("1. … 2. …", "- … - …") are shown
// as lists, with the same words and punctuation.

import { ADMISSIONS_PHONE } from "@/config/contact";
import type { PageButton } from "@/components/programs/FormButtons";
import type { DataTable, RichText } from "@/data/program-content-types";

export const AIOPS_HERO = {
  heading: "PGDM in AI and Analytics with Operations Management at FOSTIIMA, Delhi",
  intro:
    "The PGDM in AI and Analytics at FOSTIIMA Business School, Dwarka, New Delhi is a two-year, full-time postgraduate diploma in management for graduates who want to lead with data. You learn core management, then specialise in artificial intelligence, predictive and big data analytics, and operations management, so you can apply AI where businesses measure it most: inventory, logistics, quality and service delivery. Because one program covers both fields, it suits students searching for a PGDM in AI and Analytics as well as those looking for a PGDM in Operations Management with modern, data-driven skills. Admissions are open for the 2027-29 batch.",
};

export const AIOPS_ABOUT = {
  heading: "About the PGDM in AI and Analytics with Operations Management",
  paragraphs: [
    "Companies no longer struggle to collect data; they struggle to turn it into decisions that cut cost and improve service. This specialization trains managers who can do exactly that. Year 1 builds your foundation in economics, accounting, marketing, people management and operations. Year 2 adds AI and analytics and applies them to the operational side of a business, where results show up in numbers every week.",
    "The program is designed for graduates from any stream who are comfortable with numbers and want a management career, not a pure coding career. You learn enough of the technology to work confidently with data teams, choose the right AI tools and explain results to leadership.",
  ],
  why: {
    heading: "Why a PGDM in Operations Management Needs AI and Analytics",
    paragraphs: [
      [
        "Operations is where AI’s value is easiest to prove. A better forecast means less stock sitting in warehouses; a smarter route means lower fuel cost; a quality model means fewer returns. McKinsey (2024) reports that embedding AI in distribution operations can reduce inventory by ",
        { text: "20–30%", bold: true },
        " and logistics costs by ",
        { text: "5–20%", bold: true },
        ".",
      ],
      [
        "The stakes are high in India in particular: an NCAER study for the Department for Promotion of Industry and Internal Trade estimated India’s logistics cost at ",
        { text: "7.8–8.9% of GDP in FY 2021-22", bold: true },
        ". Lowering that number is a stated goal of the National Logistics Policy (2022), and it depends on managers who understand both operations and data.",
      ],
    ] satisfies RichText[],
    leadIn: "How the three areas connect in practice:",
    table: {
      headers: ["Business question", "Analytics answers", "AI adds", "Operations decision"],
      rows: [
        ["How much will we sell next month?", "Historical sales trends", "Forecasts that adjust for festivals, prices and weather", "How much to produce and stock"],
        ["Why are deliveries late?", "Delay patterns by route and hub", "Real-time route suggestions", "Re-plan fleet and slots"],
        ["Where do defects come from?", "Defect rates by line and shift", "Image-based inspection", "Fix the process step"],
        ["Which supplier is risky?", "Lead-time and quality history", "Early-warning risk scores", "Dual-source or renegotiate"],
      ],
    } satisfies DataTable,
  },
  whyFostiima: {
    heading: "Why Study PGDM in AI and Analytics at FOSTIIMA",
    items: [
      [{ text: "Founded by IIM Ahmedabad alumni:", bold: true }, " FOSTIIMA was conceived and is managed by the 1973 batch of IIM Ahmedabad, and its entire core faculty are IIM graduates."],
      [{ text: "Operations hiring is real here:", bold: true }, " logistics companies made up ", { text: "33%", bold: true }, " of FOSTIIMA’s 2023–25 final placements by industry, and operations and analytics roles together made up ", { text: "21%", bold: true }, " by domain."],
      [{ text: "Two specializations in one track:", bold: true }, " 10 subjects that give you the depth of a PGDM in Operations Management (ERP, logistics, service operations, Six Sigma, Lean and sourcing) and the AI and analytics skills to modernise it."],
      [{ text: "AI on the agenda:", bold: true }, " FOSTIIMA’s conclave calendar includes the Responsible AI Summit 2026 and Mission AI Sashakt Bharat (January 2026, PHD Chamber of Commerce, New Delhi)."],
      [{ text: "Practical learning:", bold: true }, " Harvard and IIM case studies, simulation labs, Bloomberg terminals and a 2-month summer internship. A laptop is included in the fee."],
      [{ text: "Placement support:", bold: true }, " 100% placement assistance, with an average package of ₹11.20 LPA for the 2023–25 batch."],
    ] satisfies RichText[],
  },
};

export const AIOPS_SYLLABUS = {
  heading: "PGDM in AI and Analytics Syllabus (with Operations Management)",
  text: "The syllabus follows a “foundation first, specialization next” design, so analytics is always taught in a business context.",
  year1: {
    heading: "Year 1: Core Management Subjects",
    text: "Year 1 follows FOSTIIMA’s common PGDM curriculum.",
    table: {
      headers: ["Semester I", "Semester II"],
      rows: [
        ["Accounting for Managers & Financial Reporting", "Marketing Management II"],
        ["Managerial Economics", "Financial Management"],
        ["Business Statistics", "Managerial Accounting"],
        ["Decision Science", "Supply Chain Management"],
        ["Technology & Operations Management", "Strategic Management"],
        ["Computer Applications in Management", "Business Analytics"],
        ["Basic & Advanced Excel", "Tableau and Power BI"],
        ["Marketing Management I", "Marketing Research"],
        ["Human Capital Management I", "Human Capital Management II"],
        ["Effective Business Communication", "Managing E-Business"],
        ["Legal Aspects of Business", "International Business"],
        ["Written Analysis of Cases", "Sales & Distribution Management"],
      ],
    } satisfies DataTable,
    closing:
      "Year 1 also includes aptitude building, personality development, soft skills, digital marketing and contemporary business review modules. Common Year 2 subjects include Management Information System, Business Simulation Models, Transforming Business Through Emerging Technologies, and Strategic Analytics & Operations Management.",
  },
  aiSubjects: {
    heading: "Year 2: AI and Analytics Subjects",
    table: {
      headers: ["Subject", "What you learn", "Example of where it’s used"],
      rows: [
        ["Introduction to Artificial Intelligence", "How machine learning works, the difference between predictive and generative AI, and what AI agents can automate", "Choosing whether a problem needs AI at all"],
        ["AI in Business and Decision Making", "Picking high-value use cases, building a business case, keeping humans in the loop", "Approving a chatbot or pricing-engine pilot"],
        ["Ethics and Governance in AI", "Bias, transparency, privacy and accountability in AI systems", "Writing an AI usage policy for a team"],
        ["Predictive Analytics", "Regression, classification and time-series forecasting", "Forecasting weekly demand for a distributor"],
        ["Big Data Analytics", "Working with large, fast-moving datasets from apps, sensors and transactions", "Analysing order data from an e-commerce platform"],
      ],
    } satisfies DataTable,
  },
  opsSubjects: {
    heading: "Year 2: Operations Management Subjects",
    text: "These five subjects form the operations management core of the program, matching what students expect from a PGDM in Operations Management, with each one taught alongside the analytics that now drives it.",
    table: {
      headers: ["Subject", "What you learn", "Example of where it’s used"],
      rows: [
        ["Enterprise Resource Planning", "How finance, procurement, inventory and sales connect in one system", "Tracing a stock mismatch across modules"],
        ["Logistics Management", "Transportation, warehousing and distribution network design", "Choosing a new warehouse location"],
        ["Service Operations Management", "Capacity planning, queues and service quality", "Cutting patient waiting time at a clinic"],
        ["TQM, Six Sigma & BPR", "Quality systems, the DMAIC method and process redesign", "Reducing errors in invoice processing"],
        ["Lean Manufacturing, Strategic Sourcing & E-Business Operations", "Removing waste, supplier strategy and digital procurement", "Shortening procurement cycle time"],
      ],
    } satisfies DataTable,
    concepts: {
      heading: "Key Concepts Explained",
      items: [
        [{ text: "Six Sigma", bold: true }, " aims for no more than ", { text: "3.4 defects per million opportunities", bold: true }, ", using the DMAIC cycle: Define, Measure, Analyse, Improve, Control."],
        [{ text: "Lean", bold: true }, " focuses on removing the eight common wastes, such as waiting, excess inventory and unnecessary movement."],
        [{ text: "Predictive vs generative AI:", bold: true }, " predictive AI forecasts a number or category (next month’s demand); generative AI creates content (a draft supplier email or a summary of customer complaints)."],
        [{ text: "AI governance:", bold: true }, " India’s ", { text: "Digital Personal Data Protection Act, 2023", bold: true }, " allows penalties of up to ", { text: "₹250 crore", bold: true }, " per instance for certain breaches, and the ", { text: "EU AI Act", bold: true }, " entered into force in August 2024. Managers using customer data in AI tools need to know both."],
      ] satisfies RichText[],
    },
  },
  tools: {
    heading: "Tools and Software You’ll Use",
    table: {
      headers: ["Category", "Tools", "Where you learn it"],
      rows: [
        ["Spreadsheets", "Basic and Advanced Excel", "Semester I course and certification course"],
        ["Visualization", "Tableau, Power BI", "Semester II course and certification course"],
        ["Generative AI", "AI + Prompt Engineering", "Certification course"],
        ["Financial data", "Bloomberg terminals", "Labs"],
        ["Decision practice", "Business simulation labs", "Business Simulation Models, labs"],
      ],
    } satisfies DataTable,
  },
  projects: {
    heading: "Live Projects and Capstone",
    text: "Examples of the type of work:",
    items: [
      "Building a demand forecast for a consumer goods distributor and measuring its error against actual sales.",
      "Planning last-mile delivery routes for a local e-commerce hub.",
      "Running a Six Sigma project to reduce turnaround time in a hospital or service process.",
      "Writing a cost-benefit case for a generative AI customer-support pilot.",
    ],
  },
  certifications: {
    heading: "Certifications You Can Add",
    text: "FOSTIIMA offers value-added certification courses, with a separate certificate for each. To earn a certificate, students must score more than 75% in the exam. Courses relevant to this specialization:",
    items: [
      "Predictive Analytics",
      "Big Data Analytics",
      "Artificial Intelligence (AI) + Prompt Engineering",
      "Power BI / Tableau",
      "Advanced Excel",
    ],
  },
};

export const AIOPS_SKILLS = {
  heading: "Skills You Will Gain",
  text: "By the end of the PGDM in AI and Analytics, you should be able to show recruiters evidence, not just claims:",
  table: {
    headers: ["Skill", "What you can do", "Evidence for your CV"],
    rows: [
      ["Forecasting", "Build and test a demand or sales forecast", "Model with its accuracy score"],
      ["Data visualization", "Turn raw data into a decision dashboard", "Published dashboard link"],
      ["Process improvement", "Run a DMAIC or Lean project", "Before-and-after metric"],
      ["AI use-case planning", "Judge where AI saves money and where it doesn’t", "One-page business case"],
      ["Responsible AI", "Spot bias and privacy risks before rollout", "Risk checklist"],
      ["Systems thinking", "Trace a problem across procurement, inventory and delivery", "Process map"],
      ["Communication", "Explain analysis to non-technical leaders", "Recorded presentation"],
    ],
  } satisfies DataTable,
};

export const AIOPS_ELIGIBILITY = {
  heading: "PGDM in AI and Analytics Eligibility",
  academic: {
    heading: "Academic Eligibility",
    text: "Candidates need a bachelor’s degree from a recognised university",
    selectGroup: [
      "For the ",
      { text: "Select Group", bold: true },
      " (a separate fee track with committed placement opportunities of ₹10–25 LPA), candidates need:",
    ] satisfies RichText,
    items: [
      "60% or above throughout Class 10, Class 12 and graduation",
      "A CAT or XAT score of the 75th percentile or more",
    ],
  },
  exams: {
    heading: "Entrance Exams Accepted",
    items: [
      "CAT (Common Admission Test)",
      "XAT (Xavier Aptitude Test)",
      "CMAT (Common Management Admission Test)",
      "FEAT (FOSTIIMA Eligibility and Aptitude Test), FOSTIIMA’s own test",
    ],
  },
  streams: {
    heading: "Can Commerce, Arts or Non-Engineering Graduates Apply?",
    text: "Yes. The PGDM in AI and Analytics is open to BBA, B.Com, BA, B.Sc and B.Tech graduates alike. What helps most is comfort with school-level maths and basic Excel; the analytics and AI tools are taught from the ground up.",
  },
  coding: {
    heading: "Is Coding or Work Experience Required?",
    text: "No coding is needed before you join; the tools taught (Excel, Tableau, Power BI, AI + Prompt Engineering) are business-focused. Work experience is one of FOSTIIMA’s admission criteria, alongside leadership potential, academic ability and personal qualities",
  },
};

export const AIOPS_ADMISSION = {
  heading: "Admission Process for PGDM in AI and Analytics 2027-29",
  apply: {
    heading: "How to Apply",
    steps: [
      "Apply online at fostiima.org, or request the Application Kit (prospectus, information bulletins and application form) for ₹1,200, paid by demand draft to FOSTIIMA Business School or through the website’s payment gateway.",
      "Submit the completed application, in person or online, with the documents listed below.",
      "Provide a CAT, XAT or CMAT score, or take FEAT.",
      "Shortlisted candidates take the Written Aptitude Test, Group Discussion and Personal Interview.",
      "Receive your offer letter.",
      "Pay ₹75,000 immediately on receiving the offer letter to confirm your seat.",
    ],
  },
  documents: {
    heading: "Documents Required",
    items: [
      "Application form, filled in capital letters",
      "Photocopies of transcripts: certificates and mark sheets for graduation and school",
      "One self-attested passport-size photograph on the form, plus two extra photographs",
      "Photocopy of your CAT, XAT, CMAT or FEAT score sheet",
    ],
  },
};

export const AIOPS_FEES = {
  heading: "PGDM in AI and Analytics Fees and Scholarships",
  structure: {
    heading: "Fee Structure",
    total: [
      { text: "Total fee for PGDM admissions 2027-29: ₹11,95,000", bold: true },
      " for 2 years, including the registration fee.",
    ] satisfies RichText,
    table: {
      headers: ["Instalment", "Amount", "Due"],
      rows: [
        ["1", "₹75,000", "Immediately on receipt of the offer letter"],
        ["2", "₹2,50,000", "Within 30 days of registration"],
        ["3", "₹3,00,000", "On or before 14.08.2027"],
        ["4", "₹2,25,000", "On or before 15.01.2028"],
        ["5", "₹1,25,000", "On or before 01.04.2028"],
        ["6", "₹1,20,000", "On or before 14.06.2028"],
        ["7", "₹1,00,000", "On or before 01.08.2028"],
        ["Total", "₹11,95,000", ""],
      ],
    } satisfies DataTable,
    selectGroup: [
      { text: "Select Group fee:", bold: true },
      " ₹12,75,000 for 2 years, including the registration fee, with committed placement opportunities of ₹10–25 LPA.",
    ] satisfies RichText,
  },
  includes: {
    heading: "What the Fee Includes",
    items: [
      "Laptop, books and study material",
      "Team building and leadership camp at an outstation location",
      "International exposure and educational program of 4–5 days with a university or college in the Middle East or Far East (students should hold a valid passport)",
    ],
  },
  scholarships: {
    heading: "Scholarships",
    text: "Scholarships are provided to deserving candidates. Contact the admissions office for current criteria.",
  },
  loans: {
    heading: "Education Loans",
    text: "All nationalised banks offer education loans to FOSTIIMA PGDM students. Loans up to ₹4 lakh are processed without collateral; larger loans are available subject to each bank’s norms.",
  },
};

export const AIOPS_CAREERS = {
  heading: "Career Opportunities After PGDM in AI and Analytics",
  text: [
    "Demand for this skill set is growing fast. The World Economic Forum’s Future of Jobs Report 2025 ranks ",
    { text: "big data specialists", bold: true },
    " and ",
    { text: "AI and machine learning specialists", bold: true },
    " among the fastest-growing jobs worldwide, and expects AI and information processing to create ",
    { text: "11 million jobs by 2030", bold: true },
    ". In India, the AI market is projected to reach ",
    { text: "about US$17 billion by 2027", bold: true },
    " (Nasscom-BCG, 2024).",
  ] satisfies RichText,
  aiRoles: {
    heading: "Job Roles After PGDM in AI and Analytics",
    table: {
      headers: ["Role", "What the job involves", "Subjects that prepare you"],
      rows: [
        ["Data Analyst", "Finding patterns and building reports from business data", "Predictive Analytics, Big Data Analytics"],
        ["Demand Planner", "Forecasting demand and setting inventory levels", "Predictive Analytics, ERP"],
        ["AI Project Associate", "Coordinating AI tool rollouts with business teams", "AI in Business, Ethics & Governance"],
        ["BI / Reporting Analyst", "Building KPI dashboards for management", "Big Data Analytics, tool labs"],
      ],
    } satisfies DataTable,
  },
  opsRoles: {
    heading: "Job Roles After PGDM in Operations Management",
    table: {
      headers: ["Role", "What the job involves", "Subjects that prepare you"],
      rows: [
        ["Supply Chain Analyst", "Balancing supply, inventory and delivery across the network", "Logistics, ERP"],
        ["Operations Excellence Associate", "Leading Lean and Six Sigma improvement projects", "TQM, Six Sigma & BPR, Lean"],
        ["Procurement / Sourcing Analyst", "Analysing spend and choosing suppliers", "Strategic Sourcing, ERP"],
        ["Logistics Analyst", "Planning routes, warehouses and freight", "Logistics Management"],
        ["ERP Functional Consultant", "Setting up and improving ERP processes for clients", "ERP"],
        ["Service Operations Analyst", "Improving service speed and quality", "Service Operations Management"],
      ],
    } satisfies DataTable,
  },
  industries: {
    heading: "Industries Hiring AI, Analytics and Operations Graduates",
    items: [
      "E-commerce and quick commerce",
      "Logistics, warehousing and 3PL companies",
      "FMCG and retail",
      "Manufacturing and automotive",
      "Banking and financial services operations",
      "Healthcare and hospitals",
      "IT services and consulting",
    ],
    tableIntro: "At FOSTIIMA, the 2023–25 final placements by industry were:",
    table: {
      headers: ["Industry", "Share of students"],
      rows: [
        ["Logistics", "33%"],
        ["Advertising", "15%"],
        ["FMCG", "12%"],
        ["Retail Marketing", "12%"],
        ["Real Estate", "11%"],
        ["Consulting", "8%"],
        ["BFSI", "5%"],
        ["E-commerce", "3%"],
        ["EdTech", "1%"],
      ],
    } satisfies DataTable,
  },
  salary: {
    heading: "Salary After PGDM in AI and Analytics and Operations Management",
    text: [
      "At FOSTIIMA, the 2023–25 PGDM batch averaged ",
      { text: "₹11.20 LPA", bold: true },
      ", with a median of ",
      { text: "₹11.60 LPA", bold: true },
      " and packages of up to ",
      { text: "₹30 LPA", bold: true },
      ". Starting salaries depend on the role, sector and city, and on what you can show: a working forecast, a dashboard or a completed improvement project carries more weight in interviews than the specialization name alone. These figures are also reported in FOSTIIMA’s NIRF 2026 data.",
    ] satisfies RichText,
  },
  growth: {
    heading: "Career Growth Path",
    table: {
      headers: ["Years of experience", "Typical role"],
      rows: [
        ["0–3", "Analyst / Associate"],
        ["3–6", "Senior Analyst / Assistant Manager"],
        ["6–10", "Manager: Analytics, Supply Chain or Operations Excellence"],
        ["10+", "Head of Operations, Supply Chain or AI Transformation"],
      ],
    } satisfies DataTable,
  },
};

export const AIOPS_PLACEMENTS = {
  heading: "Placements and Internships",
  highlights: {
    heading: "Placement Highlights",
    table: {
      headers: ["Metric", "2023–25 batch"],
      rows: [
        ["Average package", "₹11.20 LPA"],
        ["Median package", "₹11.60 LPA"],
        ["Highest package", "₹30 LPA"],
        ["Placement assistance", "100%"],
      ],
    } satisfies DataTable,
    domainIntro: "Final placements 2023–25 by domain:",
    domains: {
      headers: ["Domain", "Share of students"],
      rows: [
        ["Finance", "34%"],
        ["Marketing", "23%"],
        ["Operations", "11%"],
        ["Analytics", "10%"],
        ["Digital Marketing", "9%"],
        ["Sales", "7%"],
        ["HR", "6%"],
      ],
    } satisfies DataTable,
  },
  recruiters: {
    heading: "Top Recruiters",
    paragraphs: [
      "Recruiters at FOSTIIMA include ICICI Bank, Axis Bank, Kotak Bank, ICICI Prudential, ICICI Prudential AMC, IDFC Bank, RBL Bank, Deloitte, BlackRock, Wipro, Protiviti, Hansa Research, TCS, Mondelez, ITC, Nestle, JK Tyre, Asian Paints, MRF Tyres, Berger Paints and Prism Johnson Cement.",
      "Recent placements relevant to analytics and operations include roles at Ecom Express (Management Trainee), Interocean (Executive Trainee), Genpact (Management Trainee), JLL (Finance Systems Analyst), Ameriprise (Analyst) and Deloitte (Associate Solution Advisor).",
    ],
  },
  internships: {
    heading: "Summer Internship Projects",
    text: "Every student completes a 2-month summer internship. The 2024–26 batch interned in consulting, HR, logistics operations and manufacturing, among other domains:",
    table: {
      headers: ["Internship profile (SIP 2024–26)", "Share of students"],
      rows: [
        ["Marketing & Sales (incl. Digital Marketing)", "45%"],
        ["Finance", "35%"],
        ["Research & Consulting", "10%"],
        ["HR", "5%"],
        ["Operations & Logistics", "5%"],
      ],
    } satisfies DataTable,
  },
  voices: {
    heading: "Student and Alumni Voices",
    quotes: [
      { quote: "My experience at FOSTIIMA has been enriching. The faculty, peer learning and industry exposure helped me develop both professionally and personally.", by: "PGDM student, 2023–2025" },
      { quote: "The learning environment at FOSTIIMA encourages students to participate, communicate and understand management concepts through practical experiences.", by: "PGDM student, 2023–2025" },
      { quote: "The combination of experienced faculty, corporate interaction and campus activities made my overall management education experience valuable.", by: "PGDM student, 2022–2024" },
    ],
  },
};

export const AIOPS_FACULTY = {
  heading: "Faculty for AI, Analytics and Operations",
  text: "FOSTIIMA’s entire core faculty are IIM graduates, with 50+ IIM alumni faculty and mentors bringing 30–40 years of corporate and academic experience. Faculty with backgrounds in supply chain, analytics and technology include:",
  table: {
    headers: ["Faculty member", "Industry experience", "Domain"],
    rows: [
      ["Mr. Vivek Kumar", "55+ years", "Supply Chain, FMCD, Consultancy, Teaching"],
      ["Dr. Vikram Tyagi", "52+ years", "International Business, Supply Chain, Teaching"],
      ["Mr. Rakesh Kumar", "38+ years", "Supply Chain, Solar Photovoltaic Products"],
      ["Mr. Hitesh Manocha", "25+ years", "Information Technology, Telecom, Office Automation"],
      ["Mr. Dhananjay Kumar", "15+ years", "Digital Marketing, Analytics, Business Strategy"],
      ["Ms. Mohini Deshwal", "10+ years", "Information Technology, Management"],
      ["Mr. Ferzand", "9+ years", "Analyst, Data Finance"],
    ],
  } satisfies DataTable,
};

export const AIOPS_WHO = {
  heading: "Who Should Apply?",
  items: [
    [{ text: "Fresh graduates from any stream", bold: true }, " who enjoy problem-solving and want a management career where decisions rest on data."],
    [{ text: "Engineering and science graduates", bold: true }, " who want to move from technical work into business and operations leadership."],
    [{ text: "Commerce and economics graduates", bold: true }, " looking for a PGDM in Operations Management that leads to supply chain, procurement or logistics roles."],
    [{ text: "Early-career professionals", bold: true }, " in operations, IT or services who want to lead AI-enabled projects."],
  ] satisfies RichText[],
};

export const AIOPS_FAQS = {
  heading: "PGDM in AI and Analytics: Frequently Asked Questions",
  items: [
    { question: "What is a PGDM in AI and Analytics?", answer: "A PGDM in AI and Analytics is a two-year postgraduate management diploma that combines business education with artificial intelligence and data analytics. FOSTIIMA’s version adds operations management, so you learn to use AI and data in supply chains, logistics, quality and services." },
    { question: "Is PGDM in AI and Analytics a good career option in India?", answer: "Yes. AI and big data roles are among the fastest-growing jobs globally (WEF, 2025), and India’s AI market is projected to reach about US$17 billion by 2027. Managers who can apply AI to operations are needed across e-commerce, logistics, manufacturing and services." },
    { question: "What is the PGDM in AI and Analytics syllabus?", answer: "Year 1 covers core management subjects. Year 2 covers ten specialization subjects: Introduction to AI, AI in Business and Decision Making, Ethics and Governance in AI, Predictive Analytics, Big Data Analytics, ERP, Logistics, Service Operations, TQM/Six Sigma/BPR, and Lean, Sourcing and E-Business Operations." },
    { question: "What is the eligibility for PGDM in AI and Analytics?", answer: "You need a bachelor’s degree and a valid CAT, XAT or CMAT score, or FOSTIIMA’s own FEAT. Shortlisted candidates take a written aptitude test, group discussion and personal interview." },
    { question: "Can I do a PGDM in AI and Analytics without coding knowledge?", answer: "Yes. No prior coding is required. The tools taught, such as Excel, Tableau, Power BI and AI + Prompt Engineering, are business-focused, and most of the work is about interpreting data and making decisions." },
    { question: "Can a B.Com or BA graduate do PGDM in AI and Analytics?", answer: "Yes. Graduates from commerce, arts and science streams are eligible. Basic maths and Excel skills help you get started faster." },
    { question: "What is the PGDM in AI and Analytics fee at FOSTIIMA?", answer: "The total fee for the 2027-29 batch is ₹11,95,000 for two years, including the registration fee, paid in seven instalments. It includes a laptop, books, a leadership camp and an international exposure program. Scholarships and education loans are available." },
    { question: "Which entrance exam is best for PGDM in AI and Analytics?", answer: "FOSTIIMA accepts CAT, XAT and CMAT scores, and also runs its own entrance test, FEAT. For the Select Group track, you need a CAT or XAT score of the 75th percentile or more." },
    { question: "What jobs can I get after PGDM in AI and Analytics?", answer: "Common roles include data analyst, demand planner, supply chain analyst, operations excellence associate, procurement analyst, logistics analyst, AI project associate and ERP functional consultant." },
    { question: "What is the salary after PGDM in AI and Analytics?", answer: "FOSTIIMA’s 2023–25 PGDM batch averaged ₹11.20 LPA, with a median of ₹11.60 LPA and packages up to ₹30 LPA. Pay depends on role, sector and city, and rises with experience as graduates move into manager roles in analytics, supply chain or operations." },
    { question: "What is a PGDM in Operations Management?", answer: "A PGDM in Operations Management is a two-year postgraduate management diploma focused on how businesses produce, source, store and deliver goods and services efficiently. It covers supply chain, logistics, quality, ERP and process improvement. At FOSTIIMA, these subjects are combined with AI and analytics in one specialization." },
    { question: "Is PGDM in Operations Management a good career option?", answer: "Yes. Every manufacturing, retail, e-commerce, healthcare and service business needs managers who run supply chains and processes. With India’s logistics costs estimated at 7.8–8.9% of GDP (NCAER), companies actively hire operations managers who can cut cost and delays using data." },
    { question: "What is the difference between a PGDM in AI and Analytics and a PGDM in Operations Management?", answer: "A PGDM in AI and Analytics teaches you to analyse data and apply AI to business decisions. A PGDM in Operations Management teaches you to run supply chains, logistics and processes. FOSTIIMA’s specialization combines both, so you learn to use AI and analytics to improve operations." },
    { question: "How is AI used in operations management?", answer: "AI is used to forecast demand, optimize delivery routes, predict machine breakdowns, inspect product quality using images and schedule staff. McKinsey (2024) estimates AI in distribution operations can cut inventory by 20–30% and logistics costs by 5–20%." },
    { question: "Is PGDM in AI and Analytics worth it for working professionals?", answer: "It suits early-career professionals who want to move from routine operations or IT work into AI-led decision roles and can take two years for full-time study." },
    { question: "What is the duration of PGDM in AI and Analytics at FOSTIIMA?", answer: "Two years, full time, across four semesters on campus in Dwarka, New Delhi, including a 2-month summer internship. You take the specialization in the second year, and dual specialization is available." },
    { question: "Is the FOSTIIMA PGDM approved and equivalent to an MBA?", answer: "Yes. FOSTIIMA’s two-year full-time PGDM is AICTE approved and recognised by the Association of Indian Universities (AIU) as equivalent to an MBA degree." },
    { question: "When is the last date to apply for PGDM 2027-29?", answer: "Admissions for 2027-29 are open now. Apply early, as interview slots are limited." },
  ],
};

export const AIOPS_APPLY = {
  heading: "Apply for PGDM in AI and Analytics 2027-29",
  text: "Ready to build a career where AI and data drive real operational decisions? Apply for the 2027-29 batch, download the brochure, or request a call back from our admissions team.",
  contact: [
    [
      { text: "Call:", bold: true },
      " ",
      { text: ADMISSIONS_PHONE.display, href: ADMISSIONS_PHONE.href },
      " · ",
      { text: "011-46126000", href: "tel:011-46126000" },
    ],
    [{ text: "Email:", bold: true }, " ", { text: "admissions@fostiima.org", href: "mailto:admissions@fostiima.org" }],
    [{ text: "Visit:", bold: true }, " FOSTIIMA Business School, Plot No. HAF-1, Dwarka Sector 9, New Delhi 110077 (9:00 am to 6:00 pm)"],
  ] satisfies RichText[],
  buttons: [
    { label: "Apply Now", form: "apply" },
    { label: "Download Brochure", form: "brochure" },
    { label: "Request a Call Back", form: "callback" },
  ] satisfies PageButton[],
};
