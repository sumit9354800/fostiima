import { STATE_EYEBROWS } from "@/components/state-landing/eyebrows";
import type { CtaButton, StateLandingContent } from "@/components/state-landing/types";

// Content for /pgdm-colleges-in-delhi-ncr-for-madhya-pradesh-students.
//
// Source of truth: "Best PGDM College in Delhi NCR for Madhya Pradesh Students.docx"
// (project root). Every string below is copied from that document as written,
// including its spelling, punctuation, numbers and claims. Do not reword it
// here; change the document and copy the text again. No text from the
// Haryana, Bihar or Uttar Pradesh pages is used.
//
// Not shown on the page because they are notes to the author or have no value
// (as on the Haryana and Bihar pages):
//   - every "[CONFIRM …]" marker, "(to be confirmed)" and "[Send and endorse an official letter]"
//   - "with [CONFIRM minimum percentage]" in admission step 1
//   - "The application deadline for Dates is 2027-29 [CONFIRM]. Admissions open date (to be confirmed)."
//   - the fee table's "Hostel (optional) | ------" row (no amount given)
//   - "The year is confirmed in a batch – check all three packages – a median
//     above the average is unusual." (placements intro): the author note the
//     Bihar page also leaves out
//   - "Placement rate: [CONFIRM]" (no value given)
//   - "Campus hostel: [CONFIRM availability, seats, room types, fees and rules]"
//   - "Rent: [CONFIRM or remove]"
//   - "Campus hostel availability:" at the end of the last FAQ answer (no value given)
// Each item is listed in Performance-Audit/mp-landing-page-design-implementation-2026-12-21.md.
//
// Kept as written although the client may want to check them (see that report):
// the Bhopal/Indore FAQ answer, which names "Lucknow Jn"; the line "schedule is
// provided in the following."; and "AI, Analytics & Operations" in the
// specialisations.

export const MP_PATH = "/pgdm-colleges-in-delhi-ncr-for-madhya-pradesh-students";

// DOCX CTAs, mapped to the site's existing forms (src/lib/open-form.ts), as on
// the Bihar page: application → Apply Online; the other requests → Request a
// Call Back.
export const MP_CTA = {
  applyNow: { label: "Apply Now", form: "apply" },
  talkToCounsellor: { label: "Talk to a Counsellor", form: "callback" },
  checkEligibility: { label: "Check Your Eligibility", form: "callback" },
  startApplication: { label: "Start Your Application", form: "apply" },
  placementReport: { label: "Request the Placement Report", form: "callback" },
  hostelDetails: { label: "Get Hostel Details", form: "callback" },
} as const satisfies Record<string, CtaButton>;

const CAMPUS = "Plot No. HAF-1, Dwarka Sector 9, New Delhi 110077";

const TRAVEL_ROWS = [
  {
    from: "Bhopal",
    route: "Vande Bharat or Shatabdi to Delhi, then Metro; or flight to Delhi airport",
    time: "About 7 h 36 min by Vande Bharat to Hazrat Nizamuddin; about 8 h 40 min by Shatabdi to New Delhi; about 1 h 25 min by flight",
  },
  {
    from: "Indore",
    route: "Flight to Delhi, then Airport Express and Blue Line; or train to Delhi, then Metro",
    time: "About 1 h 25 min to 1 h 42 min by flight; about 12 h 43 min by train to Hazrat Nizamuddin",
  },
  {
    from: "Gwalior",
    route: "Vande Bharat or Gatimaan to Delhi, then Metro",
    time: "About 3 h 25 min to 3 h 31 min by train",
  },
  {
    from: "Jabalpur",
    route: "Direct flight to Delhi, then Metro; or overnight train",
    time: "About 1 h 25 min by direct flight; about 12 h 30 min by the fastest train (MP Sampark Kranti)",
  },
  {
    from: "Ujjain",
    route: "Train to Delhi, then Metro; or train to Indore (about 2 hours) and fly",
    time: "About 10 h 30 min by the fastest train; about 11 h 50 min on the more common service",
  },
  {
    from: "Sagar",
    route: "Overnight train to Delhi, then Metro",
    time: "About 8 h 45 min by the fastest train; about 12 h 15 min by the slower overnight Utkal Express",
  },
];

export const MP_CONTENT: StateLandingContent = {
  key: "mp",
  path: MP_PATH,
  seo: {
    /** DOCX "Title tag", as written. */
    title: "Best PGDM College in Delhi NCR for Madhya Pradesh Students",
    /** DOCX "Meta description", as written. */
    description:
      "Looking for the best PGDM college in Delhi NCR for Madhya Pradesh students? See fees, approvals, admission steps and Dwarka travel. Apply now.",
  },
  eyebrows: STATE_EYEBROWS,
  hero: {
    h1: "PGDM in Delhi NCR for Madhya Pradesh Students: Fostiima Dwarka (2027-29)",
    accent: "Madhya Pradesh",
    intro:
      "If you are comparing the best PGDM colleges in Delhi NCR for Madhya Pradesh students, Fostiima Dwarka is one to shortlist: an AICTE-approved, two-year PGDM with direct air and rail links from Bhopal, Indore and Gwalior. When it comes to the best PGDM colleges in Delhi NCR for MP students, this page includes approvals, PGDM admission 2027-29, college fees, placements, and living and travelling in Dwarka.",
    buttons: [MP_CTA.applyNow, MP_CTA.talkToCounsellor],
    address: CAMPUS,
  },
  routeMap: {
    cities: TRAVEL_ROWS.map((row) => row.from),
    // Ways of travel named in the DOCX travel table (trains, "flight", "Metro").
    modes: ["Train", "Flight", "Metro"],
    title: "Schematic map of routes from Madhya Pradesh cities to FOSTIIMA, Dwarka Sector 9",
    description:
      "From Bhopal, Indore, Gwalior, Jabalpur, Ujjain and Sagar to FOSTIIMA, Dwarka Sector 9, by the train, flight and metro routes in the travel table below.",
  },
  why: {
    heading: "Madhya Pradesh to Delhi NCR: Why Students Make the Move",
    intro:
      "There are strong cities in Madhya Pradesh for education but students want a more spacious corporate vicinity where they can intern and get their first jobs. Delhi NCR provides that; and the commute from home is much less than what most families anticipate.",
    points: [
      {
        label: "Fast links from home.",
        text: "The Vande Bharat or Gatimaan train takes around 3.5 hours to reach Gwalior from Delhi. There are direct flights between Bhopal and Indore.",
      },
      {
        label: "Hiring close to campus.",
        text: "Students get visits from Banks, Consulting Firms, FMCG companies, IT services and Startups of the Delhi region such as Gurugram and Noida.",
      },
      {
        label: "One city, many options.",
        text: "Relatively short travel for students to attend industry events, seminars and networking sessions.",
      },
      {
        label: "Parent-friendly.",
        text: "A planned residential area like Dwarka is easier for families to check out in a single visit.",
      },
    ],
  },
  compare: {
    heading: "How Do You Compare PGDM Colleges?",
    intro: "Look at four things in each of your college choices:",
    checks: [
      { label: "Approval:", text: "Check the AICTE approval on the AICTE Portal." },
      { label: "Full cost:", text: "Add all instalments and living expenses." },
      {
        label: "Placements:",
        text: "Ask for the report, including the batch year, average package and median package.",
      },
      { label: "Stay and travel:", text: "Look at hostel, PG, and how often you can get home." },
    ],
    outro: "The sections below answer these for Fostiima.",
    buttons: [MP_CTA.checkEligibility],
  },
  programme: {
    heading: "What Does the Fostiima PGDM Cover?",
    intro:
      "The PGDM is a full-time 2-year Management diploma. A PGDM institute can easily make course changes when the industry changes its needs as this is not dependent on the university syllabus.",
    // "Specialisations: Marketing, Finance, HR, Business Analytics and International Business, AI, Analytics & Operations";
    // the names link to the existing programme pages (as on the Bihar page).
    specialisations: {
      label: "Specialisations:",
      parts: [
        { text: "Marketing", href: "/programs/pgdm-marketing" },
        { text: ", " },
        { text: "Finance", href: "/programs/pgdm-finance" },
        { text: ", " },
        { text: "HR", href: "/programs/pgdm-human-resource-management" },
        { text: ", " },
        { text: "Business Analytics", href: "/programs/business-analytics" },
        { text: " and " },
        { text: "International Business", href: "/programs/international-business" },
        { text: ", " },
        { text: "AI, Analytics & Operations", href: "/programs/ai-analytics-operations" },
      ],
    },
    facts: [
      { label: "Duration:", text: "Two years" },
      { label: "Teaching:", text: "Case study, simulation, live projects and mentoring from professionals" },
      { label: "Internship:", text: "Two months Summer Internship" },
      { label: "Campus:", text: CAMPUS },
    ],
    curriculum: {
      before: "The ",
      link: "Fostiima PGDM programme page",
      after: " has the complete curriculum.",
      href: "/programs/pgdm",
    },
    image: {
      src: "/home/campus/campus02.webp",
      width: 743,
      height: 305,
      alt: "PGDM students in a classroom at FOSTIIMA Business School, Dwarka, New Delhi",
    },
  },
  approvals: {
    heading: "Is the PGDM Approved, and Which Exams Are Accepted?",
    intro: "Approval is important for loans, checks from employer and further study. Always, Always check for yourself.",
    items: [
      {
        label: "AICTE:",
        // "webpage for accreditation" links to the site's accreditation page.
        text: {
          before:
            "The PGDM is AICTE-approved. Fostiima maintains records of its approvals for both 2025-26 and 2026-27 on its ",
          link: "webpage for accreditation",
          after: ".",
          href: "/awards-accreditation",
        },
      },
      { label: "AIU:", text: "Fostiima states that AIU treats the two-year PGDM as equal to an MBA." },
      { label: "Entrance scores:", text: "CAT, XAT, CMAT or FEAT, Fostiima's own test." },
    ],
    closing: "If you don't have a score, inquire about the institute-level route.",
  },
  admission: {
    heading: "PGDM Admission 2027-29: Steps for Madhya Pradesh Applicants",
    intro:
      "Each state has an identical procedure. Fostiima does not have an MP quota. Confirm any state level provisions.",
    steps: [
      {
        label: "Check eligibility.",
        text: "Completed degree from a recognised University. There may be opportunities for final year students to apply.",
      },
      { label: "Apply online.", text: "Fill in CAT, XAT, CMAT or FEAT score." },
      { label: "Sit the written test.", text: "Your academic record is reviewed as well." },
      { label: "Attend the GD and personal interview.", text: "Check if outstation candidates can attend online." },
      { label: "Accept the offer.", text: "Pre-pay for your seat." },
    ],
    documentsHeading: "Documents to keep ready:",
    documents: [
      "Class 10 and 12 marksheets",
      "Graduation marksheets or provisional certificate",
      "Entrance exam scorecard",
      "Aadhaar or PAN",
      "Passport-size photographs",
    ],
    notes: ["Scholarship will require a certificate of domicile / category certificate of Madhya Pradesh"],
    buttons: [MP_CTA.startApplication],
  },
  fees: {
    heading: "Fees, Education Loans and Scholarships",
    // "The Fostiima fee structure has the official schedule." links to the Fee Structure page.
    intro: {
      before: "The total PGDM fee for 2027-29 is ₹11,95,000, paid in instalments. The ",
      link: "Fostiima fee structure",
      after: " has the official schedule.",
      href: "/fee-structure",
    },
    beforeTable: "schedule is provided in the following.",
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
      "This course covers a laptop, books and study material, a leadership camp and international exposure programme. They will require a passport.",
    cards: [
      {
        label: "Loans:",
        text: "Nationalised banks with branches in Madhya Pradesh offer finance for the PGDM courses approved by the AICTE. There are no collateral requirements for loans up to ₹4 lakh; loans amounting to more than that are processed according to each bank's rules. Determine if any MP state education scheme is applicable.",
      },
      {
        label: "Scholarships:",
        text: "Scholarships are provided to deserving students by Fostiima. You should confirm the criteria, amounts and any MP-specific options.",
      },
    ],
  },
  placements: {
    heading: "Placements: What the Verified Figures Show",
    intro: "The figures are based on the placement report of Fostiima.",
    figures: [
      { label: "Highest package:", value: "₹30 LPA" },
      { label: "Average package:", value: "₹11.20 LPA" },
      { label: "Median package:", value: "₹11.60 LPA" },
    ],
    highlight: "Average package:",
    recruiters: {
      text: "Top recruiters in the list include Deloitte, KPMG, Colgate Palmolive, Mondelēz, Wipro, Infosys, Axis Bank, ICICI Bank, Kotak Mahindra Bank, IndusInd Bank, Tata Chemicals and more.",
    },
    // "placement report" links to the Final Placements page, as on the Bihar page.
    report: {
      before: "Check the ",
      link: "placement report",
      after: " for batch information.",
      href: "/placement/final-placements",
    },
    buttons: [MP_CTA.placementReport],
  },
  travel: {
    heading: "How Do You Travel to Dwarka from Bhopal, Indore and Gwalior?",
    intro:
      "Times below are approximate and based on typical schedules. Always verify the live train and airline schedules before making a trip.",
    columns: ["From", "Route", "Approx. time"],
    rows: TRAVEL_ROWS,
    nearCampus: {
      label: "Near the campus:",
      text: "Dwarka Sector 9 metro station and Dwarka Sector 10 metro station are approximately 0.7 to 1 km away. The airport is about 15 km by road, and New Delhi railway station is about 22 km.",
    },
  },
  stay: {
    heading: "Where Will You Stay? Dwarka Hostel and PG Options",
    intro:
      "Unlike students from other schools, MP students are unable to travel home, so your housing plan is as important as your course. Planned sectors of Dwarka are easy to look.",
    options: [
      { label: "PGs and shared flats:", text: "Sharing Singles, Doubles and Triples in the surrounding areas." },
      {
        label: "Food:",
        text: "Mess, tiffin services and local eateries are readily available. If necessary, inquire about vegetarian alternatives.",
      },
      {
        label: "Safety checks:",
        text: "select a registered PG, inquire CCTV/ curfew, visit with parent if possible.",
      },
      {
        label: "Quick visits to Gwalior:",
        text: "Weekend trips home for the students from Gwalior. Students from Bhopal and Indore might want to consider flying.",
      },
    ],
    buttons: [MP_CTA.hostelDetails],
  },
  faq: {
    heading: "Madhya Pradesh FAQs: Best PGDM Colleges in Delhi NCR",
    items: [
      {
        id: "mp-best-pgdm-colleges",
        question: "Which are the best PGDM colleges in Delhi NCR for Madhya Pradesh students?",
        answer:
          "There's no one college that's right for everyone. Check out AICTE approval, overall fees, verified placement records, and accommodation. A shortlisted option is Fostiima at Dwarka, which has a PGDM and is also connected to metro. Check out the campus or request a virtual tour before making a decision.",
      },
      {
        id: "mp-apply-2027-29",
        question: "Is there any opportunity for Madhya Pradesh students to apply for PGDM admission 2027-29?",
        answer:
          "Yes. Students from any state can apply with a graduation degree and a valid CAT, XAT, CMAT or FEAT score. Inquire with admissions staff regarding the deadlines and if they can be attended virtually.",
      },
      {
        id: "mp-bhopal-indore-travel",
        question: "How long does it take to reach Dwarka from Bhopal or Indore?",
        answer:
          "The Vande Bharat train departs from Bhopal at the time of 07:40 hours and takes around 7.5 hours to reach in Lucknow Jn. Vande Bharat is available from Bhopal and takes around 7.5 hours and around 1 and 25 minutes to reach in Lucknow Jn. The Indore flights take about 1.5 hours and trains 12 hours or more. Include metro times in Dwarka. Check schedules prior to booking.",
      },
      {
        id: "mp-fee-and-loan",
        question: "What is the total PGDM fee and am I eligible for a loan?",
        answer:
          "The total fee is ₹11,95,000 for 2027-29, paid in instalments. Nationalised banks provide education loans and up to a limit of ₹4 lakh is granted without any security. Bigger loans are based on bank rules. Inquire on an any MP state scheme.",
      },
      {
        id: "mp-pgdm-mba-equivalence",
        question: "Is PGDM equivalent to MBA in Fostiima?",
        answer:
          "AIU has given its two-year PGDM status of equivalence to an MBA, Fostiima says. Organisations have their own rules governing who can apply for a job or a PhD – check with the organisation first if you want one.",
      },
      {
        id: "mp-dwarka-safety",
        question: "Is Dwarka a safe place for students away from home?",
        answer:
          "Dwarka is a planned residential colony having access to metro, markets and numerous PGs. Safety of the property depends on the property, so please investigate CCTV, curfew and food facilities before paying a deposit.",
      },
    ],
  },
  enquiry: {
    heading: "Enquiry Form",
    text: "Are you planning to apply from MP? Provide your information and our staff will contact you with dates, fees and scholarship details.",
  },
};
