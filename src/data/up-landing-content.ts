import { STATE_EYEBROWS } from "@/components/state-landing/eyebrows";
import type { CtaButton, StateLandingContent } from "@/components/state-landing/types";

// Content for /pgdm-colleges-in-delhi-ncr-for-uttar-pradesh-students.
//
// Source of truth: the Uttar Pradesh page content supplied on 29 Dec 2026
// ("UP-landing-content.md"), which replaces the earlier
// "Best PGDM Colleges in Delhi NCR for UP Students _ Fostiima.docx". Every
// string below is copied from that document as written, in its order,
// including its spelling, punctuation, numbers and claims. Do not reword it
// here; change the document and copy the text again. No text from the
// Haryana, Bihar or Madhya Pradesh pages is used.
//
// Changes from the document, each approved on 29 Dec 2026:
//   - AIU line: the editorial note "[Verify and connect the official letter]"
//     is not shown; the sentence before it is kept as written.
//   - Last FAQ: the garbled opening "You must pay the Rs. To get admission,
//     you will have to pay 75,000 registration fee of 75,000 by the deadline
//     mentioned in the Admission Letter." is shown as "To get admission, you
//     will have to pay the Rs. 75,000 registration fee by the deadline
//     mentioned in the Admission Letter." The rest of the answer is unchanged.
//   - Travel times are shown as supplied.
//
// The document's bracketed buttons ([Check Your Eligibility], [Start Your
// Application], [Request the Placement Report], [Get Hostel Details]) are the
// page's buttons (UP_CTA). The document gives no hero buttons; the page keeps
// its existing hero buttons (Apply Now, Talk to a Counsellor).

export const UP_PATH = "/pgdm-colleges-in-delhi-ncr-for-uttar-pradesh-students";

// Document CTAs, mapped to the site's existing forms (src/lib/open-form.ts), as
// on the Bihar page: application → Apply Online; the other requests → Request
// a Call Back.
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
  {
    from: "Lucknow",
    route: "Train to New Delhi, then Metro to Dwarka; or flight to Delhi airport",
    time: "About 6 h 25 min by Tejas (Shatabdi about 6 h 55 min); about 1 h 20 min by flight",
  },
  {
    from: "Kanpur",
    route: "Train to New Delhi, then Metro",
    time: "About 4 to 5 hours by train",
  },
  {
    from: "Agra",
    route: "Train or road to Delhi, then Metro",
    time: "About 1 h 40 min by Vande Bharat or Gatimaan, and about 1 h 50 min by Shatabdi",
  },
  {
    from: "Varanasi / Prayagraj",
    route: "Train or flight to Delhi",
    time: "Varanasi: about 8 hours by Vande Bharat. Prayagraj: about 6 h 30 min by Vande Bharat (Rajdhani about 7 h 30 min)",
  },
  {
    from: "Noida / Ghaziabad",
    route: "Direct Blue Line Metro to Dwarka",
    time: "Noida Sector 16: about 1 h 10 min. Noida Electronic City: about 1 h 30 min. Ghaziabad (Vaishali): about 1 h 10 min",
  },
  {
    from: "Meerut",
    route: "Namo Bharat (RRTS) to Anand Vihar, then Blue Line to Dwarka",
    time: "About 1 h 45 min door to door (the Namo Bharat leg alone is about 55 to 58 min)",
  },
];

export const UP_CONTENT: StateLandingContent = {
  key: "up",
  path: UP_PATH,
  seo: {
    /** Document "Title tag", as written (it already ends in the site name). */
    title: "Best PGDM College in Delhi NCR for UP Students | Fostiima",
    /** Document "Meta description", as written (150 characters). */
    description:
      "Best PGDM college in Delhi NCR for Uttar Pradesh students: check Fostiima's fees, scholarships, eligibility and metro access to Dwarka. Enquire today.",
  },
  eyebrows: STATE_EYEBROWS,
  hero: {
    h1: "Best PGDM College in Delhi NCR for Uttar Pradesh Students: Is Fostiima Dwarka a Smart Pick?",
    accent: "Uttar Pradesh",
    intro:
      "Choosing among the best PGDM colleges in Delhi NCR for Uttar Pradesh students starts with one practical question: can you get there easily? Established in 2007 by the IIM Ahmedabad alumni, Fostiima Business School, Dwarka has been providing an AICTE approved PGDM of 2-year duration. Dwarka is connected by the Blue Line and New Delhi Railway Station is around 20-25 minutes away from the station by metro. Read on to find out about admissions, fees, placement, travel, housing etc.",
    buttons: [UP_CTA.applyNow, UP_CTA.talkToCounsellor],
    address: CAMPUS,
  },
  routeMap: {
    cities: TRAVEL_ROWS.map((row) => row.from),
    // Ways of travel named in the document's travel table (train, flight, Metro).
    modes: ["Train", "Flight", "Metro"],
    title: "Schematic map of routes from Uttar Pradesh cities to FOSTIIMA, Dwarka Sector 9",
    description:
      "From Lucknow, Kanpur, Agra, Varanasi / Prayagraj, Noida / Ghaziabad and Meerut to FOSTIIMA, Dwarka Sector 9, by the train, flight, road and metro routes in the travel table below.",
  },
  why: {
    heading: "Why Do Uttar Pradesh Students Look at Delhi NCR for PGDM?",
    intro:
      "Uttar Pradesh is adjacent to the NCR and that is a game-changer for students as well as parents. The cities of Noida and Ghaziabad are located in the region with Meerut, Agra and Kanpur being just a short train or bus ride away.",
    points: [
      {
        label: "Inside the region.",
        text: "Dwarka is accessible without traveling out of the NCR for students from Noida and Ghaziabad.",
      },
      {
        label: "Lucknow connection.",
        text: "The state capital is a few hours' train ride away and an hour's flight.",
      },
      {
        label: "A broader hiring map.",
        text: "Banks, consulting, FMCG companies, IT services & start-ups are based in Delhi, Gurgaon and Noida.",
      },
      {
        label: "Easy family visits.",
        text: "Parents from various UP cities can take a day trip to see the campus.",
      },
    ],
  },
  compare: {
    heading: "How Should You Compare PGDM Colleges?",
    intro: "No matter which college you are considering, check it through this quick list:",
    checks: [
      { label: "Approval:", text: "Check AICTE status on AICTE website." },
      { label: "Total cost:", text: "Total of ALL payments + travel + living costs." },
      { label: "Placement report:", text: "Inquire about the year of placement, average and median packages." },
      { label: "Commute or stay:", text: "Make a decision whether you will commute or live near campus." },
    ],
    outro: "The sections below show how Fostiima answers each point.",
    buttons: [UP_CTA.checkEligibility],
  },
  programme: {
    heading: "What Does Fostiima's PGDM Offer?",
    intro:
      "This is what the two years look like, according to Fostiima's Admission details 2027-29. Fostiima means \"Friends Of Seventy-Three Batch of IIMA\". Over 35 IIM/IIT alumni participate in management, curriculum designing, content building and teaching, and the curriculum is benchmarked to IIMs.",
    // "Specialisations: Marketing, Finance, Human Resources, AI, Analytics &
    // Operation Management, and International Business". The names link to the
    // existing programme pages (as on the Bihar and MP pages); the text is unchanged.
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
        { text: ", and " },
        { text: "International Business", href: "/programs/international-business" },
      ],
    },
    facts: [
      {
        label: "Dual specialisation:",
        text: "Students may choose to study two specialisations of equal weightage.",
      },
      {
        label: "Additional courses:",
        text: "Predictive Analytics, Advanced Excel, Digital Marketing, Big Data Analytics, AI and Prompt Engineering, Block Chain, Power BI/Tableau, Machine Learning and more. A student who obtains scores of more than 75% will be given a separate certificate.",
      },
      {
        label: "Outside the classroom:",
        text: "Industry visits, Vishwa AI Conclave Summit 2026, team-building trips, and international exposure trip (last year's batch was to Dubai)",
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
    heading: "Is the PGDM Approved? Which Exam Scores Count?",
    intro: "Verify the documents before making payment. Fostiima's position is here.",
    items: [
      {
        label: "AICTE:",
        // "accreditation page" links to the site's accreditation page.
        text: {
          before: "The PGDM programme is approved by AICTE. Fostiima releases its records on its ",
          link: "accreditation page",
          after: ".",
          href: "/awards-accreditation",
        },
      },
      {
        label: "AIU:",
        // The document's "[Verify and connect the official letter]" note is not shown (approved 29 Dec 2026).
        text: "The PGDM is equivalent to an MBA that a person can get from the Indian universities and that it is accredited by AIU.",
      },
      {
        label: "Entrance scores:",
        text: "CAT, XAT or CMAT. The expected percentile for CAT/XAT is 70 percentile and 85 percentile for CMAT.",
      },
    ],
  },
  admission: {
    heading: "PGDM Admission 2027-29 for Uttar Pradesh Students",
    intro: "The five steps to getting a seat are the same for all states in the brochure.",
    steps: [
      {
        label: "Check eligibility.",
        text: "Any UGC recognised University Bachelor's degree with CGPA or percentage of 50 or more in any stream. Applications will also be accepted from students in their final year of school or waiting for exam results.",
      },
      {
        label: "Apply online.",
        text: "Download and complete the form on fostiima.org and upload your documents and a passport-size photo. The application fee will be Rs. 1200 payable through card, net banking, UPI, PhonePe or Paytm.",
      },
      {
        label: "Selection.",
        text: "The shortlisted candidates are evaluated based on performance in school and graduation, CAT/XAT/CMAT, writing skill, group discussion and personal/online interview.",
      },
      {
        label: "Offer letter.",
        text: "Candidates are provided with an Admission Offer Letter for successful applicants.",
      },
      {
        label: "Registration.",
        text: "Registration fee of ₹75,000 is to be paid within the time provided in the offer letter. Seats will be allocated on a first come, first served basis.",
      },
    ],
    afterSteps: [
      "Special consideration will be given to candidates who have two or more years of relevant work experience and extra-curricular achievements.",
    ],
    documentsHeading: "Documents to have on hand:",
    documents: [
      "Class 10 and 12 marksheets",
      "Graduation marksheets or provisional certificate",
      "CAT, XAT or CMAT scorecard",
      "Passport-size photograph",
      "UP domicile certificate or category certificate (if required for scholarship)",
    ],
    // The document's last bullet in this list, shown under it (as on the Bihar page).
    notes: [
      "Dates: Applications for the PGDM 2027-29 batch are open, and seats are offered first-come, first-served, so apply early. For the current last date, email admissions@fostiima.org or call +91-76783 91245.",
    ],
    buttons: [UP_CTA.startApplication],
  },
  fees: {
    heading: "PGDM Fees, Education Loans and Scholarships",
    // "Fostiima fee structure" links to the Fee Structure page.
    intro: {
      before:
        "The table indicates exactly what you will have to pay and when, as stated in the brochure. The total for two years is ₹11,95,000. The latest information about the ",
      link: "Fostiima fee structure",
      after: " is available.",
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
          "Academic scholarship: Rs. 25,000 for 60% or more at the end of Class 10, Class 12 and at graduation.",
          "Single Mother Concession: Rs. 50,000",
          "Select Group (PGDM 2027-29): CAT percentile is above 75 and 60% or above throughout. The fee is Rs. 12,75,000. The brochure includes committed placements between 10-25 LPA.",
        ],
      },
    ],
  },
  placements: {
    heading: "Placements: What the Reports",
    intro:
      "Numbers are more important than slogans; here are the numbers from Fostiima's Admission Brochure 2027-29.",
    figures: [
      { label: "Highest package:", value: "₹30 LPA" },
      { label: "Average package:", value: "₹11.20 LPA" },
      { label: "Median package:", value: "₹11.60 LPA" },
    ],
    highlight: "Average package:",
    recruiters: {
      label: "Top recruiters:",
      text: "Deloitte, KPMG, BlackRock, Axis Bank, ICICI Bank, Kotak Mahindra Bank, IDFC First Bank, Aditya Birla Group, Nestlé, Mondelēz, Wipro, TCS, Asian Paints, ITC Hotels, Hero, Decathlon, Zomato and more.",
    },
    // After the recruiters in the document.
    afterRecruiters: [{ label: "Placement rate:", text: "100%" }],
    // "placement report" links to the Final Placements page, as on the Bihar page.
    report: {
      before: "See the ",
      link: "placement report",
      after: " for batch details.",
      href: "/placement/final-placements",
    },
    buttons: [UP_CTA.placementReport],
  },
  travel: {
    heading: "How to Reach Dwarka from Lucknow and Nearby UP Cities",
    intro:
      "UP students will come by train, car or plane. Each major city is linked to Dwarka through the table which is situated on the Blue Line. Distance between New Delhi Railway Station and the station is approximately 20-25 minutes, via metro service.",
    columns: ["From", "Common route", "Approx. time"],
    rows: TRAVEL_ROWS,
    nearCampus: {
      text: "The IGI airport metro is approximately 20 minutes by road towards New Delhi railway Station.",
    },
  },
  stay: {
    heading: "Dwarka Hostel and PG Ecosystem",
    intro:
      "Where to live in Delhi varies based on where you are from. A student from Noida has different considerations than one from Gorakhpur.",
    options: [
      {
        label: "If You Are Relocating to Delhi:",
        text: "Students from Lucknow, Varanasi, Gorakhpur and Prayagraj will most likely have to find a room to rent. First, inquire at the university about housing on campus. Find out if there is availability, what type of rooms are offered, and the cost and rules . If the campus housing doesn't work for you, look at PGs and flats to rent in Dwarka to share a single, double or triple room.",
      },
      {
        label: "If You Live in Noida or Ghaziabad:",
        text: "You may not have to move. The Blue Line goes to Dwarka so it's feasible to commute there each day. Time the trip you would take and find out class times from the admissions office to see if the cost to ride the metro each month would be less than rent. A lot of students commute for the first month to decide if they want to do it long term.",
      },
      {
        label: "If you have family in Delhi:",
        text: "It would be least expensive, and easiest, to stay with them to begin with. Before you agree to do this, you should determine the travel time from their house to Dwarka. Since Delhi is so large, travel time can vary widely.",
      },
      {
        label: "Before Paying Deposit:",
        text: "Either you or someone else should go look at the place you are considering. Find out what the rules are regarding use of CCTV, curfew, etc., and what notice you would have to give to terminate your tenancy. It's best to rent from a registered PG and get the terms of your rent in writing. You should arrive a few days before orientation to get settled and get your metro card.",
      },
    ],
    buttons: [UP_CTA.hostelDetails],
  },
  faq: {
    heading: "Frequently Asked Questions",
    items: [
      {
        id: "up-cat-score",
        question: "Do I need a CAT score to apply?",
        answer:
          "Fostiima will consider the CAT/XAT scores on the basis of 70 percentile for CAT/XAT and will consider the CMAT scores on the basis of 85 percentile. If you have another test score, please check with the admissions staff and ask if FEAT or another path is available this year.",
      },
      {
        id: "up-final-year",
        question: "Can final-year students from UP apply?",
        answer:
          "Yes. According to the details, candidates who are appearing for the final year of a Bachelor's degree and the ones who have completed their Bachelor's degree and are waiting for the results can also apply. The eligibility criterion for securing admission is a minimum of 50% and/or equivalent CGPA. Be sure to have a provisional certificate available for registration.",
      },
      {
        id: "up-work-experience",
        question: "Does work experience help my application?",
        answer:
          "There is no requirement for work experience. Extra-curricular achievements and applicants with relevant work experience of two years or more get special consideration in selection, according to the details. The selection is based on the weighted average of overall performance based on academics, entrance score, writing ability, GD and interview.",
      },
      {
        id: "up-select-group",
        question: "What is the Select Group, and who qualifies?",
        answer:
          "The Select Group consists of those who have scored more than 75th percentile and 60th percentile all their time in CAT/ XAT and Class 10, Class 12 and their graduation respectively. The fee is Rs. 12,75,000, with scholarships of Rs. 2.50 lakh to Rs. 4.50 lakh (based on percentile).",
      },
      {
        id: "up-noida-ghaziabad-commute",
        question: "Can I commute daily from Noida or Ghaziabad?",
        answer:
          "Yes, there are plenty of students from Noida and Ghaziabad who can avail the opportunity to travel towards Dwarka on the Blue Line. The actual time will depend on the time of day and station of origin so test the route first before deciding. Inquire with the admissions office about the class schedules.",
      },
      {
        id: "up-after-offer-letter",
        question: "What happens after I get the offer letter?",
        // First sentence cleaned of the document's garbled duplicate words (approved 29 Dec 2026).
        answer:
          "To get admission, you will have to pay the Rs. 75,000 registration fee by the deadline mentioned in the Admission Letter. Seats are filled on a first come, first served basis, and if no one pays for the seat, another candidate may be accepted. Keep an eye on the deadline.",
      },
    ],
  },
  enquiry: {
    heading: "Enquiry Form",
    text: "Planning to apply from Uttar Pradesh? Please provide your contact information and we will reach out to you via phone to discuss dates, fees and scholarships.",
  },
};
