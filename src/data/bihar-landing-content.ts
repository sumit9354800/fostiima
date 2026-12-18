import type { CtaButton, LabelledItem } from "@/data/haryana-landing-content";

// Content for /pgdm-colleges-in-delhi-ncr-for-bihar-students.
//
// Source of truth: "Best PGDM College in Delhi NCR for Bihar Students.docx"
// (project root). Every string below is copied from that document as written,
// including its spelling, numbers and claims. Do not reword it here; change the
// document and copy the text again.
//
// Not shown on the page because they are notes to the author or have no value:
//   - every "[CONFIRM …]" marker and the "(CONFIRM full list; …)" note
//   - "with [CONFIRM minimum percentage]" in admission step 1
//   - "Dates: 2027-29 application deadline [CONFIRM]. Admission Day."
//   - the fee table's "Hostel (optional) | -----------" row (no amount given)
//   - "[Confirmed criteria, amount and any Bihar-specific options]" (Scholarships)
//   - "Confirm batch year, and verify all three packages; unusual if median is above average."
//   - "Placement rate: [CONFIRM]" (no value given)
//   - "On-campus hostel: [confirm availability, seats/room number, fees, rules]"
//   - "Rent: (Confirm or remove):"
//   - "Campus hostel availability is confirmed." at the end of the last FAQ
//     answer: the hostel bullet above says availability still has to be confirmed
// Each item is listed in Performance-Audit/bihar-landing-page-2026-12-16.md.
//
// Section eyebrows (EYEBROWS) are short navigation labels for the page design;
// they are not in the document.

export const BIHAR_PATH = "/pgdm-colleges-in-delhi-ncr-for-bihar-students";

export const BIHAR_SEO = {
  /** DOCX "Description Meta Tag" (the title tag), less its full stop, plus the site name. */
  title: "Best PGDM Colleges in Delhi NCR for Bihar Students | FOSTIIMA",
  /** DOCX "Meta Desc", as written. */
  description:
    "Looking for the best PGDM college in Delhi NCR for Bihar students? Please check fees, approvals, admission procedures, and travel to Dwarka. Apply now.",
};

export const EYEBROWS = {
  why: "Why Delhi NCR",
  compare: "Comparing Colleges",
  programme: "PGDM Programme",
  approvals: "Approvals & Entrance Exams",
  admission: "Admission Process",
  fees: "Fees, Loans & Scholarships",
  placements: "Placements",
  travel: "Travel to Dwarka",
  stay: "Hostel & PG",
  faq: "FAQs",
  enquiry: "Enquire",
} as const;

// DOCX CTAs, mapped to the site's existing forms (src/lib/open-form.ts):
// application → Apply Online; counsellor, eligibility, report and hostel
// requests → Request a Call Back.
export const CTA = {
  applyNow: { label: "Apply Now", form: "apply" },
  talkToCounsellor: { label: "Talk to a Counsellor", form: "callback" },
  checkEligibility: { label: "Check Your Eligibility", form: "callback" },
  startApplication: { label: "Start Your Application", form: "apply" },
  placementReport: { label: "Request the Placement Report", form: "callback" },
  hostelDetails: { label: "Get Hostel Details", form: "callback" },
} as const satisfies Record<string, CtaButton>;

export const BIHAR_HERO = {
  h1: "Best PGDM College in Delhi NCR for Bihar Students: Is Fostiima Dwarka a Good Fit?",
  intro:
    "Some of the most common queries of Bihar students while they are searching for the best PGDM colleges in Delhi NCR for Bihar students are always “Is it approved?”, “What will the cost be?” and “How far is it from home?” The PGDM course at Fostiima Business School, Dwarka, has been approved by the AICTE, is a two-year course, and is approximately 2 hours away from Patna by air. On this page, you will get to know about Approvals, PGDM Admission 2027-29, Fees, Placements, travel, and accommodation.",
  buttons: [CTA.applyNow, CTA.talkToCounsellor],
};

export const BIHAR_WHY = {
  heading: "Why Do Bihar Students Pick the Best PGDM Colleges in Delhi NCR?",
  intro:
    "Taking a post-graduate course 1,000 km away is a significant decision. Safety, cost and career return are all factors considered by families in Patna, Gaya, Muzaffarpur, Darbhanga and Bhagalpur. Delhi NCR addresses all those concerns.",
  points: [
    {
      label: "Strong hiring region.",
      text: "Delhi, Gurugram and Noida are the preferred locations for recruitment by banks, consulting companies, FMCG organizations, IT services and startups.",
    },
    {
      label: "Direct links to Bihar.",
      text: "Everyday connection between Patna and Gaya and Delhi via flight and night train.",
    },
    {
      label: "Easy daily life.",
      text: "Hindi is widely used in most of Delhi, and commuting is made easier by the Metro.",
    },
    {
      label: "Festival trips are possible.",
      text: "The journey for Chhath and Holi is booked early, but trains are available for the route.",
    },
  ] satisfies LabelledItem[],
};

export const BIHAR_COMPARE = {
  heading: "What Should You Compare Before You Shortlist?",
  intro: "For all of the colleges, check these four points:",
  checks: [
    { label: "Approval:", text: "Check AICTE Status on the AICTE Portal." },
    { label: "Total cost:", text: "Include all of the instalments, plus travel and living expenses." },
    { label: "Placement report:", text: "Inquire about the batch year, average and median packages." },
    {
      label: "Living arrangements:",
      text: "Consider the hostel, PG and safety as you'll be living away from home.",
    },
  ] satisfies LabelledItem[],
  outro: "The answers to each of these are provided in the sections below.",
  buttons: [CTA.checkEligibility],
};

export const BIHAR_PROGRAMME = {
  heading: "What Does Fostiima's PGDM Offer?",
  intro:
    "PGDM is a two-year management diploma which is a full-time course. Unlike university courses, a PGDM institute can also make the necessary changes in its programs, as per the changing needs of the industry.",
  /** "Specialisations:" — the names link to the existing programme pages. */
  specialisations: [
    { name: "Marketing", href: "/programs/pgdm-marketing" },
    { name: "Finance", href: "/programs/pgdm-finance" },
    { name: "HR", href: "/programs/pgdm-human-resource-management" },
    { name: "Business Analytics", href: "/programs/business-analytics" },
    { name: "International Business", href: "/programs/international-business" },
  ],
  facts: [
    { label: "Duration:", text: "2 years" },
    {
      label: "Method:",
      text: "Case studies, simulations, live projects, mentoring from industry professionals",
    },
    { label: "Internship:", text: "Two-month summer internship" },
    { label: "Campus:", text: "Plot No. HAF-1, Dwarka Sector 9, New Delhi 110077" },
  ] satisfies LabelledItem[],
  /** "The Fostiima PGDM programme page lists the full curriculum." */
  curriculum: { before: "The ", link: "Fostiima PGDM programme page", after: " lists the full curriculum.", href: "/programs/pgdm" },
  image: {
    src: "/home/campus/campus02.webp",
    width: 743,
    height: 305,
    alt: "PGDM students in a classroom at FOSTIIMA Business School, Dwarka, New Delhi",
  },
};

export const BIHAR_APPROVALS = {
  heading: "Is the PGDM Approved? Which Entrance Score is Best?",
  intro:
    "Approval includes loans, employer checks, and post-course options. Never take a college's word for it.",
  /** "The approval records … are posted on Fostiima's accreditation web page." */
  aicte: {
    label: "AICTE:",
    before: "PGDM is AICTE Approved. The approval records for 2025-26 and 2026-27 are posted on Fostiima's ",
    link: "accreditation web page",
    after: ".",
    href: "/awards-accreditation",
  },
  aiu: { label: "AIU:", text: "Fostiima states that AIU treats the two-year PGDM as equal to an MBA." },
  scores: {
    label: "Scores accepted:",
    text: "CAT, XAT, CMAT or FEAT, Fostiima's own test. Whether GMAT, MAT, and ATMA are accepted or not.",
  },
  noScore:
    "If you don't have a score yet, there's no need to worry. Check out the institute-level path with the admissions team.",
};

export const BIHAR_ADMISSION = {
  heading: "How Does PGDM Admission 2027-29 Work for Bihar Students?",
  intro:
    "For Bihar applicants, a normal process is followed. There is no separate quota for Bihar in Fostiima. Establish confirmation of any provisions at the state level.",
  steps: [
    {
      label: "Check eligibility.",
      text: "Pass a recognised university. Applications from final-year students might be accepted.",
    },
    { label: "Apply online.", text: "Add your CAT, XAT, CMAT or FEAT score to the form." },
    { label: "Take the written test.", text: "Your academic record is reviewed as well." },
    {
      label: "Attend the GD and personal interview.",
      text: "Ask if they can do this online for outstation students.",
    },
    { label: "Accept the offer.", text: "Pay to reserve a seat." },
  ] satisfies LabelledItem[],
  documentsHeading: "Papers to have on hand:",
  documents: [
    "Class 10 and 12 marksheets",
    "Graduation marksheets or provisional certificate",
    "Entrance exam scorecard",
    "Aadhaar or PAN",
    "Passport-size photographs",
    "Bihar domicile or caste certificate, if a scholarship or loan needs it",
  ],
  buttons: [CTA.startApplication],
};

export const BIHAR_FEES = {
  heading: "What Are the Fees, and Can You Get a Loan or Scholarship?",
  /** "The Fostiima fee structure has the official schedule." links to the Fee Structure page. */
  intro: {
    before: "The total PGDM fee for 2027-29 is ₹11,95,000, paid in instalments. The ",
    link: "Fostiima fee structure",
    after: " has the official schedule.",
    href: "/fee-structure",
  },
  table: {
    columns: ["Item", "Amount / due date"],
    rows: [
      ["Total fee (2 years)", "₹11,95,000"],
      ["1st instalment, after offer letter", "₹75,000"],
      ["2nd instalment, within 30 days of registration", "₹2,50,000"],
      ["3rd instalment, by 14.08.2027", "₹3,00,000"],
      ["4th instalment, by 15.01.2028", "₹2,25,000"],
      ["5th instalment, by 01.04.2028", "₹1,25,000"],
      ["6th instalment, by 14.06.2028", "₹1,20,000"],
      ["7th instalment, by 01.08.2028", "₹1,00,000"],
      ["Application kit", "₹1,200"],
    ],
  },
  inclusions:
    "The fee includes a laptop, books and study material, a leadership camp and an international exposure programme. A passport will be required.",
  livingCosts: "Add living expenses to this too, since you will be away from home.",
  loans: {
    label: "Loans:",
    text: "PGDM courses are funded by the nationalised banks that have branches in Bihar and are approved by AICTE. Loans up to ₹4 lakh are processed without providing any security and the greater amount is processed according to banks' norms. Inquire if this programme is covered by the Bihar Student Credit Card scheme.",
  },
  scholarships: { label: "Scholarships:", text: "Fostiima offers scholarships to deserving students." },
};

export const BIHAR_PLACEMENTS = {
  heading: "What Do Verified Placement Figures Show?",
  intro: "The figures are taken from the placement report by Fostiima.",
  figures: [
    { label: "Highest package:", value: "₹30 LPA" },
    { label: "Average package:", value: "₹11.20 LPA" },
    { label: "Median package:", value: "₹11.60 LPA" },
  ],
  recruiters:
    "The recruiters mentioned were: Deloitte, KPMG, Colgate-Palmolive, Mondelēz, Wipro, Infosys, Axis Bank, ICICI Bank, Kotak Mahindra Bank, IndusInd Bank, Tata Chemicals and others.",
  /** "Refer to the placement report for batch information." */
  report: { before: "Refer to the ", link: "placement report", after: " for batch information.", href: "/placement/final-placements" },
  buttons: [CTA.placementReport],
};

export const BIHAR_TRAVEL = {
  heading: "Getting from Patna and Other Bihar Cities to Dwarka",
  intro:
    "Most students take an overnight train to Delhi and then transfer to a metro. Use these as a guideline and confirm with current timetables before booking.",
  columns: ["Start", "Way to reach Delhi", "Approx. time"],
  rows: [
    {
      from: "Patna",
      route: "Train to New Delhi, or flight to Delhi airport",
      time: "About 12 hours by train; about 1 h 40 min to 2 h by air",
    },
    {
      from: "Gaya",
      route: "Train to New Delhi, or flight",
      time: "About 11.5 hours by the fastest train; about 1 h 35 min by air",
    },
    {
      from: "Muzaffarpur",
      route: "Train to New Delhi; or road to Patna or Darbhanga airport, then flight",
      time: "About 16.5 hours by the fastest train (Rajdhani); about 17 h 50 min on the daily Swatantrata Senani Express. About 4 hours door-to-door by taxi and flight",
    },
    {
      from: "Darbhanga",
      route: "Direct flight to Delhi airport, or train to New Delhi",
      time: "About 1 h 50 min to 2 h by flight; about 20.5 hours by the fastest train",
    },
    {
      from: "Bhagalpur",
      route: "Train to New Delhi, or train/road to Patna and then flight",
      time: "About 16.5 hours by the fastest train (runs on limited days); most trains take about 19 h 40 min or longer. About 7.5 hours via Patna by train and flight",
    },
    {
      from: "Purnia",
      route: "Train to New Delhi, or flight from Purnea airport",
      time: "About 21 h 40 min by the daily Seemanchal Express; about 1 h 20 min by direct flight",
    },
  ],
  nearCampus:
    "The metro to Dwarka from New Delhi station takes about 45 minutes. The campus is approximately 15 km from the airport and 22 km from New Delhi station by road. The distance between the stations of Dwarka Sector 9 and 10 is approximately 0.7 to 1 km.",
  important: {
    label: "Important:",
    text: "Many trains run overnight, arriving in the morning, so make sure you have your first night's sleep sorted before you leave.",
  },
};

export const BIHAR_STAY = {
  heading: "Living in Dwarka: Hostels, PGs and First-Week Tips",
  intro:
    "Students from nearby states may be able to commute from home. This is important for students from Bihar; that is, you will most likely reside in the vicinity of the campus. The layout of Wards in Dwarka makes the process of house-hunting relatively easy.",
  options: [
    { label: "PGs and flats:", text: "Single, double or triple sharing in adjoining PGs or flats." },
    {
      label: "Food:",
      text: "Tiffin service, mess options and local food are available. Inquire about vegetarian options if necessary.",
    },
    {
      label: "Safety:",
      text: "Choose a registered PG, ask if they have CCTV, and ask if curfew is enforced; have a relative check it if possible.",
    },
    { label: "First Week:", text: "Come early and settle your room, metro card, and local bank account." },
  ] satisfies LabelledItem[],
  buttons: [CTA.hostelDetails],
};

export const BIHAR_FAQ_HEADING = "Frequently Asked Questions";

export const BIHAR_FAQS = [
  {
    id: "bihar-best-pgdm-colleges",
    question: "Which are the best PGDM colleges in Delhi NCR for Bihar students?",
    answer:
      "No one college is right for everybody. Check AICTE approval, full cost, placement reports, and hostel facilities. Considering its metro connectivity and industry-driven PGDM, Fostiima in Dwarka is a must-add to your list. If you're unable to visit, request a virtual campus tour.",
  },
  {
    id: "bihar-apply-from-bihar",
    question: "Can I apply from Bihar for PGDM admission 2027-29?",
    answer:
      "Yes. There is no restriction for students from any state, and they are required to have a graduation degree along with a valid CAT, XAT, CMAT, or FEAT score. Inquire with the admissions office about interviews for outstation students conducted online, and confirm the interview date that is currently open before travelling.",
  },
  {
    id: "bihar-travel-from-patna",
    question: "How long does it take to reach Dwarka from Patna?",
    answer:
      "The airfare from Patna to Delhi takes about 1:40 minutes to 2 hours. It takes approximately 12 hours by train. Count the time it takes to get to and from the airport or metro. Obtain the current timetables of the trains and planes before making a reservation.",
  },
  {
    id: "bihar-cost-and-loan",
    question: "What does the PGDM cost, and can I borrow for it?",
    answer:
      "The total is ₹11,95,000 for 2027-29, in instalments. Nationalised banks provide education loans, which can be availed up to ₹4 lakh without any collateral. Loans are issued according to the rules of the bank if they are larger. Inquire about the acceptance of the Bihar Student Credit Card.",
  },
  {
    id: "bihar-pgdm-mba",
    question: "Does the PGDM count as an MBA?",
    answer:
      "According to Fostiima, the PGDM program at AIU is a two-year program that's equivalent to an MBA. If you're applying for a government position or a PhD, always refer to the employer's or university's own eligibility conditions first.",
  },
  {
    id: "bihar-dwarka-safety",
    question: "Will I be safe living in Dwarka?",
    answer:
      "Dwarka is a metro-connected planned residential area with shops and plenty of PGs. Safety varies from property to property, so please discuss CCTV, curfew timings, and meals before paying a deposit.",
  },
] as const;

export const BIHAR_ENQUIRY = {
  heading: "Enquiry Form",
  text: "Applying from Bihar? Share your information with our admissions team, and they will call you back with dates, fees, and scholarship information.",
  // The site's existing enquiry forms: Request a Call Back and Apply Online.
  buttons: [CTA.talkToCounsellor, CTA.applyNow],
};
