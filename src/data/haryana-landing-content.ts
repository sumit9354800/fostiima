import type { SiteFormKey } from "@/lib/open-form";

// Content for /pgdm-colleges-in-delhi-ncr-for-haryana-students.
//
// Source of truth: "Best PGDM College in Delhi NCR for Haryana Students.docx"
// (project root). Every string below is copied from that document as written,
// including its spelling, numbers and claims. Do not reword it here; change the
// document and copy the text again.
//
// Not shown on the page because they are notes to the author, not page text:
//   - every "[CONFIRM …]" marker and "(confirm trimester or semester pattern)"
//   - "Confirm batch year; if median is above average, then it is uncommon."
//   - "Bank or NBFC tie-ups" (an unfinished note after the Loans paragraph)
//   - the second Scholarships sentence ("The points and the quantity … shall be confirmed.")
//   - "Write and sign the letter to the AIU."
//   - "Campus hostel: Confirm availability, seats, room, fees, rules."
//   - "Rent: CONFIRM or remove:"
//   - "Dates: Application deadline for 2027-29 [CONFIRM]. The date when …"
//   - the fee table's "Hostel (optional) | ------" row (no amount given)
//   - "with at least [CONFIRM percentage]" in admission step 1
//   - "Availability of campus hostels." at the end of the last FAQ answer
// The Gurugram travel row repeats its metro time inside the Route column; the
// repeat is shown once, in the time column. Each item is listed in
// Performance-Audit/haryana-landing-page-2026-12-14.md for the content team.
//
// Section eyebrows (EYEBROWS) are short navigation labels for the page design;
// they are not in the document.

export const HARYANA_PATH = "/pgdm-colleges-in-delhi-ncr-for-haryana-students";

export const HARYANA_SEO = {
  /** DOCX "Title tag" plus the site name, as the brief suggests. */
  title: "Best PGDM College in Delhi NCR for Haryana Students | FOSTIIMA",
  /** DOCX "Meta description", as written. */
  description:
    "Find the Top PGDM college for Haryana students in Delhi NCR. Check fees, approval, admission procedure and Dwarka travel. Apply now.",
};

export type CtaButton = { label: string; form: SiteFormKey };
export type LabelledItem = { label: string; text: string };

/** Splits "You stay near home. Parents may …" into its first sentence and the rest, for card layouts. */
export function splitLead(bullet: string): LabelledItem {
  const end = bullet.indexOf(". ");
  return end === -1
    ? { label: bullet, text: "" }
    : { label: bullet.slice(0, end + 1), text: bullet.slice(end + 2) };
}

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

export const HARYANA_HERO = {
  h1: "PGDM in Delhi NCR for Haryana Students: Fostiima Dwarka   (2027-29)",
  intro:
    "A good management programme is not far away for students of Haryana. The Fostiima Business School at Dwarka is a two-year PGDM with AICTA approval, a metro ride away from both Gurugram and Faridabad and among the best PGDM colleges in Delhi NCR for the residents of Haryana. Learn more about the fees, approvals, admission process, placements, travel routes and accommodation options here.",
  buttons: [CTA.applyNow, CTA.talkToCounsellor],
};

export const HARYANA_WHY = {
  heading: "What Makes Delhi NCR a Natural Choice for Haryana Students?",
  intro:
    "For many families from Haryana, it's not a choice of studying in NCR, but how close to home. Gurugram, Faridabad, and Sonipat lie within the area while Rohtak, Panipat and Karnal are just a few minutes away.",
  points: [
    "You stay near home. Parents may tour the campus and you can return again a weekend later and not travel far.",
    "Jobs are close by. Internships and live projects are accessible in the corporate towers of Gurugram and Delhi's business districts.",
    "Travel is simple. The cities of Haryana are connected to south-west Delhi by Metro lines, highways and Dwarka Expressway.",
    "Costs can stay lower. Students from the nearby districts are able to compare commuting with paying for the hostel.",
  ],
};

export const HARYANA_COMPARE = {
  heading: "How Should You Compare PGDM Colleges?",
  intro: "Apply the four checks to all colleges you are considering:",
  checks: [
    { label: "Approval:", text: "Get AICTE Status at AICTE Portal." },
    { label: "Total cost:", text: "Add up every installment, not only the first payment." },
    { label: "Placement data:", text: "Ask for the report, the batch year and both average and median packages." },
    { label: "Daily life:", text: "Work out travel time from home, and if a hostel or PG is suitable for you." },
  ] satisfies LabelledItem[],
  outro: "Below are answers to each of these questions for Fostiima.",
  buttons: [CTA.checkEligibility],
};

export const HARYANA_PROGRAMME = {
  heading: "What Will You Study in Fostiima's PGDM?",
  intro:
    "PGDM is a full time 2-year management diploma. PGDM institutes are not affiliated with any universities syllabus so they can adjust the courses swiftly when the industry changes.",
  /** "Specialisations:" — the names link to the existing programme pages. */
  specialisations: [
    { name: "Marketing", href: "/programs/pgdm-marketing" },
    { name: "Finance", href: "/programs/pgdm-finance" },
    { name: "HR", href: "/programs/pgdm-human-resource-management" },
    { name: "Business Analytics", href: "/programs/business-analytics" },
    { name: "International Business", href: "/programs/international-business" },
  ],
  facts: [
    { label: "Duration:", text: "Two years" },
    {
      label: "Student learning:",
      text: "Case discussions, simulations, projects with companies and mentoring by industry professionals",
    },
    { label: "Internship:", text: "A two-month summer internship" },
    { label: "Address:", text: "Plot No. HAF-1, Dwarka Sector 9, New Delhi 110077" },
  ] satisfies LabelledItem[],
  /** "The Fostiima PGDM programme page has the full curriculum." */
  curriculum: { before: "The ", link: "Fostiima PGDM programme page", after: " has the full curriculum.", href: "/programs/pgdm" },
  image: {
    src: "/home/campus/campus02.webp",
    width: 743,
    height: 305,
    alt: "PGDM students in a classroom at FOSTIIMA Business School, Dwarka, New Delhi",
  },
};

export const HARYANA_APPROVALS = {
  heading: "Is Fostiima's PGDM Approved? Which Exams Count?",
  intro:
    "Approval will impact the loan, your degree's credibility with employers and your chances upon graduation. Check it for yourself at all times.",
  aicte: {
    label: "AICTE:",
    before: "Fostiima's PGDM is AICTE-approved, and the college lists its 2025-26 and 2026-27 records on its ",
    link: "accreditation page",
    after: ".",
    href: "/awards-accreditation",
  },
  aiu: { label: "AIU:", text: "Fostiima says AIU treats its two-year PGDM as equal to an MBA." },
  exams: {
    label: "Entrance scores:",
    text: "CAT, XAT, CMAT or FEAT, Fostiima's own test. Check if GMAT, MAT and ATMA are accepted.",
  },
  noScore: "No score yet? Inquire from the admissions team about the institute-level path.",
};

export const HARYANA_ADMISSION = {
  heading: "How Do Haryana Students Get PGDM Admission for 2027-29?",
  intro: "All states follow the same procedures. No separate Haryana route is published by Fostiima.",
  steps: [
    { title: "Confirm you qualify.", text: "To get a job, one must have a recognised university degree. Final year students may apply." },
    { title: "Submit the application.", text: "Add your CAT, XAT, CMAT or FEAT score." },
    { title: "Sit the written test.", text: "The academic record is also looked at by Fostiima." },
    { title: "Attend the group discussion and interview.", text: "(ONLINE or in class)" },
    { title: "Accept the offer.", text: "Please pay the first installment in order to secure your seat." },
  ],
  documentsHeading: "Keep these ready:",
  documents: [
    "Class 10 and 12 marksheets",
    "Graduation marksheets or provisional certificate",
    "Entrance scorecard",
    "Aadhaar or PAN",
    "Passport-size photographs",
    "Haryana domicile certificate (if required by the scholarship)",
  ],
  buttons: [CTA.startApplication],
};

export const HARYANA_FEES = {
  heading: "What Does the PGDM Cost, and How Can You Pay?",
  intro:
    "The full PGDM fee for 2027-29 is ₹11,95,000, split into instalments. Official Fostiima fee schedule is provided in the following.",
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
    "The fee includes a laptop, books and study material, a leadership camp and an international exposure programme. Passport is required.",
  loans: {
    label: "Loans:",
    text: "Nationalised banks finance PGDM courses approved by AICTE and with branches in Haryana. Up to ₹4 lakh can be sanctioned without any collateral and beyond that, it is subject to each bank's rules.",
  },
  scholarships: { label: "Scholarships:", text: "students who deserve them are awarded scholarships from Fostiima." },
};

export const HARYANA_PLACEMENTS = {
  heading: "What Do the Placement Numbers Say?",
  intro: "The numbers below are from Fostiima's report on his own placement.",
  figures: [
    { label: "Highest package:", value: "₹30 LPA" },
    { label: "Average package:", value: "₹11.20 LPA" },
    { label: "Placement rate:", value: "100%" },
  ],
  companies: {
    label: "Companies on the list:",
    text: "Deloitte, KPMG, Colgate-Palmolive, Mondelēz, Wipro, Infosys, Axis Bank, ICICI Bank, Kotak Mahindra Bank, IndusInd Bank, Tata Chemicals and others",
  },
  /** "Open the placement report for details by batch." */
  report: { before: "Open the ", link: "placement report", after: " for details by batch.", href: "/placement/final-placements" },
  buttons: [CTA.placementReport],
};

export const HARYANA_TRAVEL = {
  heading: "How Do You Get to Dwarka from Rohtak and Other Haryana Cities?",
  intro:
    "Dwarka is in South-West Delhi and has a connection to the Blue Line. All times given are approximate and depend on the typical conditions. Look at real-time metro, train and bus timetables before riding.",
  columns: ["Starting point", "Route", "Approx. time"],
  rows: [
    {
      from: "Rohtak / Bahadurgarh",
      route: "Green Line to Kirti Nagar, then Blue Line towards Dwarka; or drive via NH-9",
      time: "About 2 h 20 min by train and metro; about 1 hour by car (around 60 km)",
    },
    {
      from: "Gurugram",
      route: "Yellow Line to Rajiv Chowk, then Blue Line; or drive via Dwarka Expressway",
      time: "About 1 h 30 min to 1 h 50 min by metro; about 20 to 25 min by car in light traffic",
    },
    {
      from: "Faridabad",
      route: "Violet Line to Mandi House, then Blue Line",
      time: "About 1 h 40 min from Old Faridabad; about 1 h 55 min from Ballabhgarh",
    },
    {
      from: "Sonipat",
      route: "Bus or road to Delhi, then Metro",
      time: "About 2 hours by bus and metro; about 1 hour by car (around 59 km)",
    },
    {
      from: "Panipat",
      route: "Train or bus to Delhi, then Metro",
      time: "About 3 hours in total (train about 1 hour, then about 45 min on the metro)",
    },
    {
      from: "Karnal",
      route: "Train to Delhi, then Metro",
      time: "About 3 to 4 hours in total (train about 2 hours, then the metro)",
    },
    {
      from: "Ambala",
      route: "Train to Delhi, then Metro",
      time: "About 3 to 4 hours in total (train about 2 hours, then the metro)",
    },
    {
      from: "Hisar",
      route: "Train or bus to Delhi, then Metro",
      time: "About 5 to 5.5 hours by train and metro; about 2.5 to 3 hours by road",
    },
  ],
  nearCampus: {
    label: "Near the campus:",
    text: "Dwarka Sector 9 metro station and Dwarka Sector 10 metro station are approximately 0.7 to 1 km away. The airport is about 15 km by road, and New Delhi railway station is about 22 km.",
  },
};

export const HARYANA_STAY = {
  heading: "Where Can You Stay Around the Dwarka Campus?",
  intro:
    "In Haryana, most of the students take a bus to school, followed by hostel or PG after the school timings were finalized. It's easier to find a room in Dwarka because of its planned layout.",
  options: [
    { label: "PGs and shared flats:", text: "Single, double and triple sharing in adjacent neighbourhoods." },
    {
      label: "Commuting instead:",
      text: "From Gurugram, Bahadurgarh or Sonipat, the commute is realistic if you travel by car. If coming from a more distant city, a hostel or PG makes more sense.",
    },
    { label: "Before paying:", text: "Check for a registered PG, inquire about CCTV and curfew, and physically visit." },
  ] satisfies LabelledItem[],
  buttons: [CTA.hostelDetails],
};

export const HARYANA_FAQ_HEADING = "Haryana Students Ask: Your Questions Answered";

export const HARYANA_FAQS = [
  {
    id: "haryana-best-pgdm-colleges",
    question: "Which are the best PGDM colleges in Delhi NCR for Haryana students?",
    answer:
      "There is no one size fits all college. Check the placement rate, fees and AICTE approval along with travelling distance. Fostiima Dwarka should definitely be a part of that list, owing to its metro connectivity and industry oriented PGDM programme. Make a campus visit and speak with students before making a decision.",
  },
  {
    id: "haryana-apply-from-haryana",
    question: "Can I apply from Haryana for PGDM admission 2027-29?",
    answer:
      "Yes. Applicants with a graduation degree and existing CAT, XAT, CMAT or FEAT score are eligible for applying from any state. The subsequent batch of 2027-29 is following Fostiima's published calendar so please inquire with the admissions team about any current deadlines and eligibility.",
  },
  {
    id: "haryana-daily-travel",
    question: "Can I travel daily from Gurugram or Rohtak?",
    answer:
      "Some students do manage to do it, particularly from Gurugram and Bahadurgarh, where the road trip takes about an hour in good traffic to reach the city. The trip to and from the metro takes approximately 1.5 to 2.5 hours. Check the class hours, compare the cost of traveling with hostel or PG.",
  },
  {
    id: "haryana-fee-and-loan",
    question: "What is the total PGDM fee, and is a loan possible?",
    answer:
      "The total is ₹11,95,000 for 2027-29, paid in instalments. The nationalized banks provide education loans that do not require collateral and have a maximum limit of ₹4 lakh. The rules of the bank are applied to larger loans. The team can provide assistance with paperwork.",
  },
  {
    id: "haryana-pgdm-mba",
    question: "Is the PGDM equal to an MBA?",
    answer:
      "AIU acknowledges its Two-year PGDM's equal to an MBA, Fostiima says. For government positions or PhD, always refer to the organisation's own criteria.",
  },
  {
    id: "haryana-dwarka-outside-delhi",
    question: "Is Dwarka suitable for students from outside Delhi?",
    answer:
      "Yes, it is a planned residential community, with metro access, and lots of PGs. Rent and safety varies across sectors – please check on CCTV, curfew and food before renting.",
  },
] as const;

export const HARYANA_ENQUIRY = {
  heading: "Enquiry Form",
  text: "Are you applying from Haryana? Submit your contact information and our team will contact you with available dates, fees and scholarships.",
  // The site's existing enquiry forms: Request a Call Back and Apply Online.
  buttons: [CTA.talkToCounsellor, CTA.applyNow],
};
