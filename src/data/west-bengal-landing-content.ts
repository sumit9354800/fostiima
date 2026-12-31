import { STATE_EYEBROWS } from "@/components/state-landing/eyebrows";
import type { CtaButton, StateLandingContent } from "@/components/state-landing/types";

// Content for /pgdm-colleges-in-delhi-ncr-for-west-bengal-students (local-only:
// src/config/local-only-routes.ts).
//
// Source of truth: the West Bengal page content supplied on 30 Dec 2026. Every
// string below is copied from that document as written, in its order,
// including its spelling, punctuation, numbers and claims. Do not reword it
// here; change the document and copy the text again. No text from the other
// state pages is used.
//
// Differences from the document (approved approach on 30 Dec 2026: fix
// malformed text from the site's own data and list each change for the client
// to confirm before the page is published):
//   - Academic scholarship: "Rs. 60% or higher for the entire course …" gives
//     no amount; shown as "Rs. 25,000 for 60% or higher …", the amount in the
//     site's fee data (src/data/fee-structure.ts) and on the other state pages.
//   - Top recruiters: the document lists Asian Paints ten times and ICICI Bank
//     twice; each recruiter is listed once, in the order first given.
//   - Scholarship FAQ: the scrambled answer ("Fostiima offers a Rs. Students
//     who have scored 60% or above will be eligible for 25,000 academic
//     scholarships. 50,000/- Single Mother Concession and Rs. 25,000/- Select
//     Group scholarships for the school. 2.50 lakh to Rs. Incentive of Rs.
//     4.50 lakh …") is rebuilt from the same figures as the fee data: Rs.
//     25,000 academic scholarship, Rs. 50,000 Single Mother Concession, Select
//     Group scholarships of Rs. 2.50 lakh to Rs. 4.50 lakh. The stray "Rs.
//     25,000/- Select Group" and "For the best results" are not shown.
//   - Offer-letter FAQ: "The first instalment of Rs. This amount is due within
//     30 days of registration of 2,50,000." is shown as "The first instalment
//     of Rs. 2,50,000 is due within 30 days of registration." (the fee table's
//     second row).
//
// The document's bracketed buttons ([Check Your Eligibility], [Start Your
// Application], [Get Hostel Details]) are the page's buttons. The document
// gives no hero buttons; the page uses the other state pages' hero buttons
// (Apply Now, Talk to a Counsellor). It gives no placement-report button, so
// the placements section has only its report link.

export const WEST_BENGAL_PATH = "/pgdm-colleges-in-delhi-ncr-for-west-bengal-students";

// Document CTAs, mapped to the site's existing forms (src/lib/open-form.ts), as
// on the other state pages: application → Apply Online; the other requests →
// Request a Call Back.
export const WEST_BENGAL_CTA = {
  applyNow: { label: "Apply Now", form: "apply" },
  talkToCounsellor: { label: "Talk to a Counsellor", form: "callback" },
  checkEligibility: { label: "Check Your Eligibility", form: "callback" },
  startApplication: { label: "Start Your Application", form: "apply" },
  hostelDetails: { label: "Get Hostel Details", form: "callback" },
} as const satisfies Record<string, CtaButton>;

const CAMPUS = "Plot No. HAF-1, Dwarka Sector 9, New Delhi 110077";

const TRAVEL_ROWS = [
  {
    from: "Kolkata (Howrah)",
    route:
      "Howrah–New Delhi Rajdhani Express (12301), followed by Delhi Metro or cab to Dwarka. Alternatively, take a direct flight from Kolkata to Delhi.",
    time: "Around 17 hours 15 minutes by Rajdhani; approximately 2 hours 15–30 minutes flight time, excluding airport procedures and transfers.",
  },
  {
    from: "Siliguri / New Jalpaiguri",
    route:
      "Take the New Jalpaiguri–New Delhi Rajdhani Express (12423), or travel from Bagdogra Airport to Delhi by flight.",
    time: "Around 21 hours 15 minutes by train; approximately 2 hours 15–30 minutes by flight, excluding airport procedures.",
  },
  {
    from: "Durgapur",
    route:
      "Board the Sealdah–New Delhi Rajdhani Express (12313) at Durgapur, or choose another available train to Delhi.",
    time: "Around 16 hours 10 minutes by Rajdhani.",
  },
  {
    from: "Asansol",
    route:
      "Take the Howrah–New Delhi Rajdhani Express (12301) or Sealdah–New Delhi Rajdhani Express (12313), both serving Asansol.",
    time: "Around 15 hours 15–40 minutes by Rajdhani.",
  },
  {
    from: "Other Bengal cities",
    route:
      "Travel to a major railway station such as Howrah, Sealdah or New Jalpaiguri, depending on your location, and take a connecting train to Delhi. Flights from Kolkata or Bagdogra are also options.",
    time: "Depends on the starting city, connecting journey and selected train or flight.",
  },
];

export const WEST_BENGAL_CONTENT: StateLandingContent = {
  key: "west-bengal",
  path: WEST_BENGAL_PATH,
  seo: {
    /**
     * Document "Title tag", as written (55 characters). With the "| FOSTIIMA"
     * suffix it would be 66 characters, over the 65 the state pages allow.
     */
    title: "Best PGDM College in Delhi NCR for West Bengal Students",
    /** Document "Meta description", as written. */
    description:
      "Looking for the best PGDM college in Delhi NCR for West Bengal students? Check fees, approvals, admission procedure and Dwarka Travel. Apply now.",
  },
  eyebrows: STATE_EYEBROWS,
  hero: {
    h1: "Best PGDM College in Delhi NCR for West Bengal Students: Why Look at Fostiima Dwarka?",
    accent: "West Bengal",
    intro:
      "Fostiima Business School, Dwarka, is a PGDM course that can be seriously considered by the students of West Bengal. It provides a two-year, full-time AICTE approved program that was established in 2007 by the alumni of IIM Ahmedabad and takes CAT, XAT, CMAT or its own test FEAT. The Dwarka metro takes 20-25 minutes to reach New Delhi Railway Station. For West Bengal students interested in the best PGDM Colleges in Delhi NCR, this page covers approvals, admission for 2027-29, PGDM fees, PGDM Scholarships, placements, travel from Kolkata, Siliguri and accommodation options.",
    buttons: [WEST_BENGAL_CTA.applyNow, WEST_BENGAL_CTA.talkToCounsellor],
    address: CAMPUS,
  },
  routeMap: {
    cities: TRAVEL_ROWS.map((row) => row.from),
    // Ways of travel named in the document's travel table (train, flight, metro).
    modes: ["Train", "Flight", "Metro"],
    title: "Schematic map of routes from West Bengal cities to FOSTIIMA, Dwarka Sector 9",
    description:
      "From Kolkata (Howrah), Siliguri / New Jalpaiguri, Durgapur, Asansol and other Bengal cities to FOSTIIMA, Dwarka Sector 9, by the train, flight and metro routes in the travel table below.",
  },
  why: {
    heading: "Why Do Students from West Bengal Look at Delhi NCR for PGDM?",
    intro:
      "Kolkata has business schools that are known. If in Delhi, then for a reason! Access is the answer for many families in Bengal: greater company hiring in one area and more diverse industries hiring during the same time period.",
    points: [
      {
        label: "More corporate capital.",
        text: "Delhi, Gurugram and Noida are home to the recruiting of banks, consulting firms, FMCG companies, IT services and start-ups.",
      },
      {
        label: "Industry events on your doorstep.",
        text: "Fostiima conducts Conclaves like Vishwa AI Conclave Summit 2026, arranges Industry Visits etc.",
      },
      {
        label: "A fresh network.",
        text: "The capital region is a two year experience with other students from all over the country.",
      },
      {
        label: "Realistic return trip.",
        text: "Kolkata and Bagdogra have frequent trains and flights to Delhi.",
      },
    ],
  },
  compare: {
    heading: "What Should You Compare Before Deciding?",
    intro:
      "Regardless of the colleges you've narrowed down to, you should ask yourself the following four questions:",
    checks: [
      { label: "Approval:", text: "Check the approval status in AICTE portal." },
      { label: "Full cost:", text: "All payments, travel and living expenses." },
      {
        label: "Placement data:",
        text: "Get the placement report with batch year, average and median packages.",
      },
      {
        label: "Life away from home:",
        text: "Check hostel, PG, food and safety before you commit.",
      },
    ],
    outro: "The following sections provide the answer to each of these in relation to Fostiima.",
    buttons: [WEST_BENGAL_CTA.checkEligibility],
  },
  programme: {
    heading: "What Will You Study in Fostiima's PGDM?",
    intro:
      "The curriculum is benchmarked against the IIMs, and then updated regularly. There are over 35 IIM and IIT Alumni teaching in the institution, contributing in its Management, Teaching and Content development. Fostiima's name stands for \"Friends Of Seventy-Three batch of IIMA\".",
    // "Specializations: Marketing, Finance, Human Resources, AI, Analytics &
    // Operation Management, and International Business". The names link to the
    // existing programme pages (as on the other state pages); the text is unchanged.
    specialisations: {
      label: "Specializations:",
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
        text: "The student can do a dual specialisation (equal weightage)",
      },
      {
        label: "Additional courses:",
        text: "Predictive Analytics, Advanced Excel, Digital Marketing, Big Data Analytics, AI/Prompt Engineering, Block Chain, Power BI/Tableau, Machine Learning, and more. Separate certificates are given to students securing over 75% of the marks.",
      },
      {
        label: "Beyond the classroom:",
        text: "Industry visits, team-building trips and an international exposure trip (last year's batch went to Dubai)",
      },
      { label: "Duration:", text: "Two years, full time" },
      { label: "Campus:", text: CAMPUS },
    ],
    curriculum: {
      before: "See the ",
      link: "Fostiima PGDM programme page",
      after: " for the curriculum.",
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
    heading: "Which Approvals and Entrance Tests Should You Check?",
    intro:
      "Ensure that you have checked the approvals and exam route before applying to any place. This is where Fostiima is at.",
    items: [
      {
        label: "AICTE:",
        // "accreditation page" links to the site's accreditation page.
        text: {
          before: "The PGDM is AICTE recognised. Approval records can be found on the ",
          link: "accreditation page",
          after: ".",
          href: "/awards-accreditation",
        },
      },
      {
        label: "AIU:",
        text: "The PGDM has been approved as an Indian university's MBA degree by AIU.",
      },
      {
        label: "CAT, XAT or CMAT score.",
        text: "The expected cut-off in CAT/XAT is 70 percentile while in CMAT is 85 percentile.",
      },
      {
        label: "FEAT:",
        text: "Fostiima's own Eligibility and Aptitude Test for those who do not have a CAT/XAT/CMAT score for admission. It is followed by a group discussion and personal interview.",
      },
    ],
  },
  admission: {
    heading: "PGDM Admission 2027-29: How Bengal Applicants Apply",
    intro:
      "The procedure is normal for applications from West Bengal and you can apply and interview online.",
    steps: [
      {
        label: "Check eligibility.",
        text: "Bachelor's degree with a CGPA of 50% or more from any degree program of a UGC recognised university. Applications are open for final-year and wait for the results.",
      },
      {
        label: "Apply.",
        text: "Complete the form online, or at the Dwarka campus between 9:00 am and 6:00 pm. The charges for the application form are ₹1,200 which can be paid through Card, Net Banking, UPI, PhonePe or Paytm or by Demand Draft.",
      },
      {
        label: "Shortlisting.",
        text: "Fostiima shortlists on your CAT, XAT, CMAT or FEAT score, and takes into account school and graduation performance and writing ability.",
      },
      {
        label: "Group discussion and interview.",
        text: "Interviews may be face-to-face, Skype or Internet.",
      },
      {
        label: "Offer letter.",
        text: "All the selected candidates will be provided with an Admission Offer Letter.",
      },
      {
        label: "Registration.",
        text: "Pay the Registration Fees of ₹ 75,000 in time as per the time mentioned in the offer letter. First-come, first-served seating will be awarded.",
      },
    ],
    afterSteps: [
      "Special consideration is given to applicants who have two or more years' experience in relevant work, and have additional extra-curricular achievements.",
    ],
    documentsHeading: "Documents to keep ready:",
    documentsIntro: "The application form must be filled in in full with capital letters.",
    documents: [
      "Graduation and school marksheets and certificates (photocopies)",
      "One self-attested passport-size photograph and two extra photographs",
      "Score sheets for the CAT, XAT, CMAT or FEAT",
      "West Bengal domicile or category certificate, if a scholarship needs it",
    ],
    // The document's last bullet in this list, shown under it (as on the other state pages).
    notes: [
      "Dates: Applications for the PGDM 2027-29 batch are open, and seats are offered first-come, first-served, so apply early. For the current last date, email admissions@fostiima.org or call +91-76783 91245.",
    ],
    buttons: [WEST_BENGAL_CTA.startApplication],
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
          // The document gives no amount ("Rs. 60% or higher …"); Rs. 25,000 is the site's fee data. See the header.
          "Academic scholarship: Rs. 25,000 for 60% or higher for the entire course in Class 10, Class 12 and at graduation.",
          "Single Mother Concession: Rs. 50,000",
          "Select Group (PGDM 2027-29): For CAT percentile 75+ and 60%+ throughout. The fee is Rs. 12,75,000, with scholarships from Rs. 2.50 lakh (75 to 80 percentile) to Rs. 4.50 lakh (above 95). There are placement opportunities for Select Group students in the 10 to 25 LPA range.",
        ],
      },
      {
        label: "Loans:",
        text: "Nationalised banks with West Bengal branches provide education loans for the PGDM programmes approved by AICTE. There are no collateral requirements for loans up to ₹4 lakh and there are bank norms for higher loans.",
      },
    ],
  },
  placements: {
    heading: "Placements: What the Numbers Look Like",
    intro: "Check the numbers yourself before you rely on them.",
    figures: [
      { label: "Highest package:", value: "₹30 LPA" },
      { label: "Average package:", value: "₹11.20 LPA" },
      { label: "Median package:", value: "₹11.60 LPA" },
    ],
    highlight: "Average package:",
    recruiters: {
      label: "Top recruiters:",
      // Each recruiter once, in the document's order; see the header.
      text: "Axis Bank, Asian Paints, Decathlon, ICICI Bank, Kotak Mahindra Bank, IDFC First Bank, Wipro, TCS, Zomato, Aditya Birla Group, Nestlé, ITC Hotels, Hero, KPMG, and others.",
    },
    // After the recruiters in the document.
    afterRecruiters: [{ label: "Placement rate:", text: "100%" }],
    // "placement report" links to the Final Placements page, as on the other state pages.
    report: {
      before: "For batch information, refer to the ",
      link: "placement report",
      after: ".",
      href: "/placement/final-placements",
    },
    // The document gives no button in this section.
    buttons: [],
  },
  travel: {
    heading: "How Do You Get to Dwarka from Kolkata and Other Bengal Cities?",
    intro:
      "The distance is the most practical problem for the students of Bengal, so make a plan to visit in advance. Dwarka is connected to the Blue Line and New Delhi Railway Station is approximately 20 to 25 minutes' metro ride away. times are approximate Please verify the live schedules before booking.",
    columns: ["Starting city", "Recommended route", "Approximate journey time"],
    rows: TRAVEL_ROWS,
    nearCampus: {
      text: "The IGI airport metro is approximately 20 minutes by road towards New Delhi railway Station.",
    },
  },
  stay: {
    heading: "Where Will You Live? Dwarka Hostel and PG Ecosystem",
    intro:
      "The preceding pointers refer to the operational aspect of living in Delhi for 2 years away from one’s hometown.",
    options: [
      {
        label: "Start With the Campus Hostel Question",
        text: "Inquire with the college admissions office if the college has hostel accommodation, and if so, what the cost and rules are. If not, you will have to find off campus accommodation in one of the Dwarka sectors. Ideally, have someone go with you to look at the place before you agree to anything.",
      },
      {
        label: "Food",
        text: "Many Bengalis are used to, and prefer, the food they are accustomed to eating at home. When looking at PGs and hostels, find out what is on the mess menu, and if you are permitted to cook your own meals. You should also find out the mealtimes to see if they will work with your class schedule. There are also tiffin services and restaurants in the area to get other meals.",
      },
      {
        label: "Climate",
        text: "Delhi's winters and summers are more severe than Kolkata's. Before you leave home, purchase and pack the appropriate clothing to wear. When you arrive in Delhi, you should also get a fan or cooler, and something to keep you warm in the winter, for your room.",
      },
      {
        label: "Arrive a Few Days Before Orientation",
        text: "Use this time to get a metro card, open a bank account if you need to, and locate the nearest market and clinic to your new home.",
      },
      {
        label: "Get Your Train Ticket",
        text: "Trains to West Bengal fill up fast during the festivals, so buy your ticket as soon as you can. When you get your school calendar, find out the dates of the holidays.",
      },
    ],
    buttons: [WEST_BENGAL_CTA.hostelDetails],
  },
  faq: {
    heading: "West Bengal FAQs: Best PGDM College in Delhi NCR",
    items: [
      {
        id: "west-bengal-no-entrance-score",
        question: "Can I apply if I have no CAT, XAT or CMAT score?",
        answer:
          "Yes, via FEAT, Fostiima's own entrance exam for students who don't have a CAT, XAT, or CMAT score. This will be followed by a group discussion and an interview. You should verify that FEAT is still offered for the 2027-29 academic year, as well as confirm when the exam will take place.",
      },
      {
        id: "west-bengal-online-interview",
        question: "Can I attend the interview online from Kolkata?",
        answer:
          "Yes, you will have a personal, skype/online interview; therefore, if you are from outside Delhi, you do not necessarily have to come to Delhi for your interview. Please check with the Admissions Team as to what type of interview you will be having prior to your scheduled interview date. You can also apply online, or in-person at the Dwarka Campus.",
      },
      {
        id: "west-bengal-fastest-route",
        question: "What is the fastest way to reach Dwarka from Kolkata?",
        answer:
          "Flying takes about 4 hours 20 minutes door to door, which is the quickest mode of transport. Howrah rajdhani takes approximately 17 hrs 15 min to reach New Delhi. The metro train from New Delhi Railway Station to Dwarka will take approximately 20-25 minutes. Please refer to live timetables before booking.",
      },
      {
        id: "west-bengal-scholarships",
        question: "Are there any scholarships for West Bengal students?",
        // Rebuilt from the document's scrambled figures, which match the site's fee data; see the header.
        answer:
          "No scholarship specific to the state of West Bengal. Fostiima offers a Rs. 25,000 academic scholarship to students who have scored 60% or above, a Rs. 50,000/- Single Mother Concession, and Select Group scholarships of Rs. 2.50 lakh to Rs. 4.50 lakh for those who have scored above the CAT/XAT Cut-off Mark.",
      },
      {
        id: "west-bengal-after-offer-letter",
        question: "When do I have to pay after the offer letter?",
        // Second sentence reordered from the document's scrambled one; see the header.
        answer:
          "Pay the Rs. 75,000 registration fee right after the day of his/her offer letter, as mentioned in the offer letter. The first instalment of Rs. 2,50,000 is due within 30 days of registration. Seats are on a first come, first served basis and may be awarded to another candidate if they wish to receive it without paying.",
      },
      {
        id: "west-bengal-best-pgdm-colleges",
        question: "Which are the best PGDM colleges in Delhi NCR for West Bengal students?",
        answer:
          "There is no perfect college for everyone. Research about AICTE approval status and other details of the college like fees, placements, and accommodation. One such place suggested is Fostiima in Dwarka, which features a campus connected to the metro, and a curriculum designed by IIM and IIT alumni. Make a tour to the campus or ask for a virtual tour before making the decision.",
      },
    ],
  },
  enquiry: {
    heading: "Enquiry Form",
    text: "If you are planning to apply from West Bengal then you are in the right place. Submit your contact information and we will contact you regarding dates, fees and scholarships.",
  },
};
