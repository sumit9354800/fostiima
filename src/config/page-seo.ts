import type { PageSeo } from "@/lib/seo";

// Client-supplied SEO metadata from "Meta Data - Fostiima.xlsx" (Sheet1),
// updated for 21 URLs from the client's November 2026 SEO sheet (title,
// description, keywords, OG title and OG description, used exactly as given).
// Keys are page paths; R<n> is the spreadsheet row. Values are used exactly
// as given (applied by withPageSeo() in src/lib/seo.ts). Blog posts listed
// here override their CMS metadata; other posts keep the CMS values.
// All 34 rows are applied, including the client-approved NBA (R9) and MBA
// wording (R2, R16, R30, R31). Only metadata is set here; the pages' visible
// content and documents are unchanged.
export const PAGE_SEO: Readonly<Record<string, PageSeo>> = {
  "/": {
    // SEO sheet (November 2026), row 1. Primary keyword: mba colleges in delhi ncr
    title: "Looking for MBA colleges in Delhi NCR? Study at Fostiima",
    description: "Fostiima in Dwarka is one of the MBA colleges in Delhi NCR offering an AICTE-approved PGDM with IIM alumni faculty. Apply now.",
    keywords: "mba colleges in delhi ncr, fostiima delhi, mba institute in delhi, mba in delhi ncr, mba colleges in dwarka delhi",
    ogTitle: "Looking for MBA Colleges in Delhi NCR? Study at Fostiima",
    ogDescription: "One of the MBA colleges in Delhi NCR founded by IIM-A alumni, Fostiima pairs an AICTE-approved PGDM with industry exposure.",
  },
  "/about-us": {
    // R3
    title: "About Fostiima | Business School in Delhi",
    description: "Learn about Fostiima Business School in Delhi: our vision, leadership, faculty and approach to PGDM management education.",
    keywords: "about Fostiima, Fostiima Business School, business school in Delhi, PGDM college Delhi",
    ogTitle: "About Fostiima Business School, Delhi",
    ogDescription: "Know Fostiima Business School: its story, people and PGDM-focused approach to management education in Delhi.",
  },
  "/academics": {
    // R4
    title: "Academics | PGDM Curriculum at Fostiima",
    description: "Explore the PGDM curriculum, learning approach and academic experience at Fostiima Business School, Delhi.",
    keywords: "Fostiima academics, PGDM curriculum, PGDM academics Delhi",
    ogTitle: "Academics at Fostiima Business School",
    ogDescription: "See how Fostiima structures its PGDM curriculum and academic practices for management students in Delhi.",
  },
  "/alumni": {
    // R5
    title: "Fostiima Alumni | Network of PGDM Graduates",
    description: "Meet the Fostiima alumni community and explore how PGDM graduates stay connected with the institute.",
    keywords: "Fostiima alumni, PGDM alumni, alumni network",
    ogTitle: "Fostiima Alumni Network",
    ogDescription: "Connect with Fostiima’s PGDM alumni community.",
  },
  "/awards-accreditation": {
    // SEO sheet (November 2026), row 12. Primary keyword: aicte approved institute in delhi
    title: "AICTE Approved Institute in Delhi | Fostiima",
    description: "Checking approvals before you apply? Fostiima is an AICTE approved institute in Delhi with a 2-year PGDM. View records.",
    keywords: "aicte approved institute in delhi, fostiima aicte approval, fostiima awards and accreditation",
    ogTitle: "An AICTE Approved Institute in Delhi: Fostiima",
    ogDescription: "Confirm that Fostiima is an AICTE approved institute in Delhi by viewing its approval records and accreditations.",
  },
  "/awards-accreditation/aicte-approval-2025-26": {
    // R7
    title: "AICTE Approval 2025-26 | Fostiima",
    description: "View Fostiima’s AICTE approval for the 2025-26 academic year covering its PGDM programs in Delhi.",
    keywords: "AICTE approval 2025-26, Fostiima AICTE approval",
    ogTitle: "AICTE Approval 2025-26 | Fostiima",
    ogDescription: "AICTE approval details for Fostiima’s PGDM programs for the 2025-26 academic year.",
  },
  "/awards-accreditation/aicte-approval-2026-27": {
    // R8
    title: "AICTE Approved PGDM Colleges in Delhi 2026-27",
    description: "Fostiima’s PGDM programs hold AICTE approval for 2026-27. Check the approval details for AICTE approved PGDM colleges in Delhi.",
    keywords: "aicte approved pgdm colleges in delhi, AICTE approval 2026-27, Fostiima AICTE approval, approved PGDM college",
    ogTitle: "AICTE Approved PGDM Colleges in Delhi | Fostiima",
    ogDescription: "See Fostiima’s AICTE approval for 2026-27 and why it matters for PGDM aspirants in Delhi.",
  },
  "/awards-accreditation/nba-approval-28.03.2025": {
    // R9
    title: "NBA Approval 28.03.2025 | Fostiima",
    description: "View the NBA approval dated 28 March 2025 for Fostiima’s programs, part of its accreditation record in Delhi.",
    keywords: "NBA approval, NBA accreditation Fostiima, Fostiima accreditation",
    ogTitle: "NBA Approval 2025 | Fostiima",
    ogDescription: "NBA approval details for Fostiima’s programs, dated 28 March 2025.",
  },
  "/careers": {
    // R10
    title: "Careers at Fostiima | Join Our Team",
    description: "Explore career opportunities at Fostiima Business School in Delhi and join a team shaping future managers.",
    keywords: "Fostiima careers, jobs at Fostiima Business School, join Fostiima",
    ogTitle: "Careers at Fostiima Business School",
    ogDescription: "Find out how to join the Fostiima team in Delhi and grow with us.",
  },
  "/conclave-conference": {
    // R11
    title: "Conclaves & Conferences | Fostiima",
    description: "Explore conclaves, conferences and leadership conversations hosted by Fostiima Business School in Delhi.",
    keywords: "Fostiima conclave, management conferences Delhi, Fostiima conferences",
    ogTitle: "Fostiima Conclaves and Conferences",
    ogDescription: "See the conclaves and conferences hosted by Fostiima Business School.",
  },
  // Client-approved descriptions (November 2026), not from the spreadsheet.
  // Description only: the titles stay as generated from the event data, and
  // event.excerpt (shown on the page) is unchanged.
  "/conclave-conference/margdarshak-4": {
    description: "Explore Margdarshak 4.0 by FOSTIIMA Business School, featuring Mission AI Sashakt Bharat, an initiative focused on AI-driven innovation and India's future.",
    ogDescription: "Explore Margdarshak 4.0 by FOSTIIMA Business School, featuring Mission AI Sashakt Bharat, an initiative focused on AI-driven innovation and India's future.",
  },
  "/conclave-conference/mission-ai-sashakt-bharat": {
    description: "Discover Mission AI Sashakt Bharat, an event by FOSTIIMA Business School exploring artificial intelligence, innovation and India's AI-powered future.",
    ogDescription: "Discover Mission AI Sashakt Bharat, an event by FOSTIIMA Business School exploring artificial intelligence, innovation and India's AI-powered future.",
  },
  "/contact-us": {
    // R12
    title: "Contact Us | Fostiima Business School, Delhi",
    description: "Get in touch with Fostiima Business School in Delhi for admission queries and program information.",
    keywords: "contact Fostiima, Fostiima Business School contact, Fostiima address",
    ogTitle: "Contact Fostiima Business School",
    ogDescription: "Reach the Fostiima team for admissions and program details.",
  },
  "/faculties": {
    // SEO sheet (November 2026), row 13. Primary keyword: mba colleges with iim alumni faculty
    title: "MBA Colleges with IIM Alumni Faculty? See Fostiima",
    description: "Among MBA colleges with IIM alumni faculty, Fostiima brings 50+ mentors with corporate experience to class. Meet them.",
    keywords: "mba colleges with iim alumni faculty, fostiima faculty, iim alumni faculty in delhi",
    ogTitle: "MBA Colleges with IIM Alumni Faculty? Meet Fostiima's Mentors",
    ogDescription: "What do MBA colleges with IIM alumni faculty offer? At Fostiima, lessons draw on years of real business experience.",
  },
  "/fee-structure": {
    // SEO sheet (November 2026), row 7. Primary keyword: mba fees delhi
    title: "MBA Fees Delhi: Fostiima PGDM Fee Structure",
    description: "MBA fees Delhi guide: see the total cost of Fostiima's 2027-29 PGDM, when instalments are due and what's included. Check now.",
    keywords: "mba fees delhi, pgdm fee structure, pgdm colleges in delhi with fee structure",
    ogTitle: "MBA Fees Delhi: Fostiima PGDM Fee Structure",
    ogDescription: "MBA fees Delhi, explained for Fostiima's PGDM: total cost, payment schedule, laptop, books and study material.",
  },
  "/fostiima-strength": {
    // SEO sheet (November 2026), row 14. Primary keyword: mba colleges with international exposure
    title: "MBA Colleges with International Exposure? Fostiima",
    description: "Seeking MBA colleges with international exposure? Fostiima's PGDM includes a 4-5 day study visit abroad. Explore now.",
    keywords: "mba colleges with international exposure, fostiima strength, pgdm with international exposure",
    ogTitle: "MBA Colleges with International Exposure? Explore Fostiima",
    ogDescription: "For students who want MBA colleges with international exposure: a visit to meet students and faculty at a campus abroad.",
  },
  "/how-to-apply": {
    // SEO sheet (November 2026), row 8. Primary keyword: mba admission delhi
    title: "MBA Admission Delhi: How to Apply | Fostiima",
    description: "MBA admission Delhi guide: know the documents, entrance exams and interview rounds for Fostiima's PGDM. Apply today.",
    keywords: "mba admission delhi, mba admission in delhi ncr, mba last date to apply, pgdm admission process in delhi",
    ogTitle: "MBA Admission Delhi | Apply to Fostiima PGDM",
    ogDescription: "Your MBA admission Delhi checklist: application form, marksheets, CAT, XAT, CMAT or FEAT scores, then GD and interview.",
  },
  "/life-at-fostiima": {
    // R17
    title: "Life at Fostiima | Campus Life in Delhi",
    description: "Explore campus life at Fostiima Business School, Delhi: cultural events, sports, team building and learning beyond classrooms.",
    keywords: "life at Fostiima, campus life Delhi, PGDM campus life, student life Fostiima",
    ogTitle: "Campus Life at Fostiima, Delhi",
    ogDescription: "See cultural events, sports and team-building experiences at Fostiima.",
  },
  "/margdarshak": {
    // R18
    title: "Margdarshak | Fostiima Initiative",
    description: "Learn about Margdarshak, an initiative of Fostiima Business School, Delhi, and its award ceremonies.",
    keywords: "Margdarshak, Fostiima Margdarshak, Margdarshak award ceremony",
    ogTitle: "Margdarshak at Fostiima",
    ogDescription: "Know about Margdarshak, an initiative of Fostiima Business School, Delhi.",
  },
  "/nirf": {
    // R19
    title: "NIRF | Fostiima Business School, Delhi",
    description: "View NIRF-related disclosures and ranking information for Fostiima Business School, Delhi.",
    keywords: "Fostiima NIRF, NIRF data, Fostiima ranking",
    ogTitle: "NIRF Information | Fostiima",
    ogDescription: "NIRF disclosures and ranking information for Fostiima Business School.",
  },
  "/placement": {
    // SEO sheet (November 2026), row 9. Primary keyword: mba colleges with good placements
    title: "MBA Colleges with Good Placements? See Fostiima",
    description: "Looking for MBA colleges with good placements? See how Fostiima's alumni network and placement cell support you. Explore now.",
    keywords: "mba colleges with good placements, mba colleges with placement, mba colleges in delhi with good placement",
    ogTitle: "MBA Colleges with Good Placements? See Fostiima's Support",
    ogDescription: "What sets MBA colleges with good placements apart? See Fostiima's corporate linkages, industry interaction and support.",
  },
  "/placement/companies-visited": {
    // R21
    title: "Companies Visited | Fostiima Placements",
    description: "See the companies that visited Fostiima Business School, Delhi, for campus recruitment of PGDM students.",
    keywords: "companies visited Fostiima, Fostiima recruiters, campus recruitment PGDM",
    ogTitle: "Recruiters Visiting Fostiima",
    ogDescription: "Explore the companies that visit Fostiima for PGDM campus recruitment.",
  },
  "/placement/final-placements": {
    // SEO sheet (November 2026), row 10. Primary keyword: mba colleges with 100 placement assistance in delhi
    title: "MBA Colleges with 100% Placement Assistance in Delhi",
    description: "Researching MBA colleges with 100% placement assistance in Delhi? See where Fostiima students were placed. Check now.",
    keywords: "mba colleges with 100 placement assistance in delhi, fostiima final placements, pgdm final placements",
    ogTitle: "Final Placements at Fostiima Delhi",
    ogDescription: "For those weighing MBA colleges with 100% placement assistance in Delhi: recruiters, industries and roles at Fostiima.",
  },
  "/placement/placement-rate": {
    // R23
    title: "Placement Rate | Fostiima PGDM Placements",
    description: "Check the placement rate of Fostiima’s PGDM programs at this Delhi business school.",
    keywords: "Fostiima placement rate, PGDM placement rate Delhi",
    ogTitle: "Placement Rate at Fostiima",
    ogDescription: "Know the placement rate of Fostiima’s PGDM programs.",
  },
  "/placement/summer-internship": {
    // SEO sheet (November 2026), row 11. Primary keyword: pgdm summer internship in delhi
    title: "PGDM Summer Internship in Delhi | Fostiima",
    description: "The PGDM summer internship in Delhi at Fostiima gives you two months to apply classroom learning at work. Know more.",
    keywords: "pgdm summer internship in delhi, fostiima summer internship, pgdm internship",
    ogTitle: "PGDM Summer Internship in Delhi | Fostiima",
    ogDescription: "Find out how the PGDM summer internship in Delhi helps students test their skills in a real company before final placements.",
  },
  "/programs": {
    // SEO sheet (November 2026), row 2. Primary keyword: pgdm courses in delhi
    title: "PGDM Courses in Delhi with Specializations | Fostiima",
    description: "Choosing between PGDM courses in Delhi? Compare Fostiima's marketing, finance, HR and analytics options. Explore programs.",
    keywords: "pgdm courses in delhi, pgdm dual specialization, pgdm courses in delhi ncr",
    ogTitle: "PGDM Courses in Delhi & Specializations | Fostiima",
    ogDescription: "See how PGDM courses in Delhi at Fostiima differ by focus area, with a dual specialization option in the second year.",
  },
  "/programs/pgdm": {
    // SEO sheet (November 2026), row 3. Primary keyword: pgdm colleges in delhi ncr
    title: "Looking for PGDM Colleges in Delhi NCR? Fostiima",
    description: "Among PGDM colleges in Delhi NCR, Fostiima offers a 2-year AICTE-approved course that builds business skills. Apply now.",
    keywords: "pgdm colleges in delhi ncr, pgdm colleges in delhi, pgdm in delhi, pgdm institute in delhi, pgdm course in delhi, pgdm in delhi ncr",
    ogTitle: "Looking for PGDM Colleges in Delhi NCR? Study at Fostiima",
    ogDescription: "For students comparing PGDM colleges in Delhi NCR: what Fostiima's full-time program covers and the skills it builds.",
  },
  "/programs/ai-analytics-operations": {
    // SEO sheet (November 2026), row 6. Primary keyword: pgdm in ai and analytics
    title: "PGDM in AI and Analytics with Operations | Fostiima",
    description: "The PGDM in AI and Analytics specialization at Fostiima links data-led decisions with operations management. Explore now.",
    keywords: "pgdm in ai and analytics, pgdm in operations management, ai analytics and operations specialization",
    ogTitle: "PGDM in AI and Analytics & Operations | Fostiima",
    ogDescription: "Study predictive analytics, big data, AI in business and logistics in the PGDM in AI and Analytics specialization.",
  },
  "/programs/business-analytics": {
    // R28
    title: "PGDM in Business Analytics | Fostiima Delhi",
    description: "Study PGDM in Business Analytics at Fostiima, Delhi, and build skills to turn data into business decisions.",
    keywords: "PGDM business analytics, business analytics course Delhi, Fostiima business analytics",
    ogTitle: "PGDM in Business Analytics | Fostiima",
    ogDescription: "Build data-driven decision skills with Fostiima’s PGDM in Business Analytics.",
  },
  "/programs/international-business": {
    // R29
    title: "PGDM in International Business | Fostiima",
    description: "Explore PGDM in International Business at Fostiima, Delhi, and learn how global trade and cross-border business work.",
    keywords: "PGDM international business, international business course Delhi, Fostiima international business",
    ogTitle: "PGDM in International Business | Fostiima",
    ogDescription: "Prepare for global business careers with Fostiima’s PGDM in International Business.",
  },
  "/programs/pgdm-finance": {
    // R30
    title: "PGDM Finance | MBA Finance in Delhi | Fostiima",
    description: "Pursue MBA Finance in Delhi through Fostiima’s PGDM Finance program: core finance skills, markets and career pathways.",
    keywords: "mba finance in delhi, PGDM finance, finance specialization Delhi, Fostiima finance",
    ogTitle: "PGDM Finance | MBA Finance in Delhi",
    ogDescription: "Build finance expertise with Fostiima’s PGDM Finance, an MBA finance program in Delhi.",
  },
  "/programs/pgdm-human-resource-management": {
    // SEO sheet (November 2026), row 5. Primary keyword: pgdm in human resource management
    title: "PGDM in Human Resource Management | Fostiima",
    description: "Prefer a people-focused career? Fostiima's PGDM in Human Resource Management covers talent and leadership. Apply now.",
    keywords: "pgdm in human resource management, pgdm hr, pgdm hr in delhi, fostiima pgdm hr",
    ogTitle: "PGDM in Human Resource Management | Fostiima Delhi",
    ogDescription: "The PGDM in Human Resource Management prepares you to lead people, from employee relations to organizational development.",
  },
  "/programs/pgdm-marketing": {
    // SEO sheet (November 2026), row 4. Primary keyword: pgdm in marketing management
    title: "PGDM in Marketing Management in Delhi | Fostiima",
    description: "A PGDM in Marketing Management at Fostiima teaches you to understand customers and build brands, online and off. Apply now.",
    keywords: "pgdm in marketing management, pgdm marketing, pgdm marketing in delhi, fostiima pgdm marketing",
    ogTitle: "PGDM in Marketing Management | Fostiima Delhi",
    ogDescription: "Learn what the PGDM in Marketing Management covers, from brand management and digital marketing to strategic decisions.",
  },
  "/blog/best-mba-colleges-in-delhi-ncr-comparing-roi-placement-packages-and-fees": {
    // SEO sheet (November 2026), row 15. Primary keyword: best mba colleges in delhi
    title: "Best MBA Colleges in Delhi NCR: ROI & Fees",
    description: "Which are the best MBA colleges in Delhi NCR for your budget? Compare fees, packages and return on investment. Read now.",
    keywords: "best mba colleges in delhi, best mba colleges in delhi ncr, best institute for mba in delhi, top mba colleges in delhi, top 10 mba colleges in delhi",
    ogTitle: "Best MBA Colleges in Delhi: ROI, Placements & Fees",
    ogDescription: "A practical way to judge the best MBA colleges in Delhi NCR: look at total cost, typical salaries and payback period.",
  },
  "/blog/best-pgdm-colleges-in-delhi-ncr": {
    // R34
    title: "Best PGDM Colleges in Delhi NCR | Top Picks",
    description: "Looking for the best PGDM colleges in Delhi? See top PGDM colleges in Delhi NCR and the best PGDM institute in Delhi for you.",
    keywords: "best pgdm colleges in delhi ncr, best pgdm colleges in delhi, top pgdm colleges in delhi, top pgdm colleges in delhi ncr, best pgdm institute in delhi",
    ogTitle: "Best PGDM Colleges in Delhi NCR",
    ogDescription: "Compare the best PGDM colleges and institutes in Delhi NCR before you choose your management program.",
  },
  "/blog/pgdm-colleges-in-delhi-ncr-a-complete-guide-for-management-aspirants": {
    // R35
    title: "PGDM Colleges in Delhi NCR: A Complete Guide",
    description: "Guide to PGDM colleges in Delhi NCR and PGDM colleges in Delhi: courses, admissions and choosing a PGDM institute in Delhi.",
    keywords: "pgdm colleges in delhi ncr, pgdm colleges in delhi, pgdm institute in delhi, PGDM guide, management aspirants",
    ogTitle: "PGDM Colleges in Delhi NCR: Complete Guide",
    ogDescription: "Everything management aspirants need to know about PGDM colleges, courses and admissions in Delhi NCR.",
  },
  "/blog/top-pgdm-institutes-in-delhi-ncr-courses-fees-admissions-career-opportunities": {
    // SEO sheet (November 2026), row 16. Primary keyword: best pgdm colleges in delhi
    title: "Best PGDM Colleges in Delhi NCR: Fees & Admission",
    description: "Shortlisting the best PGDM colleges in Delhi NCR? Understand courses, fees, eligibility and career paths first. Read more.",
    keywords: "best pgdm colleges in delhi, top pgdm colleges in delhi, top pgdm colleges in delhi ncr, best pgdm colleges in delhi ncr",
    ogTitle: "Best PGDM Colleges in Delhi: Courses, Fees & Careers",
    ogDescription: "Before picking among the best PGDM colleges in Delhi NCR, learn how admissions work and what to check in each course.",
  },
  "/blog/top-pgdm-institutes-in-india-admission-specializations-fees-career-scope": {
    // SEO sheet (November 2026), row 17. Primary keyword: best pgdm colleges in india
    title: "Best PGDM Colleges in India: Fees & Career Scope",
    description: "What makes the best PGDM colleges in India? Learn about entrance exams, specializations, fees and careers. Read the guide.",
    keywords: "best pgdm colleges in india, pgdm colleges in india",
    ogTitle: "Best PGDM Colleges in India: Admission & Career Scope",
    ogDescription: "Planning to apply to the best PGDM colleges in India? Understand selection rounds, specializations and costs first.",
  },
  "/blog/mba-roi-vs-placements-how-to-choose-the-best-b-school-in-india": {
    // SEO sheet (November 2026), row 18. Primary keyword: best placement mba colleges in india
    title: "Best Placement MBA Colleges in India: ROI Guide",
    description: "Finding the best placement MBA colleges in India takes more than top salaries. Learn to compare ROI and pay. Read the guide.",
    keywords: "best placement mba colleges in india, mba roi vs placements",
    ogTitle: "Best Placement MBA Colleges in India: ROI vs Placements",
    ogDescription: "Judge the best placement MBA colleges in India by median pay, role quality and payback period, not just the highest offer.",
  },
  "/blog/mba-entrance-exams-2027-cat-vs-xat-vs-cmat-vs-mat": {
    // FOSTIIMA_Blog_3_MBA_Entrance_Exams_2027_FINAL.docx (December 2026), section 1.
    // Primary keyword: mba entrance exams 2027
    title: "MBA Entrance Exams 2027: CAT vs XAT vs CMAT vs MAT",
    description: "Not sure which MBA entrance exam to take for 2027? Compare CAT, XAT, CMAT, MAT and CUET PG on pattern, difficulty, dates and college options.",
    keywords: "mba entrance exams 2027, cat vs xat vs cmat vs mat, which mba entrance exam, mba entrance exam comparison",
    ogTitle: "MBA Entrance Exams 2027: CAT vs XAT vs CMAT vs MAT",
    ogDescription: "A simple side-by-side comparison of CAT, XAT, CMAT, MAT and CUET PG, with a clear way to pick the exam that fits your profile.",
  },
  "/blog/mba-colleges-in-delhi-fee-structure": {
    // SEO sheet (November 2026), row 19. Primary keyword: mba colleges in delhi with fees
    title: "MBA Colleges in Delhi with Fees: Admission Guide",
    description: "Researching MBA colleges in Delhi with fees to match your budget? See eligibility, exams and non-CAT routes. Read the guide.",
    keywords: "mba colleges in delhi with fees, top mba colleges in delhi with fees",
    ogTitle: "MBA Colleges in Delhi with Fees & Admission Options",
    ogDescription: "An overview of MBA colleges in Delhi with fees, entrance exams, required documents and options for applying without CAT.",
  },
  "/blog/private-mba-colleges-in-delhi-may-be-a-better-choice": {
    // SEO sheet (November 2026), row 20. Primary keyword: private mba colleges in delhi ncr
    title: "Private MBA Colleges in Delhi NCR: Why Choose One?",
    description: "Are private MBA colleges in Delhi NCR a good choice? See how curriculum, faculty, campus life and placements compare. Read on.",
    keywords: "private mba colleges in delhi ncr, private mba colleges in delhi",
    ogTitle: "Private MBA Colleges in Delhi NCR: Are They Better?",
    ogDescription: "Thinking beyond government institutes? See what private MBA colleges in Delhi NCR can offer and what to check first.",
  },
  "/blog/top-business-school-in-delhi-which-is-the-best-ranked-business-school-in-india": {
    // SEO sheet (November 2026), row 21. Primary keyword: business schools in delhi ncr
    title: "Business Schools in Delhi NCR: Why Fostiima?",
    description: "Comparing business schools in Delhi NCR? See how Fostiima approaches academics, practical learning and careers. Read more.",
    keywords: "business schools in delhi ncr, top business school in delhi",
    ogTitle: "Business Schools in Delhi NCR: A Look at Fostiima",
    ogDescription: "If you are weighing business schools in Delhi NCR, see how Fostiima teaches through case studies, projects and internships.",
  },
};
