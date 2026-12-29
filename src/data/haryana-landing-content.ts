import { STATE_EYEBROWS } from "@/components/state-landing/eyebrows";
import type { StateLandingContent } from "@/components/state-landing/types";
import type { SiteFormKey } from "@/lib/open-form";

// Content for /pgdm-colleges-in-delhi-ncr-for-haryana-students (local-only:
// src/config/local-only-routes.ts).
//
// Source of truth: the Haryana page content supplied on 29 Dec 2026, which
// replaces the earlier "Best PGDM College in Delhi NCR for Haryana
// Students.docx". Every string below is copied from that document as written,
// in its order, including its spelling, punctuation, numbers and claims. Do not
// reword it here; change the document and copy the text again. No text from
// the Bihar, Uttar Pradesh or Madhya Pradesh pages is used.
//
// Differences from the document (local only; each is listed in the task report
// for the content team to confirm before the page is published):
//   - Select Group scholarship line: the document's garbled "The fee is Rs.
//     The lists agreed to place placement opportunities in the 10-25 LPA
//     range: 12,75,000." is shown as "The fee is Rs. 12,75,000. The lists
//     agreed to place placement opportunities in the 10-25 LPA range." (same
//     words and figures, reordered). Its "CAT percentile above 75, XAT
//     percentile above 60" is shown as "CAT/XAT percentile above 75", the
//     Select Group cutoff in the site's fee data (src/data/fee-structure.ts:
//     "CAT / XAT Exams: 75 Percentile or more").
//   - Hostel section: the bullet "Campus hostel: [Confirm availability, how
//     many seats are available, types of rooms, fees and rules]" is an
//     editorial placeholder with no page text, so it is not shown.
//   - Placements intro: "Verify batch year; if median is higher than average,
//     then it is rare." is a note to the author (as in the earlier document),
//     so it is not shown.
//   - Travel table, Gurugram: the document repeats the row's metro time inside
//     the Route column; it is shown once, in the time column.
//   - "Entrance test- CAT, XAT or CMAT." is shown with the label "Entrance
//     test:" like the other labelled lines; the text is unchanged.
//   - The title tag keeps the existing page's "| FOSTIIMA" suffix.
//
// The document's bracketed buttons are the page's buttons (CTA). The enquiry
// section gives no buttons; the site's enquiry form is shown there.

export const HARYANA_PATH = "/pgdm-colleges-in-delhi-ncr-for-haryana-students";

/** A button that opens one of the site's existing forms (src/lib/open-form.ts). Shared by the state pages. */
export type CtaButton = { label: string; form: SiteFormKey };
/** A bold label followed by text. Shared by the state pages. */
export type LabelledItem = { label: string; text: string };

// Document CTAs, mapped to the site's existing forms (src/lib/open-form.ts), as
// on the other state pages: application → Apply Online; counsellor,
// eligibility, report and hostel requests → Request a Call Back.
export const CTA = {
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
    from: "Rohtak / Bahadurgarh",
    route: "Green Line to Kirti Nagar, then Blue Line towards Dwarka; or drive via NH-9",
    time: "About 2 h 20 min by train and metro; about 1 hour by car (around 60 km)",
  },
  {
    from: "Gurugram",
    // The document repeats "About 1 h 30 min to 1 h 50 min by metro" here; shown once, in the time column.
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
];

export const HARYANA_CONTENT: StateLandingContent = {
  key: "haryana",
  path: HARYANA_PATH,
  seo: {
    /** Document "Title tag" plus the existing page's site-name suffix. */
    title: "Best PGDM College in Delhi NCR for Haryana Students | FOSTIIMA",
    /** Document "Meta description", as written. */
    description:
      "Looking for the best PGDM college in Delhi NCR for Haryana students? Check fees, approvals, admission procedure and travel plan to Dwarka. Apply now.",
  },
  eyebrows: STATE_EYEBROWS,
  hero: {
    h1: "Best PGDM College in Delhi NCR for Haryana Students: Is Fostiima Dwarka Right for You?",
    accent: "Haryana",
    intro:
      "Haryana students can reach an established PGDM campus without leaving the NCR. Fostiima Business School, established by the alumni of IIM Ahmedabad back in 2007, offers a PGDM program of two years duration approved by AICTE and is only a metro ride from Gurugram and Faridabad. If you are looking at the top PGDM colleges in Delhi NCR for Haryana students, then this page covers approvals, admission 2027-29, fees, scholarships, placements, travel to and from Rohtak from nearby cities and where to stay.",
    buttons: [CTA.applyNow, CTA.talkToCounsellor],
    address: CAMPUS,
  },
  routeMap: {
    cities: TRAVEL_ROWS.map((row) => row.from),
    // Ways of travel named in the document's travel table (metro, train, bus and road).
    modes: ["Metro", "Train", "Road"],
    title: "Schematic map of routes from Haryana cities to FOSTIIMA, Dwarka Sector 9",
    description:
      "From Rohtak / Bahadurgarh, Gurugram, Faridabad, Sonipat, Panipat, Karnal, Ambala and Hisar to FOSTIIMA, Dwarka Sector 9, by the metro, train, bus and road routes in the travel table below.",
  },
  why: {
    heading: "Why Do Haryana Students Choose Delhi NCR for PGDM?",
    intro:
      "The term \"going to Delhi for a PGDM\" for Haryana families is more like an hour and two hours' travel, not a move to another state. The region includes Gurugram, Faridabad and Sonipat and Rohtak, Panipat and Karnal are within a day's reach.",
    points: [
      {
        label: "Home stays close.",
        text: "You do not have to make a long trip to visit the campus, and parents can return for one on a weekend.",
      },
      {
        label: "Corporate belt nearby.",
        text: "Internships and industry visits to Delhi's business districts and Gurugram's offices are possible.",
      },
      {
        label: "Real choice on where to live.",
        text: "Gurugram / Bahadurgarh students can compare hostel / PG commuting.",
      },
      {
        label: "Rail and Road Options.",
        text: "The cities of Haryana are linked to south-west Delhi by metro lines, highways and Dwarka Expressway.",
      },
    ],
  },
  compare: {
    heading: "What Should You Check Before Shortlisting?",
    intro: "For each of the four points, compare them to all of the colleges:",
    checks: [
      { label: "Approval:", text: "Check AICTE status on AICTE portal." },
      { label: "Total cost:", text: "All payments plus travel and living expenses." },
      { label: "Placement report:", text: "Request the batch year, average & median packages." },
      { label: "Daily life:", text: "Plan your commute or Hostel plan." },
    ],
    outro: "The sections below answer each one for Fostiima.",
    buttons: [CTA.checkEligibility],
  },
  programme: {
    heading: "What Does Fostiima's PGDM Offer?",
    intro:
      "Fostiima's name stands for \"Friends Of Seventy-Three Batch of IIMA\". Over 35 IIM and IIT alumni serve on the Board of Management, are involved in curriculum design, content development and teaching. The curriculum is benchmarked to the IIMs and updated at regular intervals.",
    // "Specialisations: Marketing, Finance, Human Resources, AI, Analytics &
    // Operation Management, International Business". The names link to the
    // existing programme pages (as on the other state pages); the text is unchanged.
    specialisations: {
      label: "Specialisations:",
      parts: [
        { text: "Marketing", href: "/programs/pgdm-marketing" },
        { text: ", " },
        { text: "Finance", href: "/programs/pgdm-finance" },
        { text: ", " },
        { text: "Human Resources", href: "/programs/pgdm-human-resource-management" },
        { text: ", " },
        { text: "AI, Analytics & Operation Management", href: "/programs/ai-analytics-operations" },
        { text: ", " },
        { text: "International Business", href: "/programs/international-business" },
      ],
    },
    facts: [
      {
        label: "Dual specialisation:",
        text: "Students may follow two specialisations with the same level of importance",
      },
      {
        label: "Additional courses:",
        text: "Predictive Analytics, Advanced Excel, Digital Marketing, Big Data Analytics, AI and Prompt Engineering, Block Chain, Power BI/Tableau, Machine Learning and others. Students with a score higher than 75% get their own certificates.",
      },
      {
        label: "Beyond lectures:",
        text: "Industry visits, Vishwa AI Conclave Summit 2026, team building visits, and International exposure trip (last year, the batch went to Dubai)",
      },
      { label: "Duration:", text: "Two years (full-time)" },
      { label: "Campus:", text: CAMPUS },
    ],
    curriculum: {
      before: "For detailed information on the programme, please refer to the ",
      link: "Fostiima PGDM programme page",
      after: ".",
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
    heading: "Is the PGDM Approved? Which Entrance Scores Count?",
    intro:
      "Approval includes loans, employer checks and your options after completion of the course. It is always best to double check.",
    items: [
      {
        label: "AICTE:",
        // "accreditation page" links to the site's accreditation page.
        text: {
          before: "PGDM is an AICTE approved course. Fostiima lists its records on its ",
          link: "accreditation page",
          after: ".",
          href: "/awards-accreditation",
        },
      },
      {
        label: "AIU:",
        text: "The PGDM is accredited by the AIU and is equivalent to the MBA of Indian Universities.",
      },
      {
        // Document: "Entrance test- CAT, XAT or CMAT. …"
        label: "Entrance test:",
        text: "CAT, XAT or CMAT. The expected cutoffs for CAT/XAT is 70 percentile and 85 percentile for CMAT.",
      },
    ],
  },
  admission: {
    heading: "PGDM Admission 2027-29: Steps for Haryana Students",
    intro: "The candidates of Haryana must go through the same procedure as other candidates.",
    steps: [
      {
        label: "Check eligibility.",
        text: "Bachelor's degree in any field from a UGC recognised university with 50% Marks in original degree or equivalent CGPA. Applicants who are the final year students or awaiting results are also eligible to apply.",
      },
      {
        label: "Apply online.",
        text: "Complete the form on fostiima.org, attach documents and a photo in passport size. Card, net banking, UPI, PhonePe or Paytm are the available methods for payment of the application fee of ₹1200.",
      },
      {
        label: "Selection.",
        text: "Shortlisted candidates are evaluated based on performance in the School and during the graduation, CAT/XAT/CMAT score, writing skills, Group Discussion and Personal/Online Interview.",
      },
      {
        label: "Offer letter.",
        text: "The successful applicants are awarded an Admission Offer Letter.",
      },
      {
        label: "Registration.",
        text: "Fill in the Registration fee of ₹75000 within the stipulated time mentioned in the offer letter. Seats will be allocated first come first served.",
      },
    ],
    afterSteps: [
      "Special consideration will be given to candidates who have at least two years of relevant work experience and additional extra-curricular activities.",
    ],
    documentsHeading: "Keep These Document Ready:",
    documents: [
      "Class 10 and 12 marksheets",
      "Graduation mark sheets or provisional certificate",
      "Admission No. of CAT/XAT/ CMAT scorecard",
      "Passport-size photograph",
      "Domicile of Haryana or category certificate (if required in case of scholarship).",
    ],
    // The document's last bullet in this list, shown under it (as on the other state pages).
    notes: [
      "Dates: Applications for the PGDM 2027-29 batch are open, and seats are offered first-come, first-served, so apply early. For the current last date, email admissions@fostiima.org or call +91-76783 91245.",
    ],
    buttons: [CTA.startApplication],
  },
  fees: {
    heading: "PGDM Fees, Loans and Scholarships",
    // "Fostiima fee structure" links to the Fee Structure page.
    intro: {
      before: "The total fee for two years is ₹11,95,000. The ",
      link: "Fostiima fee structure",
      after: " contains the most up-to-date information.",
      href: "/fee-structure",
    },
    table: {
      columns: ["Amount", "Due date"],
      amountColumn: 0,
      rows: [
        ["Rs. 75,000/-", "Payable immediately upon receipt of offer letter"],
        ["Rs. 2,50,000/-", "Payable within 30 days of registration"],
        ["Rs. 3,00,000/-", "Payable on or before 14.08.2027"],
        ["Rs. 2,25,000/-", "Payable on or before 15.01.2028"],
        ["Rs. 1,25,000/-", "Payable on or before 01.04.2028"],
        ["Rs. 1,20,000/-", "Payable on or before 14.06.2028"],
        ["Rs. 1,00,000/-", "Payable on or before 01.08.2028"],
      ],
      // "Total amount: Rs. 11,95,000/-", the line after the table rows.
      total: { label: "Total amount:", amount: "Rs. 11,95,000/-" },
    },
    cards: [
      {
        label: "Scholarships:",
        points: [
          "Academic scholarship: Rs. 25,000 for 60% or higher throughout in Class 10, Class 12 and at graduation",
          "Single Mother Concession: Rs. 50,000",
          // Reordered and cutoff aligned with the site's fee data; see the header.
          "Select Group (PGDM 2027-29): CAT/XAT percentile above 75 and above 60% throughout. The fee is Rs. 12,75,000. The lists agreed to place placement opportunities in the 10-25 LPA range.",
        ],
      },
      {
        label: "Loans:",
        text: "Nationalised banks provide education loans at their branches also in Haryana for AICTE approved PGDM programmes. The bank processes loans up to ₹4 lakh without any collateral and larger loans are processed according to the bank norms.",
      },
    ],
  },
  placements: {
    heading: "Placements: What the Reports",
    // The document's author note "Verify batch year; if median is higher than
    // average, then it is rare." is not shown; see the header.
    intro: "The numbers below are from Fostiima's report on his own placement.",
    figures: [
      { label: "Highest package:", value: "₹30 LPA" },
      { label: "Average package:", value: "₹11.20 LPA" },
      { label: "Median package:", value: "₹11.60 LPA" },
    ],
    highlight: "Average package:",
    recruiters: {
      label: "Top recruiters that employed students:",
      text: "Deloitte, KPMG, BlackRock, Axis Bank, ICICI Bank, Kotak Mahindra Bank, IDFC First Bank, Aditya Birla Group, Nestlé, Mondelēz, Wipro, TCS, Asian Paints, ITC Hotels, Hero, Decathlon, Zomato and more.",
    },
    // After the recruiters in the document.
    afterRecruiters: [{ label: "Placement rate:", text: "100%" }],
    // "placement report" links to the Final Placements page, as on the other state pages.
    report: {
      before: "Read the ",
      link: "placement report",
      after: " for batch information.",
      href: "/placement/final-placements",
    },
    buttons: [CTA.placementReport],
  },
  travel: {
    heading: "How to Reach Dwarka from Rohtak and Nearby Haryana Cities",
    intro:
      "Dwarka is located in south west of Delhi and is connected by BLUE Line. From New Delhi Railway Station, it takes around 20-25 minutes on the metro to reach Dwarka. The following are approximate times. Before traveling, consult the live schedules.",
    columns: ["Starting point", "Route", "Approx. time"],
    rows: TRAVEL_ROWS,
    nearCampus: {
      text: "The airport metro is approximately 20 minutes by road towards New Delhi railway Station.",
    },
  },
  stay: {
    heading: "Dwarka Hostel and PG: Stay or Commute?",
    intro:
      "A choice which students in distant states do not have: commuting from home or living close to campus. Consider before you decide.",
    // The document's "Campus hostel: [Confirm availability, …]" placeholder is not shown; see the header.
    options: [
      {
        label: "Commute:",
        text: "Best by car from Gurugram, Bahadurgarh and Sonipat. If you're not sure, ask for class hours first",
      },
      {
        label: "Shared flats:",
        text: "Single, double and triple sharing in the sectors adjacent to the PGs.",
      },
      {
        label: "Food and safety:",
        text: "Mess, tiffin services and eateries are easily available. Select a registered PG, and review CCTV and curfew regulations.",
      },
    ],
    outro: "The weekend home option from most Haryana cities is easy, making Dwarka less of a lonely place to live.",
    buttons: [CTA.hostelDetails],
  },
  faq: {
    heading: "Haryana FAQs: Best PGDM Colleges in Delhi NCR",
    items: [
      {
        id: "haryana-best-pgdm-colleges",
        question: "Which PGDM colleges in Delhi NCR are best for students from Haryana?",
        answer:
          "There is no one college that is best for everyone. You should compare various factors of each college, including if they are approved by AICTE, the total cost to attend, and placement statistics, as well as how long and difficult your commute would be. One college to consider is Fostiima in Dwarka. They have a metro accessible campus and their curriculum was developed by alumni of IIM and IIT. Before making a decision you should visit the campus and speak with some of the students there.",
      },
      {
        id: "haryana-eligibility",
        question: "What are the requirements to be eligible to apply to PGDM programs in 2027-2029?",
        answer:
          "You must have a bachelor's degree from a university recognized by the UGC with a minimum of 50% overall marks, or equivalent CGPA. Students in their final year of study may also apply. Fostiima considers scores from CAT, XAT, and CMAT. It is anticipated the minimum acceptable scores will be 70 percentile on CAT and XAT, and 85 percentile on CMAT.",
      },
      {
        id: "haryana-daily-commute",
        question: "Can I commute to and from Gurugram or Rohtak each day?",
        answer:
          "Some students do, in particular from Gurugram and Bahadurgarh. By car it takes about an hour or less in light traffic. Longer by metro. You may want to compare the cost of commuting to living in a hostel or PG.",
      },
      {
        id: "haryana-fee-and-scholarships",
        question: "What is the cost of the PGDM program, and are there any scholarships?",
        answer:
          "The total cost is Rs. 11,95,000 for two years. Fostiima offers a Rs. 25,000 scholarship to students with 60% and above throughout, and a Rs. 50,000 Single Mother Concession. Higher scorers on the CAT and XAT may be eligible to join the Select Group and receive up to Rs. 4.50 lakh in scholarship.",
      },
      {
        id: "haryana-pgdm-mba",
        question: "Is a PGDM the same as an MBA?",
        answer:
          "According to information in the brochure, AIU has recognized Fostiima's PGDM as equivalent to an MBA granted by an Indian university. If you intend to pursue a PhD or apply for a job with the government, you should first check that organization's requirements.",
      },
      {
        id: "haryana-new-delhi-station",
        question: "How long does it take to get to Dwarka from New Delhi Railway Station?",
        answer:
          "By metro it's approximately 20 to 25 minutes. Students arriving by train at New Delhi may take the metro from there to Dwarka. Before your first trip you should use the DMRC's website to determine where you need to change trains.",
      },
    ],
  },
  enquiry: {
    heading: "Enquiry Form",
    text: "If you're from Haryana and thinking of applying, please provide your contact information and one of our staff will get back to you with information on dates, fees and scholarships.",
  },
};
