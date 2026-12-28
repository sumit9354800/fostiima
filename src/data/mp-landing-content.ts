import { STATE_EYEBROWS } from "@/components/state-landing/eyebrows";
import type { CtaButton, StateLandingContent } from "@/components/state-landing/types";

// Content for /pgdm-colleges-in-delhi-ncr-for-madhya-pradesh-students.
//
// Source of truth: the Madhya Pradesh page content supplied on 28 Dec 2026
// ("Pasted markdown(8).md"), which replaces the earlier
// "Best PGDM College in Delhi NCR for Madhya Pradesh Students.docx". Every
// string below is copied from that document as written, in its order,
// including its spelling, punctuation, numbers and claims. Do not reword it
// here; change the document and copy the text again. No text from the
// Haryana, Bihar or Uttar Pradesh pages is used.
//
// The document's bracketed buttons ([Apply Now], [Talk to a Counsellor],
// [Check Your Eligibility], [Start Your Application], [Hostel Information])
// and its "Request the Placement Report." line are the page's buttons
// (MP_CTA). Items the client may want to check are kept as written and listed
// in the release report, not corrected here.

export const MP_PATH = "/pgdm-colleges-in-delhi-ncr-for-madhya-pradesh-students";

// Document CTAs, mapped to the site's existing forms (src/lib/open-form.ts), as
// on the Bihar page: application → Apply Online; the other requests → Request
// a Call Back.
export const MP_CTA = {
  applyNow: { label: "Apply Now", form: "apply" },
  talkToCounsellor: { label: "Talk to a Counsellor", form: "callback" },
  checkEligibility: { label: "Check Your Eligibility", form: "callback" },
  startApplication: { label: "Start Your Application", form: "apply" },
  placementReport: { label: "Request the Placement Report", form: "callback" },
  hostelInformation: { label: "Hostel Information", form: "callback" },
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
    /** Document "Title tag", as written. */
    title: "Best PGDM College in Delhi NCR for Madhya Pradesh Students",
    /** Document "Meta Desc", as written (190 characters). */
    description:
      "If you are looking for the best PGDM college in Delhi NCR for Madhya Pradesh students, you are in the right place. Check fees, approvals, admission procedure and travel in Dwarka. Apply now.",
  },
  eyebrows: STATE_EYEBROWS,
  hero: {
    h1: "Best PGDM College in Delhi NCR for Madhya Pradesh Students: Is Fostiima Dwarka Worth a Look?",
    accent: "Madhya Pradesh",
    intro:
      "Fostiima Business School, Dwarka is a good place to consider. It has an AICTE approved, two-year PGDM, established by the alumni of IIM Ahmedabad in 2007 and is 20-25 minutes by metro from Dwarka to New Delhi Railway Station. When it comes to best PGDM colleges in Delhi NCR for Madhya Pradesh students, this page provides information about approvals, admission for 2027-29, fees, scholarships, placements, travel from Bhopal, Indore and Gwalior and where to stay.",
    buttons: [MP_CTA.applyNow, MP_CTA.talkToCounsellor],
    address: CAMPUS,
  },
  routeMap: {
    cities: TRAVEL_ROWS.map((row) => row.from),
    // Ways of travel named in the document's travel table (trains, "flight", "Metro").
    modes: ["Train", "Flight", "Metro"],
    title: "Schematic map of routes from Madhya Pradesh cities to FOSTIIMA, Dwarka Sector 9",
    description:
      "From Bhopal, Indore, Gwalior, Jabalpur, Ujjain and Sagar to FOSTIIMA, Dwarka Sector 9, by the train, flight and metro routes in the travel table below.",
  },
  why: {
    heading: "Madhya Pradesh to Delhi NCR: Why Students Make the Move",
    intro:
      "While Madhya Pradesh has good colleges, many students are looking for bigger corporate localities for internships and initial jobs. They get that in Delhi NCR and the journey home is not as long as many families think.",
    points: [
      {
        label: "Quick links to home.",
        text: "Gwalior is approximately a three and a half hours train journey from Delhi and flights are available from Bhopal and Indore.",
      },
      {
        label: "Utilizing work-study.",
        text: "Getting the job within the local area. Delhi, Gurugram and Noida are the preferred cities for recruitment by banks, consulting firms, FMCG companies, IT services and start-ups.",
      },
      {
        label: "One city, many events.",
        text: "No long travel is required for students for the seminars, conclaves and industry visits.",
      },
      {
        label: "Easy for parents to assess.",
        text: "The residential area of Dwarka is a planned area, where the families can visit once and stay.",
      },
    ],
  },
  compare: {
    heading: "How Should You Compare PGDM Colleges?",
    intro: "For each of the schools you are considering:",
    checks: [
      { label: "Approval:", text: "Check whether the college is approved by AICTE or not from the AICTE website." },
      { label: "Total cost:", text: "Include all payments, travel and living expenses." },
      { label: "Placement report:", text: "Inquire about the batch year, average and median packages." },
      { label: "Stay and travel:", text: "Look for hostel or PG options and how often you can get home." },
    ],
    outro: "The sections below answer each of these for Fostiima.",
    buttons: [MP_CTA.checkEligibility],
  },
  programme: {
    heading: "What Does Fostiima's PGDM Cover?",
    intro:
      "Fostiima's name stands for \"Friends Of Seventy-Three Batch of IIMA\". More than 35 alumni of IIM and IIT lead the management, curriculum design, content development and teaching of the Fostiima's. The curriculum is benchmarked on the IIMs and gets updated periodically.",
    // "Specialisations: Marketing, Finance, Human Resources, AI, Analytics &
    // Operation Management, International Business." The names link to the
    // existing programme pages (as on the Bihar page); the text is unchanged.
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
        { text: "." },
      ],
    },
    facts: [
      {
        label: "Dual specialisation:",
        text: "Students may choose two specialisations and they are given the same weightage in both specialisations.",
      },
      {
        label: "Additional courses:",
        text: "Predictive Analytics, Advanced Excel, Digital Marketing, Big Data Analytics, AI and Prompt Engineering, Block Chain, Power BI/Tableau, Machine Learning and more. Students who scored more than 75% will be awarded individual certificates.",
      },
      {
        label: "Non-lecture activities:",
        text: "Industry visits, Vishwa AI Conclave Summit 2026, team-building trips, international exposure trip (last year's batch to Dubai)",
      },
      { label: "Duration:", text: "Two years, full time" },
      { label: "Campus:", text: CAMPUS },
    ],
    curriculum: {
      before: "The ",
      link: "Fostiima PGDM programme page",
      after: " has the full curriculum.",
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
    heading: "Is the PGDM Approved? Which Exams Count?",
    intro:
      "Approval applies to loans, your employer check and options after your course. Please always double check it.",
    items: [
      {
        label: "AICTE:",
        // "accreditation page" links to the site's accreditation page.
        text: {
          before: "The PGDM is approved by AICTE. Fostiima posts their records on their ",
          link: "accreditation page",
          after: ".",
          href: "/awards-accreditation",
        },
      },
      { label: "AIU:", text: "The PGDM is accredited by the AIU as equivalent to the MBA of Indian universities." },
      {
        label: "Entrance scores:",
        text: "CAT, XAT or CMAT. Expected cutoffs are 70 percentile for CAT/XAT, and 85 percentile for CMAT.",
      },
    ],
  },
  admission: {
    heading: "PGDM Admission 2027-29: Steps for Madhya Pradesh Applicants",
    intro: "The process for the applicants of Madhya Pradesh is the same as that for others.",
    steps: [
      {
        label: "Check eligibility.",
        text: "A Bachelor's degree from any discipline in a UGC recognised university with 50% marks or an equivalent CGPA. The application is open for all students from the final year and students who are waiting for their results.",
      },
      {
        label: "Apply online.",
        text: "Fill in the form on fostiima.org and upload your documents and a passport-size photograph. The application fee is Rs. 1200 that can be paid through card, net banking, UPI, PhonePe or Paytm.",
      },
      {
        label: "Selection.",
        text: "The short listed candidates are tested on their performance in the school and graduation and their CAT/XAT/CMAT score, writing skill, group discussion and their personal or Online interview.",
      },
      {
        label: "Offer letter.",
        text: "Applicants who successfully apply to this program will receive an Admission Offer Letter.",
      },
      {
        label: "Registration.",
        text: "Make the fee payment of ₹75,000 within the stipulation mentioned in the offer letter. Tickets go to first come, first served.",
      },
    ],
    afterSteps: [
      "Experience and extra-curricular achievements are of particular interest to candidates with at least 2 years' relevant work experience.",
    ],
    documentsHeading: "Documents to have prepared:",
    documents: [
      "Class 10 and 12 marksheets",
      "Graduation marksheets or provisional certificate",
      "CAT/ XAT/ CMAT scorecard",
      "Passport-size photograph",
      "Madhya Pradesh local certificate or category certificate (for eligibility of scholarship)",
    ],
    buttons: [MP_CTA.startApplication],
  },
  fees: {
    heading: "Fees, Education Loans and Scholarships",
    // "Fostiima fee structure" links to the Fee Structure page.
    intro: {
      before: "The total fee for two years is ₹11,95,000. See the latest details of the ",
      link: "Fostiima fee structure",
      after: ".",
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
          "Academic scholarship: Rs. 25,000 for 60% or higher all throughout Class 10, Class 12 and graduation",
          "Single Mother Concession: Rs. 50,000",
          "Select Group (PGDM 2027-29): CAT percentile of more than 75 and 60% or above. The fee is Rs. 12,75,000. Committed placement opportunities listed on the website range from 10 to 25 LPA.",
        ],
      },
      {
        label: "Loans:",
        text: "The nationalised banks with branches in Madhya Pradesh provide education loans for the PGDM courses recognized by AICTE. There is no collateral for loans up to ₹4 lakh and larger loans are processed according to each bank's norms. See if there is any MP state education scheme to which they might be entitled.",
      },
    ],
  },
  placements: {
    heading: "Placements",
    intro: "These numbers are from Fostiima's Admission Portal 2027-29.",
    figures: [
      { label: "Highest package:", value: "₹30 LPA" },
      { label: "Average package:", value: "₹11.20 LPA" },
      { label: "Median package:", value: "₹11.60 LPA" },
    ],
    highlight: "Average package:",
    recruiters: {
      label: "Recruiters mentioned:",
      text: "Deloitte, KPMG, BlackRock, Axis Bank, ICICI Bank, Kotak Mahindra Bank, IDFC First Bank, Aditya Birla Group, Nestlé, Mondelēz, Wipro, TCS, Asian Paints, ITC Hotels, Hero, Decathlon, Zomato and others.",
    },
    // After the recruiters in the document.
    afterRecruiters: [{ label: "Placement rate:", text: "100%" }],
    // "Request the Placement Report." is the section's button.
    buttons: [MP_CTA.placementReport],
  },
  travel: {
    heading: "How to Reach Dwarka from Bhopal, Indore and Gwalior",
    intro:
      "Dwarka was in the south-west part of Delhi and was connected to the Blue Line. Dwarka is 20-25 minutes from New Delhi Railway Station via the Airport metro. The following are approximate times. Please refer to live timetables before making a booking.",
    columns: ["From", "Route", "Approx. time"],
    rows: TRAVEL_ROWS,
    nearCampus: {
      text: "The airport metro is approximately 20 minutes by road towards New Delhi railway Station.",
    },
  },
  stay: {
    heading: "Where Will You Stay? Dwarka Hostel and PG Options",
    intro:
      "Since most MP students can't commute to college, you need to include housing in your planning. Dwarka is divided into sectors which makes it easier to look for accommodation.",
    options: [
      { text: "On campus hostel - You'll have to find out if there are any rooms available, what the cost is, etc." },
      { text: "PGs and flats to share in the surrounding sectors. Rent would be for a single, double or triple room." },
      {
        text: "There are many places to eat in the area, including messes and tiffin services. If you are vegetarian, you should ask about that when looking at your options.",
      },
      {
        text: "When choosing a PG, it would be best to go with one that is registered. You should also ask about other security measures they have in place, such as CCTV, and what time curfew is.",
      },
      {
        text: "Students from Gwalior may be able to get home relatively easily to visit. Students from Bhopal and Indore may prefer to fly.",
      },
    ],
    buttons: [MP_CTA.hostelInformation],
  },
  faq: {
    heading: "Frequently Asked Questions",
    items: [
      {
        id: "mp-best-pgdm-colleges",
        question: "What are the best PGDM colleges in Delhi NCR for students from MP?",
        answer:
          "It depends on the individual. You should compare various aspects of the colleges you are considering, including if they are approved by AICTE, the total cost to attend, and the placement record of the college. One college you may want to look at is Fostiima in Dwarka. The campus is accessible by metro, and the PGDM program there was developed by alumni of IIMs and IITs. You could arrange to take a tour of the campus, or possibly view a virtual tour.",
      },
      {
        id: "mp-eligibility-2027-29",
        question: "What do I need to be eligible to apply for PGDM in 2027-29?",
        answer:
          "You must have a bachelor's degree from a university recognized by UGC, with at least 50% overall marks. Students in their final year of a bachelor's degree may also apply. Fostiima considers scores on the CAT, XAT and CMAT. This year they are expecting applicants to have at least a 70th percentile on the CAT and XAT, and an 85th percentile on the CMAT.",
      },
      {
        id: "mp-bhopal-indore-travel",
        question: "How long does it take to get to Dwarka from Bhopal or Indore?",
        answer:
          "From Bhopal, by Vande Bharat it takes about 7.5 hours, by plane 1 hour 25 minutes. From Indore, by plane about 1.5 hours, by train 12 hours or more. Add on time to get to Dwarka by metro. Check schedules before you book.",
      },
      {
        id: "mp-total-cost-scholarships",
        question: "What is the total cost, and are there any scholarships?",
        answer:
          "Total cost for 2 years is Rs. 11,95,000. Fostiima offers a Rs. 25,000 scholarship to students with 60% or better throughout their academic career, and a Rs. 50,000 concession to single mothers. Students with high CAT/XAT scores may be eligible for up to Rs. 4.50 lakh in scholarship to join the Select Group.",
      },
      {
        id: "mp-pgdm-mba-equivalence",
        question: "Is a PGDM the same as an MBA?",
        answer:
          "Fostiima's PGDM has been equated to an MBA of Indian universities by the AIU. If you intend to pursue a PGDM or apply for a job with the government, you should first check that entity's requirements.",
      },
      {
        id: "mp-dwarka-safety",
        question: "Is Dwarka safe for students living away from home?",
        answer:
          "Dwarka has many areas with residential, commercial, and other facilities, including PGs, accessible by metro. Before giving any money to a PG, find out what their policies are regarding students coming and going, and preparation of meals. There are also hostels on campus.",
      },
    ],
  },
  enquiry: {
    heading: "Enquiry Form",
    text: "If you are from Madhya Pradesh and are interested in applying, please provide your contact information and one of our representatives will call you to give you more information on costs and dates, and to explain the scholarships available.",
  },
};
