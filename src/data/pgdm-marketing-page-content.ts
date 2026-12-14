// /programs/pgdm-marketing body content from "PGDM (Marketing) Body Content -
// fostiima.docx", in the document's wording, headings and order. This is the
// page's whole body: the earlier template copy ("Specialization" label,
// "Interested in PGDM (Marketing)?" box) is no longer shown on this page.
//
// Kept from the existing page because the document says so: the opening
// overview sentence and the ten-item specialization list (both read from
// src/data/programs.ts, which other pages also use).
//
// Not included (the document leaves them to a separate "blueprint" that was
// not supplied, marks them for Fostiima to add, or asks for a check first):
// - "What You Will Learn in a PGDM in Marketing Management" ("Align every row
//   with the approved syllabus before publishing")
// - The term-by-term subject list ("[Fostiima to add its approved term-by-term
//   subject list …]")
// - Career Paths opening sentence and the "Marketing Roles by Function" role
//   table (from the blueprint)
// - Placement figures ("[Fostiima to publish for the latest batch: …]")
// - PGDM vs MBA opening sentence and comparison table (from the blueprint)
// - Eligibility lead sentence and norms table (from the blueprint)
// - Which entrance exams Fostiima accepts ("[Fostiima to mark the exams it
//   accepts.]")
// - The five admission steps (from the blueprint)
// - Campus address, office hours and metro points (from the blueprint)
// - The twelve blueprint FAQs (only the document's seven are shown)
// The document's editing notes to the writer are not page copy and are not
// shown either.

import type { DataTable, RichText } from "@/data/program-content-types";

/** Hero: H1, the line under it and the description. */
export const MKT_HERO = {
  // The document has "Management : 2-Year"; the space before the colon is
  // dropped.
  heading: "PGDM in Marketing Management: 2-Year Full-Time PGDM Course at Fostiima",
  category: "AICTE Approved",
  duration: "2 Year Full-Time Program",
  description:
    "A management program focused on developing expertise in marketing, customer understanding, brand management, digital marketing and strategic decision-making. Fostiima's PGDM in Marketing Management is an AICTE-approved, two-year, full-time program at Dwarka Sector 9, New Delhi, with ten marketing specializations to choose from.",
};

export const MKT_OVERVIEW = {
  heading: "Build Your Future with PGDM (Marketing)",
  // Shown after the existing opening sentence (programs.ts overview).
  text: [
    "That focus follows the money. WPP Media's February 2026 forecast put India's advertising market at ₹2,01,891 crore for 2026, up 9.7%, with digital formats taking 68.1% of revenue; its mid-year update trimmed growth to 8.8% (source: ",
    { text: "WPP Media", href: "https://www.wppmedia.com/news/wpp-media-india-tyny-report" },
    "). Someone has to plan, measure and defend that spend, and a PGDM in Marketing Management trains people to do it.",
  ] satisfies RichText,
  whoShouldApply: {
    heading: "Who Should Apply for a PGDM in Marketing",
    text: "Applicants come from very different degrees, and each background has a natural starting point.",
    items: [
      [{ text: "BBA or BCom:", bold: true }, " usually start in brand, sales or research trainee roles; add data skills through Marketing Analytics."],
      [{ text: "BTech or BE:", bold: true }, " product marketing, growth and analytics-led roles; pair technical fluency with consumer research."],
      [{ text: "BA or BSc in psychology, economics or statistics:", bold: true }, " consumer insights, research and CRM; Neuroscience & Consumer Behavior suits this profile."],
      [{ text: "Mass communication, design or humanities:", bold: true }, " communication, content and brand roles; add pricing, finance and channel basics."],
      [{ text: "Two to four years in sales or operations:", bold: true }, " brand, category or key account roles; a full-time program means a study break."],
    ] satisfies RichText[],
  },
};

export const MKT_SPECIALIZATION = {
  // The existing ten-item list (programs.ts) is shown directly under this.
  heading: "Marketing Specialization in PGDM Marketing",
  atAGlance: {
    heading: "Marketing Specialisations at a Glance",
    text: "Each specialisation trains for a different kind of decision.",
    table: {
      headers: ["Specialisation", "A decision you will practise", "Terms to know"],
      rows: [
        ["Integrated Marketing Communication", "Splitting one launch budget across TV, digital, PR and in-store", "Reach, frequency, share of voice, media mix"],
        ["Product & Brand Management", "Extending a brand or launching a new one", "Brand equity, portfolio, price-pack architecture"],
        ["Business Marketing & Sales", "Writing an account plan for a buyer with six decision makers", "Buying centre, pipeline, key account"],
        ["Rural Marketing", "Choosing a pack size and distribution route for a village market", "Sachet pricing, distribution reach, haat, last mile"],
        ["Customer Relationship Management", "Deciding which customers to retain, win back or let go", "Churn, customer lifetime value, RFM segmentation"],
        ["Neuroscience & Consumer Behavior", "Testing why shoppers ignore a shelf display", "Attention, implicit attitudes, choice architecture"],
        ["Retail Marketing", "Planning range, price and promotion for one category", "Category management, planogram, footfall, conversion"],
        ["Services Marketing", "Finding where customers drop off in a service journey", "Service gap, moments of truth, service blueprint"],
        ["Marketing Analytics", "Judging which campaign actually caused a sales lift", "Attribution, A/B test, regression, cohort analysis"],
        ["International Marketing", "Adapting a product and message for a new country", "Entry mode, localisation, export pricing, Incoterms"],
      ],
    } satisfies DataTable,
    signals: {
      leadIn: "Market signals behind the list",
      items: [
        "Rural India had 488 million of India's 886 million active internet users in 2024, or 55% of the total, according to the IAMAI-Kantar Internet in India 2024 report. Rural marketing is now a digital and distribution problem, not only a field-sales one.",
        "About 98% of Indian internet users, roughly 870 million people, accessed content in Indic languages in 2024 (same report, as reported by Business Standard), so local-language communication is the default route to reach.",
        "WPP Media's mid-year 2026 update expects retail media advertising to grow about 30% in 2026, the fastest-growing segment of Indian advertising, which raises demand for retail and category skills.",
      ],
    },
  },
  choose: {
    heading: "How to Choose Your Marketing Specialisation",
    text: "Four tests work better than a general interest in \"marketing\".",
    items: [
      [{ text: "Numbers test.", bold: true }, " If you enjoy building a spreadsheet to settle an argument, start with Marketing Analytics or Customer Relationship Management."],
      [{ text: "Daily-work test.", bold: true }, " Decide whether you want your day spent with buyers and retailers (Rural, Retail, Business Marketing & Sales) or with brand and communication teams (Integrated Marketing Communication, Product & Brand Management)."],
      [{ text: "Job-post test.", bold: true }, " Read ten entry-level job posts for roles you want and count which skills repeat; choose the specialisation that teaches those."],
      [{ text: "Evidence test.", bold: true }, " Ask to see last year's project titles for the specialisation. Real client briefs signal depth; generic assignments do not."],
    ] satisfies RichText[],
    closing: "The most common mistake is picking the fashionable label, such as digital or AI, over the role that fits how you work.",
  },
  neuroscience: {
    heading: "What Neuroscience & Consumer Behavior Adds to a Marketing Career",
    text: "Consumer neuroscience applies methods from psychology and neuroscience to study how people notice, feel and decide. Five methods appear most often.",
    items: [
      [{ text: "Eye tracking:", bold: true }, " records where and for how long gaze rests; used for shelf, packaging and web page layout."],
      [{ text: "Facial coding:", bold: true }, " reads expressions frame by frame; used for ad pre-testing."],
      [{ text: "EEG:", bold: true }, " records electrical activity at the scalp; used to gauge attention and engagement during a video."],
      [{ text: "Skin conductance:", bold: true }, " measures arousal in the sweat response; used for emotional intensity of a scene."],
      [{ text: "Implicit association test:", bold: true }, " times how fast people pair concepts; used for brand attitudes people do not state aloud."],
    ] satisfies RichText[],
    closing:
      "These signals show that something happened, not why. Brain activity cannot be read as \"wants to buy\", samples are usually small, and results work best next to surveys and sales data. A good graduate knows when these tools are worth their cost and when a short interview does the job.",
  },
};

export const MKT_CURRICULUM = {
  heading: "PGDM in Marketing Management Curriculum and Learning Approach",
  text: "A PGDM in Marketing Management is built in three layers that run side by side.",
  layers: [
    [{ text: "Foundation:", bold: true }, " accounting, economics, statistics, organisational behaviour, operations and core marketing; assessed through written exams and case analyses."],
    [{ text: "Specialisation:", bold: true }, " marketing electives in the chosen specialisation; assessed through projects, simulations and presentations."],
    [{ text: "Application:", bold: true }, " summer internship, live projects and a final-year project; assessed through reports, viva and employer feedback."],
  ] satisfies RichText[],
  checks: {
    leadIn: "Five checks for any PGDM curriculum",
    items: [
      "The syllabus was revised in the last twelve months.",
      "At least one analytics tool is taught hands-on, not only described.",
      "Students work on a live brief from a real company, with a named supervisor.",
      "The internship falls before final placements, so the report can inform interviews.",
      "Faculty include people who have run budgets or sales targets, not only researchers.",
    ],
  },
  skills: {
    heading: "Skills and Tools You Build",
    text: "Tools change faster than concepts, so learn the category and one or two products in it.",
    items: [
      [{ text: "Spreadsheets and dashboards:", bold: true }, " Excel, Google Sheets, Power BI, Tableau."],
      [{ text: "Analytics and paid media:", bold: true }, " Google Analytics 4, Looker Studio, Google Ads, Meta Ads Manager."],
      [{ text: "Customer data and research:", bold: true }, " HubSpot, Zoho CRM, Salesforce, Google Forms, Qualtrics."],
      [{ text: "Search visibility:", bold: true }, " Google Search Console, Semrush."],
      [{ text: "Content and design:", bold: true }, " Canva, Adobe Express."],
    ] satisfies RichText[],
    promotions: {
      leadIn: "Skills that decide promotions after the first job",
      items: [
        "Structured writing: a one-page brief that a busy manager can approve in two minutes.",
        "Presenting to a sceptical audience, usually finance or sales.",
        "Negotiating with agencies and media sellers.",
        "Reading a profit statement well enough to defend a marketing budget.",
      ],
    },
  },
};

export const MKT_CAREERS = {
  heading: "Career Paths After a PGDM in Marketing",
  text: "Marketing careers grow by ownership: first tasks, then budgets, then a profit line. Titles and timelines vary by company, so treat the years as indicative.",
  ladder: [
    [{ text: "Entry, first two years:", bold: true }, " management trainee, brand executive, performance marketer, CRM executive or sales officer. You carry out plans and learn one function in depth."],
    [{ text: "Mid, about 3 to 7 years:", bold: true }, " brand manager, product marketing manager, growth manager or category manager. You own a budget and a target."],
    [{ text: "Senior, about 8 to 12 years:", bold: true }, " senior brand manager, business unit marketing head or regional sales head. You own a profit line and a team."],
    [{ text: "Leadership:", bold: true }, " marketing director or chief marketing officer. You set strategy and answer to the CEO."],
  ] satisfies RichText[],
  roles: {
    heading: "Marketing Roles by Function",
    functions: [
      {
        heading: "Brand and Product Marketing",
        text: "This function owns awareness, market share and penetration. A first-year brand executive reads sales and share data weekly, briefs the agency on creative, and checks whether a campaign moved consideration rather than reach alone.",
      },
      {
        heading: "Digital and Performance Marketing",
        text: "This function owns cost per acquisition, return on ad spend and conversion rate. Budgets shift between search, social and email each week, and every shift needs a test behind it, not an opinion.",
      },
      {
        heading: "Research, Analytics and CRM",
        text: "These three roles share customer data and ask different questions of it. Research explains why people behave as they do, CRM acts on that knowledge, and analytics checks whether the action worked.",
      },
      {
        heading: "Sales, Retail and Rural Marketing",
        text: "These roles own distribution reach, shelf availability and sell-through. In many categories a product missing from the shop loses to a weaker one that is present, which is why these roles carry profit responsibility early.",
      },
    ],
  },
  placements: {
    heading: "Internships and Placements at Fostiima",
    text: [
      "Recruiters and offers for the latest batch are on the ",
      { text: "Final Placements", href: "/placement/final-placements" },
      " page.",
    ] satisfies RichText,
    claims: {
      leadIn: "How to read any placement claim",
      items: [
        "Median package tells you what a typical student received; the highest package tells you what one student received.",
        "Ask for placed students out of eligible students, not out of those who registered.",
        "Check the batch year; a figure without one cannot be compared.",
        "Check whether the role is in marketing, in sales or outside both.",
        "Ask how many internships converted into job offers.",
      ],
    },
  },
};

export const MKT_VS_MBA = {
  heading: "PGDM in Marketing vs MBA in Marketing",
  text: "In most private-sector marketing hiring, recruiters weigh the institute's reputation, your internships and your interview more than the label. The label matters mainly for higher study and for eligibility rules written around degrees.",
  equivalence: {
    heading: "AICTE Approval and AIU MBA Equivalence Explained",
    paragraphs: [
      ["Two bodies do two different jobs. AICTE approves an institute to run a PGDM. The Association of Indian Universities (AIU) decides whether a two-year, full-time PGDM is treated as equal to an MBA for admission to higher studies. UGC does not regulate diplomas from autonomous institutes, which is why parity runs through AIU."],
      ["AIU's published conditions include that the programme is two years and full-time, is accredited by the National Board of Accreditation (NBA), and has seen at least two batches pass out. One consequence: a newly launched PGDM cannot hold equivalence in its first years."],
      [
        "Equivalence also has an end date. An AIU letter issued in January 2026 to a Pune institute covers 1 January 2026 to 31 December 2028, or until AICTE approval or NBA accreditation lapses, whichever comes first. AIU's own ",
        { text: "list of PGDM institutions", href: "https://aiu.ac.in/wp-content/uploads/docs/2026/06/PGDM_Institution_List_June_2026.pdf" },
        " carries the same warning.",
      ],
    ] satisfies RichText[],
    items: [
      [{ text: "Supports:", bold: true }, " admission to PhD programs and other higher study; confirm with the specific university."],
      [{ text: "Does not change:", bold: true }, " the certificate still reads Postgraduate Diploma in Management."],
      [{ text: "Does not cover:", bold: true }, " part-time, executive or one-year programs, since AIU's list is for two-year full-time PGDMs."],
      [{ text: "Does not carry over:", bold: true }, " from one institute to another, or to batches outside the listed dates."],
    ] satisfies RichText[],
    verify: {
      heading: "How to Verify a PGDM's MBA Equivalence",
      text: "Match each claim you hear to the document that proves it.",
      items: [
        [{ text: "\"Our PGDM is equivalent to an MBA\":", bold: true }, " ask for the AIU letter naming the programme and the dates it covers."],
        [{ text: "\"We are AICTE approved\":", bold: true }, " ask for approval for the academic year of your admission, since approvals are renewed yearly."],
        [{ text: "\"The program is NBA accredited\":", bold: true }, " ask for the NBA certificate for that specific program, with validity dates."],
        [{ text: "\"Our degree is recognised abroad\":", bold: true }, " ask for written confirmation from the foreign university or credential evaluator that it accepts the AIU letter."],
        [{ text: "\"It counts for government jobs\":", bold: true }, " read the recruitment notice's exact wording on \"MBA or equivalent\" and who certifies it."],
      ] satisfies RichText[],
    },
  },
};

export const MKT_ADMISSION = {
  heading: "Eligibility and Admission for PGDM Marketing",
  documents: {
    leadIn: "Documents to keep ready",
    items: [
      "Class 10 and Class 12 marksheets",
      "Graduation marksheets, or a provisional certificate for final-year students",
      "Entrance exam scorecard",
      "Photo identity proof and a passport-size photograph",
      "Category certificate, if you claim a reservation or relaxation",
      "Experience letters, if you have worked",
    ],
  },
  exams: {
    heading: "Entrance Exams Accepted for PGDM Marketing",
    text: "Six national tests are common across Indian PGDM institutes. Dates move each year, so check each test's latest notification.",
    table: {
      headers: ["Exam", "Conducted by", "How often", "Worth knowing"],
      rows: [
        ["CAT", "Indian Institutes of Management", "Once a year, usually in November", "Accepted by many PGDM institutes beyond the IIMs"],
        ["XAT", "XLRI Jamshedpur", "Once a year, usually in January", "Includes a decision-making section"],
        ["CMAT", "National Testing Agency", "Once a year, usually in January", "Accepted across many AICTE-approved institutes"],
        ["MAT", "All India Management Association", "Several sessions a year", "Gives a second chance within the same admission cycle"],
        ["ATMA", "AIMS", "Several sessions a year", "Computer-based, useful for late applicants"],
        ["GMAT", "GMAC", "Year-round", "Often chosen by candidates who also apply abroad"],
      ],
    } satisfies DataTable,
    closing: "Whichever you take, check how long the scorecard stays valid, because the window differs by exam and by institute.",
  },
  process: {
    heading: "Admission Process, Step by Step",
    leadIn: "Preparing for the group discussion and personal interview",
    items: [
      "Read one marketing case a week, such as a brand launch, price cut or product recall, and form a view you can defend.",
      "Know three brands well: how each is positioned, who competes with it and one weakness.",
      "Practise explaining a campaign you liked in 90 seconds.",
      "Prepare for questions such as \"Why marketing and not finance?\", \"Which brand would you rebrand and how?\", \"How is marketing different from sales?\" and \"How would you measure this campaign?\"",
      "Bring one real example of persuading someone or selling something, even from college.",
    ],
  },
};

export const MKT_CAMPUS = {
  heading: "Studying PGDM Marketing in Delhi NCR: The Dwarka Campus",
  text: "The NCR spreads its marketing employers across four clusters, so an internship rarely needs a move.",
  clusters: [
    [{ text: "Delhi:", bold: true }, " advertising and PR agencies, media houses, start-ups and public-sector organisations; good for agency internships and communication projects."],
    [{ text: "Gurugram:", bold: true }, " corporate and regional offices of consumer, technology, consulting and financial firms; brand, sales and analytics roles inside large companies."],
    [{ text: "Noida and Greater Noida:", bold: true }, " broadcast, media production, electronics and technology firms; content, media and B2B marketing exposure."],
    [{ text: "Dwarka and west Delhi:", bold: true }, " retail, hospitality and aviation businesses around the airport belt; retail and services marketing projects close to campus."],
  ] satisfies RichText[],
  expressway: "The Dwarka Expressway, opened in 2024, connects Dwarka with Gurugram by road, which shortens the trip to the largest corporate cluster.",
  questions: {
    leadIn: "Five questions to ask any Delhi NCR campus before you join",
    items: [
      "How long does the commute take at peak hours, from where you plan to stay?",
      "Which weeks of the year are free for internships, and do they match recruiters' hiring windows?",
      "How many live projects does each student complete, and with which kinds of company?",
      "Which employers do the alumni of this specialization work for today?",
      "What housing is available nearby, and at what cost?",
    ],
  },
  lifeAt: [
    "See campus life on the ",
    { text: "Life at FOSTIIMA", href: "/life-at-fostiima" },
    " page.",
  ] satisfies RichText,
};

export const MKT_2027 = {
  heading: "Marketing in 2027: What Every PGDM Marketing Student Should Know",
  text: "Three shifts change the job a marketing graduate walks into.",
  shifts: [
    [{ text: "Search turns into answers:", bold: true }, " buyers read an AI summary before they click, so answer-first content and brand consistency matter."],
    [{ text: "Personal data carries legal weight:", bold: true }, " consent, retention and breach duties now have penalties, so consent design and data hygiene matter."],
    [{ text: "Ad claims are policed closely:", bold: true }, " regulators and ASCI act on misleading and undisclosed ads, so claim substantiation and disclosure habits matter."],
  ] satisfies RichText[],
  ai: {
    heading: "AI Tools and Generative Search",
    text: [
      "Search is a large and still-growing ad channel in India. WPP Media's mid-year 2026 update puts search-led \"intelligence\" ad revenue near ₹22,200 crore, growing 9%, and notes that Google's AI Overviews are already live (",
      { text: "exchange4media", href: "https://www.exchange4media.com/advertising-news/indias-ad-market-to-touch-rs-2-lakh-cr-in-2026-wpp-155485.html" },
      "). When an answer engine summarises before it links, brands compete to be the source it summarises.",
    ] satisfies RichText,
    items: [
      "Write pages that open with the direct answer, then support it with a table or list.",
      "Keep facts identical across your website, profiles and listings, because inconsistent facts weaken trust.",
      "Check quarterly how AI assistants describe your brand and correct the sources they draw on.",
      "Treat AI-drafted copy as a first draft: verify every figure and claim before it is published.",
    ],
  },
  dpdp: {
    heading: "Customer Data and India's DPDP Act",
    text: "The Digital Personal Data Protection Rules, 2025 were notified on 13 November 2025 and switch on in stages.",
    stages: [
      [{ text: "13 November 2025:", bold: true }, " rules notified and the Data Protection Board established."],
      [{ text: "13 November 2026:", bold: true }, " registration and duties of consent managers, already in force."],
      [{ text: "13 May 2027:", bold: true }, " notice, consent, security safeguards, breach reporting, erasure and children's data duties."],
    ] satisfies RichText[],
    penalties: [
      "Penalties are set in the Act: up to ₹250 crore for failing to maintain reasonable security safeguards, up to ₹200 crore each for failing to report a breach and for breaching children's data obligations, and up to ₹50 crore for other violations (",
      { text: "PIB", href: "https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf" },
      ").",
    ] satisfies RichText,
    changesLeadIn: "What changes for marketers:",
    changes: [
      "Ask for consent for each purpose, in plain language, and make withdrawal as easy as giving it.",
      "Delete or stop using data once its purpose ends, instead of keeping every lead forever.",
      "Put data duties into agency and vendor contracts, because the brand stays accountable.",
      "Treat anyone under 18 differently: the Act requires verifiable parental consent and restricts tracking and targeted advertising aimed at children.",
    ],
  },
  claims: {
    heading: "Advertising Claims and Influencer Disclosure",
    paragraphs: [
      [
        "Two regimes apply. The Central Consumer Protection Authority's 2022 guidelines let it fine manufacturers, advertisers and endorsers up to ₹10 lakh for a first misleading advertisement and up to ₹50 lakh for later ones, and they cover surrogate, bait and free-claim advertising (",
        { text: "PIB", href: "https://pib.gov.in/PressReleasePage.aspx?PRID=1832906" },
        "). ASCI's self-regulatory code runs alongside.",
      ],
      [
        "The scale of enforcement is large. ASCI reviewed 11,581 cases in 2025-26, up 21% on the year (",
        { text: "ASCI press release", href: "https://www.ascionline.in/wp-content/uploads/2026/05/annual-complaints-report-2026.pdf" },
        "). In its April to September 2025 half-year, digital media made up 97% of violations and 76% of the top digital stars it reviewed had failed to disclose paid collaborations (",
        { text: "BestMediaInfo", href: "https://bestmediainfo.com/insights/digital-ads-account-for-97-of-violations-in-ascis-half-yearly-complaints-report-202526-10646901" },
        ").",
      ],
    ] satisfies RichText[],
    items: [
      "Keep a substantiation file for every claim before a campaign goes live.",
      "Label paid posts at the moment of posting, inside the post itself.",
      "Do not bury disclosure among hashtags; ASCI's 2024-25 review found 43.2% of flagged influencer posts did exactly that, and another 56.8% carried no label at all.",
      "Brief influencers in writing on what they may and may not claim.",
    ],
  },
};

export const MKT_FAQS = {
  heading: "PGDM in Marketing Management: Frequently Asked Questions",
  items: [
    {
      question: "Is a PGDM in Marketing worth it?",
      answer: "It is worth it when three things hold: the program is AICTE-approved and ideally holds AIU equivalence, it gives you real internships and live projects, and its placement figures are published with batch years. Compare the total fee with the median package, not the highest one, before you decide.",
    },
    {
      question: "What is the scope of a PGDM in Marketing in India?",
      answer: "Scope is wide because every consumer-facing business needs marketing. Spending is shifting toward digital, retail media and AI-led channels, so performance marketing, analytics, CRM and category roles are expanding, while brand and sales roles remain core entry routes. Your specialization decides which door opens first.",
    },
    {
      question: "What is the difference between marketing management and digital marketing?",
      answer: "Marketing management covers the whole function: research, product, pricing, distribution, branding, sales and communication. Digital marketing is one part of it, focused on online channels such as search, social, email and content. A PGDM in Marketing Management teaches the whole function and usually adds digital skills as one layer.",
    },
    {
      question: "Should I choose a PGDM in Marketing or a PGDM in Finance?",
      answer: "Choose marketing if you enjoy customers, brands and persuasion checked by data. Choose finance if you prefer valuation, risk and numbers-first decisions. Both accept graduates from any discipline. Work through one case from each field before you decide, and notice which one you finish without being asked.",
    },
    {
      question: "Is a PGDM in Marketing valid for a PhD or government jobs?",
      answer: "For a PhD, yes, when the PGDM is a two-year, full-time program holding AIU equivalence for your batch years; check AIU's published list. For government jobs the recruitment notice decides, because some accept \"MBA or equivalent\" and others ask for a university degree. Read the notice and keep your AIU letter ready.",
    },
    {
      question: "What should I do during the two years to get a good marketing job?",
      answer: "Build a portfolio: two live projects with measurable results, one internship report, one analytics tool project, and a campaign plan you can present in five minutes. Meet alumni in your target role each term, and write about your projects publicly so recruiters can see how you think.",
    },
    {
      question: "What is neuromarketing, and is it a career?",
      answer: "Neuromarketing applies neuroscience and psychology methods, such as eye tracking and EEG, to study how people respond to ads, packs and websites. It is a niche, research-led path found in insights teams and research agencies. Most graduates use its findings alongside surveys and sales data rather than running lab studies every day.",
    },
  ],
};
