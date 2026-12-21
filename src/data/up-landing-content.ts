import { STATE_EYEBROWS } from "@/components/state-landing/eyebrows";
import type { CtaButton, StateLandingContent } from "@/components/state-landing/types";

// Content for /pgdm-colleges-in-delhi-ncr-for-uttar-pradesh-students.
//
// Source of truth: "Best PGDM Colleges in Delhi NCR for UP Students _ Fostiima.docx"
// (project root). Every string below is copied from that document as written,
// including its spelling, punctuation, numbers and claims. Do not reword it
// here; change the document and copy the text again. No text from the
// Haryana, Bihar or Madhya Pradesh pages is used.
//
// Not shown on the page because they are notes to the author or have no value
// (as on the Haryana and Bihar pages):
//   - "(Please confirm this list of specialisations)"
//   - "Summer internship: [CONFIRM duration and timing]" (no value given)
//   - "Other accreditations/rankings: [CONFIRM]" (no value given)
//   - the markers "[CONFIRM final list]", "[CONFIRM]" and "[CONFIRM percentage]"
//     (with "with at least" before it) in the approvals and admission text
//   - "Key dates: 2027-29 application deadline: [CONFIRM]. 2027 intake opening date: [CONFIRM]."
//   - the fee table's "Hostel (optional, if available) | Confirm" row (no amount given)
//   - "Bank/NBFC tie-ups: " at the end of the loans paragraph (no value given)
//   - the first Scholarships sentence, "Provide details of merit-based
//     scholarships, …": an instruction to the writer, not page text
//   - "Top roles: [CONFIRM, e.g. sales, analytics, HR, finance]"
//   - "Campus hostel: Confirm availabilities, seats, types of rooms, fees and rules"
//   - "Typical rent: [CONFIRM or remove]"
//   - every "Approx. time" cell of the travel table ("----" / "---", no value)
//   - "Campus hostels will be available." at the end of the fifth FAQ answer:
//     the hostel bullet above says availability still has to be confirmed
// Each item is listed in Performance-Audit/up-landing-page-design-implementation-2026-12-21.md.

export const UP_PATH = "/pgdm-colleges-in-delhi-ncr-for-uttar-pradesh-students";

// DOCX CTAs, mapped to the site's existing forms (src/lib/open-form.ts), as on
// the Bihar page: application → Apply Online; the other requests → Request a
// Call Back.
export const UP_CTA = {
  applyNow: { label: "Apply Now", form: "apply" },
  talkToCounsellor: { label: "Talk to a Counsellor", form: "callback" },
  checkEligibility: { label: "Check Your Eligibility", form: "callback" },
  startApplication: { label: "Start Your Application", form: "apply" },
  placementReport: { label: "Request the Placement Report", form: "callback" },
  hostelDetails: { label: "Get Hostel Details", form: "callback" },
} as const satisfies Record<string, CtaButton>;

const CAMPUS = "Plot No. HAF-1, Dwarka Sector 9, New Delhi 110077";

const TRAVEL_ROWS = [
  { from: "Lucknow", route: "Train to New Delhi, then Metro to Dwarka; or flight to Delhi airport" },
  { from: "Kanpur", route: "Train to New Delhi, then Metro" },
  { from: "Agra", route: "Train or road to Delhi, then Metro" },
  { from: "Varanasi / Prayagraj", route: "Train or flight to Delhi" },
  { from: "Noida / Ghaziabad", route: "Direct Blue Line Metro to Dwarka" },
  { from: "Meerut", route: "Rail to Delhi, then Metro" },
];

export const UP_CONTENT: StateLandingContent = {
  key: "up",
  path: UP_PATH,
  seo: {
    /** DOCX "Title tag", as written (it already ends in the site name). */
    title: "Best PGDM College in Delhi NCR for UP Students | Fostiima",
    /** DOCX "Meta description", as written. */
    description:
      "Looking for the best PGDM college in Delhi NCR for Uttar Pradesh students? See fees, approvals, admission steps and Dwarka travel. Apply now.",
  },
  eyebrows: STATE_EYEBROWS,
  hero: {
    h1: "PGDM in Delhi NCR for UP Students: Fostiima Dwarka (2027-29)",
    accent: "UP",
    intro:
      "For those Uttar Pradesh aspirants seeking a management program of two years, who are looking for exposure to live industry and have a requirement to be in Delhi as it is an metro city, Fostiima Business School in Dwarka Sector 9, New Delhi is one of the best PGDM Colleges in Delhi NCR. This page covers why UP students choose Delhi NCR, how to compare colleges, the programme highlights, approvals, PGDM admission 2027-29, fees, placements, travel from Lucknow and other cities, and hostel and PG options in Dwarka.",
    buttons: [UP_CTA.applyNow, UP_CTA.talkToCounsellor],
    address: CAMPUS,
  },
  routeMap: {
    cities: TRAVEL_ROWS.map((row) => row.from),
    // Ways of travel named in the DOCX travel table ("Train", "flight", "Metro").
    modes: ["Train", "Flight", "Metro"],
    title: "Schematic map of routes from Uttar Pradesh cities to FOSTIIMA, Dwarka Sector 9",
    description:
      "From Lucknow, Kanpur, Agra, Varanasi / Prayagraj, Noida / Ghaziabad and Meerut to FOSTIIMA, Dwarka Sector 9, by the train, flight, road and metro routes in the travel table below.",
  },
  why: {
    heading: "Why Do Students from Uttar Pradesh Choose Delhi NCR for PGDM?",
    intro:
      "The most convenient large management center for students from Lucknow, Kanpur, Agra, Varanasi, Prayagraj, Meerut, Bareilly and Gorakhpur is Delhi NCR. A one-over-night trip, or a train ride of only a few minutes, or an hour flight, will leave you in a campus with neighbouring corporate offices.",
    points: [
      {
        label: "Industry on your doorstep:",
        text: "Banks, Consulting firms, FMCG, IT industry, startups visit the campus and offer internships in Gurugram, Noida and central Delhi.",
      },
      {
        label: "Guest Lectures and Live projects:",
        text: "Managers have an easier time visiting classrooms and students attending company events.",
      },
      {
        label: "Family friendly distance:",
        text: "Home is a train ride away so festivals and family visits remain practical.",
      },
      {
        label: "Delhi Metro connectivity:",
        text: "Dwarka is connected to Noida, Ghaziabad, Gurugram and airport through the Delhi Metro.",
      },
    ],
    outro:
      "In addition, many UP students choose to establish their first professional network in the nation's capital, where employers from a variety of industries actively seek qualified candidates to join their workforce.",
  },
  compare: {
    heading: "How to Choose a PGDM College in Delhi NCR",
    intro: "Before you shortlist any college, compare these four things:",
    checks: [
      { label: "Approval:", text: "Check AICTE approval on the official AICTE portal." },
      { label: "Fees:", text: "Look at the total two-year cost, not just the first installment." },
      {
        label: "Placements:",
        text: "Ask for the placement report with the batch year, and check average and median packages.",
      },
      { label: "Distance and stay:", text: "Check travel time from home and hostel or PG options." },
    ],
    buttons: [UP_CTA.checkEligibility],
  },
  programme: {
    heading: "PGDM Programme Highlights at Fostiima",
    intro:
      "PGDM is a two year full-time industry focused postgraduate diploma in management. Institutes offering PGDM can change their course curriculum more than University affiliated MBA institutes.",
    // "Specialisations: Marketing, Finance, HR, Business Analytics, International Business";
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
        { text: ", " },
        { text: "International Business", href: "/programs/international-business" },
      ],
    },
    facts: [
      { label: "Duration:", text: "2 years," },
      {
        label: "Learning approach:",
        text: "Case studies, live projects, simulations, workshops and industry mentoring",
      },
      { label: "Campus:", text: CAMPUS },
    ],
    curriculum: {
      before: "Check out the complete ",
      link: "Fostiima PGDM course",
      after: " to read more about the course curriculum and specializations.",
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
    heading: "Approvals and Accepted Exams: What UP Students Should Check",
    intro:
      "Check for any approvals of the PGDM college from the official portals before applying to any college. It is important for education loans, employer verification, and further studies.",
    items: [
      {
        label: "Approval by AICTE:",
        // "AICTE approval records" links to the site's accreditation page, where they are published.
        text: {
          before: "The PGDM is AICTE-approved. Fostiima publishes its ",
          link: "AICTE approval records",
          after: " for 2025-2026. You can also verify on the AICTE portal.",
          href: "/awards-accreditation",
        },
      },
      {
        label: "AIU equivalence to MBA:",
        text: "Fostiima states that AIU recognises the two-year PGDM as equivalent to an MBA.",
      },
      { label: "Accepted entrance exams:", text: "CAT, XAT, CMAT, MAT, ATMA, GMAT." },
    ],
    closing:
      "If you are not taking any of these, inquire from our team if there is a path to an institute level test and personal interview.",
  },
  admission: {
    heading: "Admission Process 2027-29 Intake for Uttar Pradesh Students",
    intro: "All students from Uttar Pradesh go through the same merit based system as other applicants.",
    steps: [
      {
        label: "Check eligibility:",
        text: "Graduation in any discipline from recognised university. In most cases, the final year students can apply.",
      },
      { label: "Register Online:", text: "Fill the Exam Score on the application form." },
      {
        label: "Shortlisting:",
        text: "Profile review as per entrance score, academics and work experience (if any).",
      },
      { label: "Group discussion and personal interview:", text: "Online or on campus." },
      { label: "Offer and Seat Confirmation:", text: "pay the admission fee to confirm seats." },
    ],
    documentsHeading: "Documents to have on hand:",
    documents: [
      "Class 10 and 12 marksheets",
      "Graduation marksheets or provisional certificate",
      "Entrance exam scorecard",
      "Photo ID (Aadhaar/PAN)",
      "Passport-size photographs",
      "UP domicile certificate, only if a state-linked scholarship applies",
    ],
    buttons: [UP_CTA.startApplication],
  },
  fees: {
    heading: "PGDM Fees, Education Loans and Scholarships",
    // "See the detailed Fostiima fee structure." links to the Fee Structure page.
    intro: {
      before:
        "In Uttar Pradesh, fees are important to families, which is why we give a full picture upfront. See the detailed ",
      link: "Fostiima fee structure",
      after: ".",
      href: "/fee-structure",
    },
    table: {
      columns: ["Component", "Amount / due date"],
      rows: [
        ["Total programme fee (2 years)", "₹11,95,000"],
        ["Instalment 1: on receiving the offer letter", "₹75,000"],
        ["Instalment 2: within 30 days of registration", "₹2,50,000"],
        ["Instalment 3: by 14.08.2027", "₹3,00,000"],
        ["Instalment 4: by 15.01.2028", "₹2,25,000"],
        ["Instalment 5: by 01.04.2028", "₹1,25,000"],
        ["Instalment 6: by 14.06.2028", "₹1,20,000"],
        ["Instalment 7: by 01.08.2028", "₹1,00,000"],
        ["Application kit", "₹1,200"],
      ],
    },
    cards: [
      {
        label: "Education loans:",
        text: "Nationalised banks offer education loans for AICTE-approved PGDM programmes. Loans up to ₹4 lakh are processed without collateral, and larger loans follow each bank's norms. Our admissions team can help with the paperwork.",
      },
      { label: "Scholarships:", text: "Please review the official terms before you apply." },
    ],
  },
  placements: {
    heading: "Placements: What the Verified Figures Show",
    intro:
      "Use actual information to place judges rather than promises. The figures below are from a Fostiima placement report.",
    figures: [
      { label: "Highest package:", value: "₹30 LPA" },
      { label: "Average package:", value: "₹11.20 LPA" },
      { label: "Median package:", value: "₹11.60 LPA" },
      { label: "Students placed / placement rate:", value: "100%" },
    ],
    highlight: "Average package:",
    recruiters: {
      label: "Recruiters:",
      text: "Deloitte, KPMG, Colgate-Palmolive, Mondelēz, Wipro, Infosys, Axis Bank, ICICI Bank, Kotak Mahindra Bank, IndusInd Bank, Tata Chemicals and others",
    },
    // "placement report" links to the Final Placements page, as on the Bihar page.
    report: {
      before: "View the ",
      link: "placement report",
      after: " for a breakdown of placements by batch.",
      href: "/placement/final-placements",
    },
    buttons: [UP_CTA.placementReport],
  },
  travel: {
    heading: "How to Reach Dwarka from Lucknow and Nearby UP Cities",
    intro:
      "Dwarka is located in south west Delhi near the airport, with connectivity via the Blue Line metro. Confirm all times with current schedules.",
    columns: ["From", "Common route", "Approx. time"],
    rows: TRAVEL_ROWS,
    nearCampus: {
      text: "The nearest metro station to campus is Dwarka Sector 9 and Dwarka Sector 10 on the Blue Line, roughly 0.7 to 1 km away. Distance from Delhi airport:  about 15 km by road. Distance from New Delhi railway station: About 22 km by road.",
    },
  },
  stay: {
    heading: "Hostel and PG Options Around Dwarka",
    intro:
      "Dwarka is a planned sub-city and there are several residential sectors in the town, therefore safe and affordable housing is easier to find in Dwarka than in many other parts of Delhi.",
    options: [
      {
        label: "Shared flats and PGs:",
        text: "Extensively available in the neighboring sectors, single sharing, double sharing, and triple sharing.",
      },
      {
        label: "Food & daily needs:",
        text: "Local market, mess/tiffin, cafes and metro side shops are easily available.",
      },
      {
        label: "Safety:",
        text: "Look for registered PGs, ask questions about CCTV and curfew, and visit before paying a deposit.",
      },
    ],
    outro: "We can provide a list of confirmed accommodation opportunities for students from outstation.",
    buttons: [UP_CTA.hostelDetails],
  },
  faq: {
    heading: "Uttar Pradesh Students: Frequently Asked Questions",
    items: [
      {
        id: "up-best-pgdm-colleges",
        question: "Which are the best PGDM colleges in Delhi NCR for Uttar Pradesh students?",
        answer:
          "Depending on budget, specialisation and career goals, the right college could be the one you're looking for. AICTE Approval, fee, placement information and distance from home. One place to shortlist in Dwarka is Fostiima, which offers a metro station and a PGDM program focused on industry. Please come by the campus before deciding.",
      },
      {
        id: "up-apply-2027-29",
        question: "Can Uttar Pradesh students apply to Fostiima for 2027-29?",
        answer:
          "Yes. Any student from any state, including Uttar Pradesh, is eligible to apply provided he/she has the required entrance score. The admission for the year 2027-29 will be done as per the published schedule. Please check with admissions staff for current deadlines.",
      },
      {
        id: "up-pgdm-validity",
        question: "Is a PGDM from Delhi NCR valid for government jobs and higher studies?",
        answer:
          "Fostiima states that AIU recognises its two-year PGDM as equivalent to an MBA. There are lots of employers that can accept AICTE approved PGDM, however their rules vary from each organisation. Please review the eligibility required for the exam or job you are applying for before applying.",
      },
      {
        id: "up-cost-and-loan",
        question: "How much does PGDM cost, and can I get an education loan?",
        answer:
          "The total fee is ₹11,95,000 for 2027-29, payable in installments. Major banks will provide education loans for approved programmes and our staff can help you with the paperwork. Discuss eligibility for entrance scores for scholarships.",
      },
      {
        id: "up-dwarka-safe-affordable",
        question: "Is Dwarka safe and affordable for outstation students?",
        answer:
          "Dwarka is a well-planned residential area having a number of PGs and metro access and markets. Safety and cost will differ depending on sector and property and check out CCTV and curfew rules, food, rent etc before booking.",
      },
      {
        id: "up-lucknow-travel",
        question: "How far is Dwarka from Lucknow and how do I travel?",
        answer:
          "Students have to take a train from Lucknow, then a Delhi metro to Dwarka, or fly to Delhi airport. The time it takes to get to the destination by train or airplane varies by route. Look at the live schedule for the railway and airline websites.",
      },
    ],
  },
  enquiry: {
    heading: "Enquiry Form",
    text: "Ready to apply from Uttar Pradesh? Submit your information and our admissions staff will contact you about fees, dates and scholarship.",
  },
};
