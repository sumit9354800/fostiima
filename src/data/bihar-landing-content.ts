import type { CtaButton, LabelledItem } from "@/data/haryana-landing-content";

// Content for /pgdm-colleges-in-delhi-ncr-for-bihar-students.
//
// Source of truth: the client's updated Bihar page document ("Pasted
// markdown(7).md", supplied 2026-12-23). It replaces the earlier text from
// "Best PGDM College in Delhi NCR for Bihar Students.docx". Every string below
// is copied from the document as written, in its order, including its
// spelling, punctuation, numbers, placeholders and verification notes (for
// example "[CONFIRM]" and "(Please verify or delete):"): the client asked for
// them to be kept exactly. Do not reword them here; change the document and
// copy the text again. Only trailing spaces at the ends of lines were dropped.
//
// Section eyebrows (EYEBROWS) are short navigation labels for the page design;
// they are not in the document.

export const BIHAR_PATH = "/pgdm-colleges-in-delhi-ncr-for-bihar-students";

export const BIHAR_SEO = {
  /** Document "Description Meta Tag" (the title tag), exactly as written: full stop kept, no site name. */
  title: "Best PGDM Colleges in Delhi NCR for Bihar Students.",
  /** Document "Meta desc", as written. */
  description:
    "Looking for the top PGDM college in Delhi NCR for Bihar students? Check fees, approvals, admission process, and transportation to Dwarka. Apply today.",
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

// Document CTAs, mapped to the site's existing forms (src/lib/open-form.ts):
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
  h1: "Best PGDM college in Delhi NCR for Bihar students? Would Fostiima Dwarka be a good choice?",
  intro:
    'Some of the most frequent questions asked by students from Bihar when looking for the best PGDM colleges in Delhi NCR for Bihar students include: "Is it approved?", "What will be the total cost of my studies?" and "How close is it to my hometown?" The PGDM program offered at Fostiima Business School in Dwarka is an AICTE-approved, two-year full-time course that is located approximately two hours away from Patna via airplane. On this web page, you will find detailed information regarding the college\'s approval status, PGDM admission for the academic years 2027-2029, fees charged for the program, placements provided to graduates, as well as travel options available to students from Bihar and accommodation options available near the campus.',
  buttons: [CTA.applyNow, CTA.talkToCounsellor],
};

export const BIHAR_WHY = {
  heading: "Why Do Bihar Students Pick the Best PGDM Colleges in Delhi NCR?",
  intro:
    "Post-graduate studies in an area that is over 1,000 kilometers from where you reside require careful consideration. There are several factors that families from Patna, Gaya, Muzaffarpur, Darbhanga, and Bhagalpur take into account when making this type of decision. These factors include:",
  points: [
    {
      label: "High hiring area.",
      text: "Banks, consulting firms, FMCG companies, IT services, and start-ups have a preference for recruiting in Delhi, Gurugram, and Noida.",
    },
    {
      label: "Top Hiring Regions.",
      text: "Delhi, Gurugram & Noida are the top choices for recruitment among banks, consulting firms, Fast Moving Consumer Goods (FMCG) organizations, Information Technology (IT) service providers, and startup companies.",
    },
    {
      label: "Direct flights to Bihar.",
      text: "Everyday flights/trains connecting Patna with Gaya and Delhi.",
    },
    {
      label: "A simple daily routine.",
      text: "Most people in Delhi speak Hindi, and the Delhi Metro makes traveling around the city easier.",
    },
    {
      label: "Festival travel.",
      text: "However, since the route has high demand during Chhath and Holi, the train reservation should be made as far in advance as possible.",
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
      label: "Living arrangement:",
      text: "Think about whether you will live at a hostel, PG or if you need to find a safe place to stay because you are moving away from your family.",
    },
  ] satisfies LabelledItem[],
  outro: "The answers to each of these are provided in the sections below.",
  buttons: [CTA.checkEligibility],
};

export const BIHAR_PROGRAMME = {
  heading: "What Does Fostiima's PGDM Offer?",
  intro:
    'In 2007, Fostiima was founded by alumni of IIMA. Fostiima is an acronym for "Friends Of Seventy-Three batch of IIMA." There are currently over 35 IIMA and IIT alumni involved in the management of Fostiima, curriculum development, content creation, and teaching.',
  /**
   * "Specializations: Marketing, Finance, Human Resource Management, Artificial
   * Intelligence, Analytics and Operations Management, International Business"
   * — shown exactly so (", " between names, no full stop); each name links to
   * its existing programme page.
   */
  specialisations: {
    label: "Specializations:",
    items: [
      { name: "Marketing", href: "/programs/pgdm-marketing" },
      { name: "Finance", href: "/programs/pgdm-finance" },
      { name: "Human Resource Management", href: "/programs/pgdm-human-resource-management" },
      { name: "Artificial Intelligence, Analytics and Operations Management", href: "/programs/ai-analytics-operations" },
      { name: "International Business", href: "/programs/international-business" },
    ],
  },
  /** The next two bullets, full width under Specializations. */
  details: [
    {
      label: "Dual specialization:",
      text: "Students have the option to complete two specializations that are of equal value.",
    },
    {
      label: "Additional Courses:",
      text: "Predictive Analytics, Advanced Excel, Digital Marketing, Big Data Analytics, Artificial Intelligence & Prompt Engineering, Blockchain, Power BI/Tableau, Machine Learning and more. Students will receive additional certificates if they achieve a minimum of 75% on the respective exams.",
    },
  ] satisfies LabelledItem[],
  /** The last three bullets, as fact cards. */
  facts: [
    {
      label: "Beyond the classroom:",
      text: "An international exposure trip (last year's students went to Dubai), industry visits and the Vishwa AI Conclave Summit",
    },
    { label: "Duration:", text: "Two years, full-time" },
    { label: "Campus:", text: "Plot No. HAF-1, Dwarka Sector 9, New Delhi 110077" },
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

export const BIHAR_APPROVALS = {
  heading: "Is the PGDM Approved? Which Entrance Score is Best?",
  intro:
    "Approval of the loan, employment verification by the employer, and potential employment after graduation. Always verify with the college.",
  /** "The approval records … have been uploaded on Fostiima's accreditation web page." */
  aicte: {
    label: "AICTE:",
    before: "PGDM has been approved by AICTE. The approval records for 2025-26 and 2026-27 have been uploaded on Fostiima's ",
    link: "accreditation web page",
    after: ".",
    href: "/awards-accreditation",
  },
  aiu: { label: "AIU:", text: "Fostiima states that AIU treats the two-year PGDM as equal to an MBA." },
  /** This bullet has no label in the document, so its card has no heading. */
  scores: {
    text: "Scores that can be submitted to Fostiima include CAT, XAT, CMAT, or FEAT (Fostiima's Own Test). I do not know if GMAT, MAT, and ATMA can also be used for admission.",
  },
  noScore:
    "If you don't have a score at this time, please do not worry. You can contact our admissions team regarding the institute-level process.",
};

export const BIHAR_ADMISSION = {
  heading: "How Does PGDM Admission 2027-29 Work for Bihar Students?",
  intro:
    "For Bihar applicants, the normal process will be used. Fostiima does not have a separate Bihar quota. Confirm if there are any specific rules/provisions at the State Level.",
  steps: [
    {
      label: "Review if you meet the requirements.",
      text: "If you have completed a degree at an accredited university. Final-year students may submit an application.",
    },
    { label: "Apply online.", text: "Add your CAT, XAT, CMAT, or FEAT score to the form." },
    { label: "Take the written test.", text: "Your academic record is reviewed as well." },
    {
      label: "Attend the Group Discussion (GD) and Personal Interview.",
      text: "Check to see if there is an option to complete these parts of the application process remotely for those who are from outside of town.",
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
  /** The document's last bullet in this section, shown under the papers list. */
  dates: { label: "Dates:", text: "2027-29 application deadline [CONFIRM]. Admission Day." },
  buttons: [CTA.startApplication],
};

export const BIHAR_FEES = {
  heading: "What Are the Fees, and Can You Get a Loan or Scholarship?",
  /** "… can be found on the Fostiima website under their fee structure." links to the Fee Structure page. */
  intro: {
    before:
      "The total cost of the PGDM program (2027-29) will be ₹11,95,000. This amount can be paid in installments. The official schedule for payment can be found on the Fostiima website under their ",
    link: "fee structure",
    after: ".",
    href: "/fee-structure",
  },
  table: {
    columns: ["Amount", "Due date"],
    rows: [
      ["Rs. 75,000/-", "Payable immediately upon receipt of offer letter"],
      ["Rs. 2,50,000/-", "Payable within 30 days of registration"],
      ["Rs. 3,00,000/-", "Payable on or before 14.08.2027"],
      ["Rs. 2,25,000/-", "Payable on or before 15.01.2028"],
      ["Rs. 1,25,000/-", "Payable on or before 01.04.2028"],
      ["Rs. 1,20,000/-", "Payable on or before 14.06.2028"],
      ["Rs. 1,00,000/-", "Payable on or before 01.08.2028"],
    ],
    /** The table's closing line, across both columns. */
    total: "Total amount: Rs. 11,95,000/-",
  },
  inclusions:
    "Fees include a laptop computer, books and study materials, a leadership camp, and an international travel opportunity. An active passport is necessary.",
  livingCosts: "Also include the costs of being on your own (living expenses) as you will be away from home.",
  loans: {
    label: "Loans:",
    text: "PGDM programs receive funding from Nationalized Banks that have branch locations throughout Bihar and are accredited through the All India Council for Technical Education (AICTE). Up to ₹4 lakhs of loan money can be obtained with no requirement of collateral and amounts above that will be based on each individual bank's rules. Ask whether or not the program being applied for is eligible for the Bihar Student Credit Card Scheme.",
  },
  /** This line has no label in the document, so its card has no heading. */
  scholarships: { text: "Fostiima provides scholarships to students who deserve it." },
};

export const BIHAR_PLACEMENTS = {
  heading: "What Do Verified Placement Figures Show?",
  intro:
    "The data was derived from the Fostiima placement report. Please confirm the batch year and then review all three of your packages to ensure there are no unusual trends in comparison to the national averages (i.e., if the median package is higher than the average package).",
  figures: [
    { label: "Highest package:", value: "₹30 LPA" },
    { label: "Average package:", value: "₹11.20 LPA" },
    { label: "Median package:", value: "₹11.60 LPA" },
    { label: "Placement rate:", value: "100%" },
  ],
  recruiters:
    "The hiring companies that were mentioned included Deloitte, KPMG, Colgate-Palmolive, Mondelez International, Wipro, Infosys Technologies, Axis Bank, ICICI Bank, Kotak Mahindra Bank, IndusInd Bank, Tata Chemicals and several others.",
  /** "Refer to the placement report for batch information." */
  report: { before: "Refer to the ", link: "placement report", after: " for batch information.", href: "/placement/final-placements" },
  buttons: [CTA.placementReport],
};

export const BIHAR_TRAVEL = {
  heading: "Getting from Patna and Other Bihar Cities to Dwarka",
  intro:
    "Students typically travel via an overnight train to Delhi, followed by a metro ride. These directions are provided as a general reference; please check current schedules prior to making reservations.",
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
    "The campus is roughly 15 km from Delhi airport by road. Dwarka Sector 9 and Sector 10 metro stations are around 0.7 to 1 km from the campus.",
};

export const BIHAR_STAY = {
  heading: "Living in Dwarka: Hostels, PGs",
  intro:
    "Students who live in other states can possibly travel back and forth between their homes and the college. This is very important for students from Bihar, because they are likely to stay close to campus. In Dwarka, the way Wards are set up makes finding a place to live fairly simple.",
  options: [
    { label: "On-campus hostel:", text: "[confirm availability, seats/room number, fees, rules]" },
    {
      label: "PG accommodation / Flat share:",
      text: "Individual, two-person, or three-person occupancy within adjacent PG accommodations or shared apartments. Rental charges: (Please verify or delete):",
    },
    {
      label: "Food:",
      text: "Mess service, tiffin services, and local food can be found. Ask about vegetarian alternatives if you need to.",
    },
    {
      label: "Safety:",
      text: "Hire a registered PG, inquire about their use of CCTV, and find out whether there are any curfews in place; consider having someone from your family inspect the facility.",
    },
  ] satisfies LabelledItem[],
  buttons: [CTA.hostelDetails],
};

export const BIHAR_FAQ_HEADING = "Frequently Asked Questions";

export const BIHAR_FAQS = [
  {
    id: "bihar-best-pgdm-colleges",
    question: "Which are the best PGDM colleges in Delhi NCR for Bihar students?",
    answer:
      "A college is not always the best option for everyone. You should consider the following factors when selecting a college: AICTE approval, total expenses, placement statistics, and residential accommodation. In addition to being connected to the metro system and providing an industry-based PGDM program, Fostiima in Dwarka would be a good addition to your list of potential colleges. If you are unable to physically visit the campus, you may ask for a virtual tour of the campus.",
  },
  {
    id: "bihar-apply-from-bihar",
    question: "Can I apply from Bihar for PGDM admission 2027-29?",
    answer:
      "Yes. There is no geographic limitation for students applying to this program. All applicants must hold a bachelor's degree and submit either a valid CAT, XAT, CMAT, or FEAT score. Applicants should contact the admissions office to determine if there will be an option for them to take part in an online interview. Applicants should also verify the current date of the interview prior to making travel arrangements.",
  },
  {
    id: "bihar-travel-from-patna",
    question: "How long does it take to reach Dwarka from Patna?",
    answer:
      "The average flight time from Patna to Delhi is between one hour and forty minutes and two hours. The average train travel time is about twelve hours. Take into account how long it will take you to reach and leave the airport or metro. Find out what the current schedules are for trains and flights prior to booking.",
  },
  {
    id: "bihar-cost-and-loan",
    question: "What does the PGDM cost, and can I take a loan for it?",
    answer:
      "The total cost is INR 1,195,000 for the years 2027-2029, to be paid in installments. Nationalized banks offer education loans; however, if you require a loan of less than INR 4 lakhs, you will not have to provide any form of collateral. Loans greater than INR 4 lakhs are disbursed based on the rules and regulations set by each individual bank. You may also want to ask whether your institution accepts the Bihar Student Credit Card.",
  },
  {
    id: "bihar-pgdm-mba",
    question: "Does the PGDM count as an MBA?",
    answer:
      "The PGDM program at AIU is a two-year course and is equivalent to an MBA as stated by Fostiima. Always check with the organization that you are applying to (i.e., a government job) or school (i.e., a PhD) to see what their specific requirements are prior to applying.",
  },
  {
    id: "bihar-dwarka-safety",
    question: "Will I be safe living in Dwarka?",
    answer:
      "Dwarka is an urban residential area that has been developed as a metro-connected community with many stores and PG accommodations. The safety of the various PG accommodations can vary from property to property; therefore, it would be beneficial to ask about CCTV, curfew hours, and meal options prior to making a down payment. Hostels on campus are available.",
  },
] as const;

export const BIHAR_ENQUIRY = {
  heading: "Enquiry Form",
  text: "Our Admissions Team will contact you if you apply from Bihar. They will provide you with application deadlines, program costs, and available scholarships.",
  // The document gives no buttons here; the existing two (the site's Request a
  // Call Back and Apply Online forms) are kept.
  buttons: [CTA.talkToCounsellor, CTA.applyNow],
};
