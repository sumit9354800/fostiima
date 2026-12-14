export type FeeInstallment = {
  id: string;
  name: string;
  amount: string;
  due: string;
};

export type FeeStructureData = {
  title: string;
  program: string;
  totalFee: string;
  installments: FeeInstallment[];

  selectGroup: {
    totalFee: string;
    placement: string;
    eligibility: string[];
  };

  inclusions: string[];
  cuttingEdgeCourses: string[];
  certificationDetails: string[];

  /** Paragraph above the instalment table. */
  scheduleIntro: string;
  /** Paragraph below the instalment table. */
  scheduleNote: string;
  faqs: {
    heading: string;
    items: {
      question: string;
      answer: string;
      /** A table shown under the answer. */
      table?: { headers: string[]; rows: string[][] };
    }[];
  };
};

// Page copy: "Fee Structure page content copy.docx" (December 2026). The
// existing hero, instalment table, Select Group, inclusions, courses and
// certification text already match the document word for word; the
// document adds the two schedule paragraphs and the FAQs below.
//
// All 10 FAQs are shown as supplied. The writer's "NEW: …" / "END NEW"
// markers are not page text.

export const feeStructureData: FeeStructureData = {
  title: "Fee Structure",

  program: "Total Fee for PGDM Admissions 2027-29",

  totalFee: "Rs. 11,95,000/-",

  installments: [
    {
      id: "registration",
      name: "Registration Fee",
      amount: "Rs. 75,000/-",
      due: "Payable immediately on receipt of Offer Letter",
    },
    {
      id: "first",
      name: "First Installment",
      amount: "Rs. 2,50,000/-",
      due: "Payable within 30 days of Registration",
    },
    {
      id: "second",
      name: "Second Installment",
      amount: "Rs. 3,00,000/-",
      due: "Payable by or before 14.08.2027",
    },
    {
      id: "third",
      name: "Third Installment",
      amount: "Rs. 2,25,000/-",
      due: "Payable on or before 15.01.2028",
    },
    {
      id: "fourth",
      name: "Fourth Installment",
      amount: "Rs. 1,25,000/-",
      due: "Payable on or before 01.04.2028",
    },
    {
      id: "fifth",
      name: "Fifth Installment",
      amount: "Rs. 1,20,000/-",
      due: "Payable on or before 14.06.2028",
    },
    {
      id: "sixth",
      name: "Sixth Installment",
      amount: "Rs. 1,00,000/-",
      due: "Payable on or before 01.08.2028",
    },
    {
      id: "total",
      name: "Total Fee for PGDM Admissions 2027-29",
      amount: "Rs. 11,95,000/-",
      due: "",
    },
  ],

  selectGroup: {
    totalFee: "Rs. 12,75,000/-",

    placement:
      "Committed placement opportunities in the range of Rs.10-25 lacs per annum",

    eligibility: [
      "CAT / XAT Exams: 75 Percentile or more",
      "60% or above throughout 10th, 12th, and Graduation",
    ],
  },

  inclusions: [
    "Included in the fee is a program of TEAM BUILDING & LEADERSHIP CAMP at an exotic location.",

    "Also included in the fee is an INTERNATIONAL EXPOSURE & EDUCATIONAL PROGRAM of 4-5 days with exposure and interaction with the students & faculty of a University or a college in the middle east or far east. All students are advised to get their passport, if they do not hold one already.",
    "Included in the Fee is the cost of Laptop, Books & Study Material.",
  ],

  cuttingEdgeCourses: [
    "Predictive Analytics",
    "Advanced Excel",
    "Digital Marketing",
    "Business Analytics",
    "Big Data Analytics",
    "Artificial Intelligence (AI) + Prompt Engineering",
    "Power BI / Tableau",
    "Fund Accounting",
  ],

  certificationDetails: [
    "These courses are designed to enhance job prospects.",

    "Separate certificates are provided for the advanced study of these courses.",

    "To qualify for a certificate, students must pass the exams with greater than 75% marks",
  ],

  scheduleIntro:
    "Planning your MBA fees in Delhi starts with knowing the full cost upfront. The PGDM fee structure at FOSTIIMA Business School, Dwarka, New Delhi, for the 2027-29 batch is ₹11,95,000 for two years, including the registration fee. The fee is paid in seven instalments, beginning with ₹75,000 when you receive your offer letter, and it covers a laptop, books and study material, a team building and leadership camp, and a 4–5 day international exposure program.",

  scheduleNote:
    "If you are comparing PGDM colleges in Delhi with fee structure details, check the total two-year cost and what it includes, not just the first instalment. At FOSTIIMA, the first two instalments (₹3,25,000) confirm your seat, about 71% of the fee is due by 15 January 2028, and the rest is spread over three smaller payments in 2028. FOSTIIMA’s two-year full-time PGDM is AICTE approved, and its 2023–25 batch averaged placements above ₹11.20 lakh per annum. For candidates with high CAT or XAT scores, the Select Group fee structure is explained below.",

  faqs: {
    heading: "FAQs on MBA Fees in Delhi and PGDM Fee Structure",
    items: [
      {
        question: "What are the MBA fees in Delhi at FOSTIIMA?",
        answer:
          "The total fee for FOSTIIMA’s two-year, full-time PGDM in Dwarka, New Delhi is ₹11,95,000 for the 2027-29 batch, including the registration fee. The Select Group track costs ₹12,75,000.",
      },
      {
        question: "How is the PGDM fee paid?",
        answer:
          "After selection, you receive an offer letter and pay the ₹75,000 registration fee immediately to secure your seat. The remaining fee is paid in six instalments with fixed deadlines, the last one due on 01.08.2028, as shown in the PGDM fee structure table above.",
      },
      {
        question: "What is included in the PGDM fee?",
        answer:
          "The fee includes a laptop, books and study material, a team building and leadership camp, and a 4–5 day international exposure and educational program in the Middle East or Far East.",
      },
      {
        question: "Does FOSTIIMA offer scholarships on the PGDM fee?",
        answer:
          "Yes. Students with 60% or above throughout Class 10, Class 12 and graduation are eligible for an academic scholarship of ₹25,000. Select Group students can receive higher scholarships based on their CAT/XAT percentile:",
        table: {
          headers: ["CAT/XAT percentile", "Scholarship"],
          rows: [
            ["75–80", "₹2.50 lakh"],
            ["80–85", "₹3 lakh"],
            ["85–90", "₹3.50 lakh"],
            ["90–95", "₹4 lakh"],
            ["Above 95", "₹4.50 lakh"],
          ],
        },
      },
      {
        question: "What is the FOSTIIMA Select Group and who is eligible?",
        answer:
          "The Select Group is a track for students with strong CAT/XAT scores. It offers scholarships of up to ₹4.50 lakh, certification courses, personalised coaching and mentoring, and committed placement opportunities of ₹10–25 LPA. You need a CAT or XAT score of 75 percentile or above and 60% or above throughout Class 10, Class 12 and graduation.",
      },
      {
        question: "What is the eligibility and application fee for the FOSTIIMA PGDM?",
        answer:
          "You need a bachelor’s degree in any UGC-recognised discipline with at least 50% marks or equivalent CGPA; final-year students can also apply. The application fee is ₹1,200, payable by credit card, debit card, net banking or UPI.",
      },
      {
        question: "Which entrance exams are accepted, and what is the expected cutoff?",
        answer:
          "FOSTIIMA accepts CAT, XAT and CMAT scores. The expected cutoff is 70 percentile for CAT/XAT and 85 percentile for CMAT. Selection also considers academic performance, writing ability, Group Discussion and Personal Interview, so admission is not based on the entrance score alone.",
      },
      {
        question: "Is a PGDM equivalent to an MBA?",
        answer:
          "An MBA is a degree awarded by a university, while a PGDM is a diploma offered by an autonomous institute that can update its curriculum more often. FOSTIIMA’s PGDM is AICTE approved, accredited by the NBA, and recognised by AIU as equivalent to an MBA of Indian universities. When comparing PGDM colleges in Delhi with fee structure details, check these approvals alongside the fee.",
      },
      {
        question: "What is the return on the PGDM fee in placements?",
        answer:
          "For the latest reported batch, the average package was ₹11.15 LPA, the median ₹11.60 LPA and the highest ₹30 LPA. FOSTIIMA reports 100% placements, supported by a placement cell headed by an IIM Ahmedabad alumnus.",
      },
      {
        question: "Can I get an education loan, and what if my loan is delayed?",
        answer:
          "Yes. The admissions team guides students on education-loan options, documentation and the process. If your loan disbursement is delayed, inform the admissions or accounts team as soon as possible so they can advise you on the fee-payment timeline.",
      },
    ],
  },
};
