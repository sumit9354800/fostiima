// /programs page copy from the client's "PGDM Programmes Page – SEO Content &
// Replacement Guide", as written. The seven programme cards are not part of
// it: they come from src/data/programs.ts.

export const PROGRAMS_BANNER = {
  heading: "PGDM Courses in Delhi: Programmes & Specialisations",
  text: "Choose from PGDM courses in Delhi NCR that fit your goals. Each programme page covers the curriculum, semester structure and specialisation subjects.",
} as const;

/** Between the banner and the programme cards. */
export const PROGRAMS_INTRO = {
  heading: "Explore PGDM Courses in Delhi NCR at FOSTIIMA",
  text: "FOSTIIMA Business School in Dwarka, New Delhi offers a range of PGDM courses in Delhi, from the core two-year PGDM to focused programmes in Marketing, Finance, HR and Business Analytics. You can also explore specialisations in International Business and in AI, Analytics & Operations. Pick the course that matches your career plan and click “View Programme” to see the full curriculum.",
} as const;

/** After the programme cards. */
export const PROGRAMS_DUAL_SPECIALIZATION = {
  heading: "PGDM Dual Specialization at FOSTIIMA",
  text: "A PGDM dual specialization lets you build strength in two functional areas instead of one. With specialisations in Marketing, Finance, HR, Business Analytics, International Business and AI, Analytics & Operations, you can shape a profile that matches the way today’s employers hire.",
  benefitsHeading: "Benefits of a dual specialization",
  benefits: [
    "Apply for more job roles across industries",
    "Stand out with a balanced, cross-functional profile",
    "Stay flexible as business needs and job trends change",
    "Build the all-round thinking needed for leadership roles",
  ],
} as const;

/** After the Dual Specialization section. */
export const PROGRAMS_HOW_TO_CHOOSE = {
  heading: "How to Choose the Right PGDM Course in Delhi",
  text: "Start with the kind of work you want to do after your PGDM:",
  items: [
    "Marketing: brand management, digital marketing and customer insight roles",
    "Finance: financial management, analysis and strategic decision-making",
    "HR: human capital, employee relations and organisational development",
    "Business Analytics and AI, Analytics & Operations: data-driven decision-making and predictive insights",
    "International Business: global trade, foreign exchange and logistics",
  ],
} as const;

export const PROGRAMS_WHY_CHOOSE = {
  heading: "Why Choose FOSTIIMA for PGDM Courses in Delhi NCR?",
  text: "FOSTIIMA keeps your PGDM practical, skill-based and easy to access from across NCR.",
  items: [
    "AICTE-approved, two-year full-time PGDM",
    "Industry-focused subjects such as Business Analytics, Tableau and Power BI, Digital Marketing and Advanced Excel",
    "Aptitude building and soft skills training in every semester",
    "Case-based learning and business simulation models",
    "Well-connected campus in Dwarka Sector 9, New Delhi",
  ],
} as const;

/** Last section before the footer. */
export const PROGRAMS_FAQS = {
  heading: "Frequently Asked Questions about PGDM Courses in Delhi",
  items: [
    {
      question: "Which PGDM courses are available at FOSTIIMA?",
      answer:
        "FOSTIIMA offers PGDM, PGDM (Marketing), PGDM (Finance), PGDM (HR) and PGDM (Business Analytics). It also offers specialisations in International Business and in AI, Analytics & Operations.",
    },
    {
      question: "What is a PGDM dual specialization?",
      answer:
        "It means studying two specialisations together, such as Marketing and Finance, so you gain strength in two areas and have more career choices.",
    },
    {
      question: "Which specialisations can I combine in a PGDM dual specialization?",
      answer:
        "FOSTIIMA offers Marketing, Finance, HR, Business Analytics, International Business and AI, Analytics & Operations. Please contact the admissions team for the combinations available.",
    },
    {
      question: "Are the PGDM courses in Delhi NCR at FOSTIIMA AICTE approved?",
      answer: "Yes. FOSTIIMA’s PGDM program is AICTE approved.",
    },
    {
      question: "What is the duration of the PGDM course?",
      answer: "The PGDM is a two-year, full-time program.",
    },
    {
      question: "What is the difference between PGDM and MBA?",
      answer:
        "An MBA is awarded by a university, while a PGDM is offered by an autonomous institute. PGDM curricula can be updated more often to match industry needs. Both are two-year management programs.",
    },
    {
      question: "How can I apply for a PGDM course in Delhi?",
      answer:
        "Visit the Admissions page or contact the team at admissions@fostiima.org or +91-76783 91245 for eligibility details and the application process.",
    },
  ],
} as const;
