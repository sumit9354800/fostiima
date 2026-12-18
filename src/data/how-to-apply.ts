export type ApplicationRequirement = {
  id: string;
  title: string;
  description: string;
};

export type HowToApplyData = {
  title: string;
  intro: string;

  hero: {
    /** H1, shown as `lead` then `accent` (red), with a space between. */
    lead: string;
    accent: string;
    intro: string;
  };

  requirementsSection: {
    heading: string;
    intro: string;
  };

  applicationRequirements: ApplicationRequirement[];

  submission: {
    title: string;
    paragraphs: string[];
  };

  applicationKit: {
    title: string;
    paragraphs: string[];
  };

  pgdm: {
    title: string;
    paragraphs: string[];
    /** The program line under the heading block: an H3 with its paragraph. */
    programLine: {
      heading: string;
      text: string;
    };
  };

  admissionProcess: {
    title: string;
    intro: string;
    factors: string[];
    cutoff: string;
  };

  workExperience: {
    title: string;
    paragraphs: string[];
  };

  feat: {
    title: string;
    paragraphs: string[];
  };

  faqs: {
    heading: string;
    items: { question: string; answer: string }[];
  };
};

// Page copy from "How to Apply Page – SEO Content & Replacement Guide.docx"
// (14 December 2026), as written. Not published from that document:
// - FAQ 3's placeholder "[Add the actual 2027 batch deadline here.]" (no date
//   is given; the rest of the answer is shown)
// - the conditional work-experience line ("If work experience is part of the
//   criteria, add a line…"), for which the document gives no wording
// The labels and the "Application Requirements" button it says to keep are
// unchanged in the components.

export const howToApplyData: HowToApplyData = {
  title: "Admission Process",

  intro:
    "A complete application needs to include the following documents and information.",

  hero: {
    lead: "MBA Admission in Delhi:",
    accent: "How to Apply to FOSTIIMA Business School",
    intro:
      "Planning your MBA admission in Delhi? FOSTIIMA Business School in Dwarka, New Delhi, offers a two-year, full-time PGDM program for graduates who want to build a career in management. The PGDM admission process involves submitting your application with the required documents, a valid CAT, XAT, CMAT or FEAT score, and a Group Discussion and Personal Interview. Read the steps below before you apply, so that your application is complete and on time.",
  },

  requirementsSection: {
    heading: "Documents Required for MBA Admission in Delhi at FOSTIIMA",
    intro:
      "A complete application needs the four documents listed below. If any one of them is missing, your application may be delayed.",
  },

  applicationRequirements: [
    {
      id: "application-form",
      title: "Application Form",
      description:
        "The Application Form, filled in completely in capital letters.",
    },
    {
      id: "academic-transcripts",
      title: "Academic Transcripts",
      description:
        "Photocopies of your certificates and mark sheets for graduation and school.",
    },
    {
      id: "photographs",
      title: "Passport-Size Photographs",
      description:
        "One self-attested passport-size photograph pasted at the designated spot on the form, along with two extra photographs.",
    },
    {
      id: "entrance-score-sheets",
      title: "Entrance Exam Score Sheets",
      description:
        "Photocopies of the CAT / XAT / CMAT / FEAT Score Sheets.",
    },
  ],

  submission: {
    title: "How to Submit Your Application",
    paragraphs: [
      "Submit the completed Application Form, along with the documents listed above, either in person at the FOSTIIMA campus in Dwarka Sector 9, New Delhi (9:00 am to 6:00 pm), or online.",
    ],
  },

  applicationKit: {
    title: "Application Kit and Fee",
    paragraphs: [
      "If you would like a complete Application Kit, which includes the Prospectus, Information Bulletins and Application Form, you can request one by paying Rs. 1,200. Pay by demand draft in favour of FOSTIIMA Business School, or pay online through the Payment Gateway on the FOSTIIMA website.",
    ],
  },

  pgdm: {
    title: "Post Graduate Diploma in Management (PGDM) at FOSTIIMA",
    paragraphs: [],
    programLine: {
      heading: "Two-Year, Full-Time PGDM Program",
      text: "The PGDM is a two-year, full-time program that prepares graduates for management roles across industries.",
    },
  },

  admissionProcess: {
    title: "PGDM Admission Process in Delhi: Selection Stages",
    intro: "",
    factors: [],
    /** Shown in the yellow box. */
    cutoff:
      "Selection takes place in three stages. First, you submit your application and documents. Second, you are shortlisted on the basis of your CAT, XAT, CMAT or FEAT score. Third, shortlisted candidates appear for a Group Discussion and Personal Interview.",
  },

  workExperience: {
    title: "Admission Criteria: How Applicants Are Evaluated",
    paragraphs: [],
  },

  feat: {
    title: "FEAT: FOSTIIMA Eligibility and Aptitude Test",
    paragraphs: [
      "FEAT is FOSTIIMA’s own admission test for applicants who do not have a CAT, XAT or CMAT score. It is followed by the Group Discussion and Personal Interview.",
    ],
  },

  faqs: {
    heading: "Frequently Asked Questions About MBA Admission in Delhi",
    items: [
      {
        question: "How can I get MBA admission in Delhi at FOSTIIMA Business School?",
        answer:
          "Apply for the two-year PGDM program with the completed Application Form, your academic transcripts, passport-size photographs and a valid CAT, XAT, CMAT or FEAT score. Shortlisted candidates then go through a Group Discussion and Personal Interview before the final selection.",
      },
      {
        question: "Which entrance exams are accepted for MBA admission in Delhi NCR at FOSTIIMA?",
        answer:
          "FOSTIIMA accepts CAT, XAT and CMAT scores for MBA admission in Delhi NCR. If you do not have one of these scores, you can take FEAT, FOSTIIMA’s own Eligibility and Aptitude Test.",
      },
      {
        question: "What is the last date to apply for the PGDM at FOSTIIMA?",
        answer:
          "Seats are limited, so applying early improves your chances. For the current last date to apply, email admissions@fostiima.org or call +91-76783 91245.",
      },
      {
        question: "What is the PGDM admission process in Delhi at FOSTIIMA?",
        answer:
          "The process has three steps. First, submit your application and documents. Second, get shortlisted on the basis of your CAT, XAT, CMAT or FEAT score. Third, appear for the Group Discussion and Personal Interview. The final selection considers leadership potential, academic ability and personal characteristics.",
      },
      {
        question: "How much does the FOSTIIMA Application Kit cost, and how do I pay?",
        answer:
          "The Application Kit, which includes the Prospectus, Information Bulletins and Application Form, costs Rs. 1,200. You can pay by demand draft in favour of FOSTIIMA Business School, or online through the Payment Gateway on the FOSTIIMA website.",
      },
      {
        question: "Can I apply for MBA admission in Delhi online, or do I need to visit the campus?",
        answer:
          "You can do either. Submit your application online with the required documents, or hand it in at the campus in Dwarka Sector 9, New Delhi, between 9:00 am and 6:00 pm.",
      },
    ],
  },
};