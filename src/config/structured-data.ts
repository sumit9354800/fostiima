// Client-supplied Schema.org JSON-LD from "Fostiima- Schema Codes .docx".
// Values are used as supplied. Each page renders its entry with <JsonLd>
// (src/components/seo/JsonLd.tsx); the sitewide entities are rendered once by
// the public site layout, src/app/(site)/layout.tsx. Items marked HELD conflict
// with the site's content and are left out until the client confirms them.

import { BIHAR_FAQS, BIHAR_PATH, BIHAR_SEO } from "@/data/bihar-landing-content";
import type { StateLandingContent } from "@/components/state-landing/types";
import { MP_CONTENT } from "@/data/mp-landing-content";
import { UP_CONTENT } from "@/data/up-landing-content";
import { AIOPS_FAQS } from "@/data/ai-analytics-operations-page-content";
import { careerOpenings } from "@/data/careers";
import { facultyData } from "@/data/faculty";
import { feeStructureData } from "@/data/fee-structure";
import { AWARDS_FAQS } from "@/data/awards-accreditation-page-content";
import { FINAL_PLACEMENTS_FAQS } from "@/data/final-placements-page-content";
import { SUMMER_INTERNSHIP_FAQS } from "@/data/placement/summer-internship-page-content";
import { HOMEPAGE_FAQS } from "@/data/homepage-faqs";
import { HARYANA_CONTENT, HARYANA_PATH } from "@/data/haryana-landing-content";
import { WEST_BENGAL_CONTENT } from "@/data/west-bengal-landing-content";
import { PGDM_ADMISSION_FAQS } from "@/data/pgdm-admission-faqs";
import { STRENGTH_FAQS } from "@/data/strength-page-content";
import {
  BEST_MBA_DELHI_BLOG,
  BEST_MBA_DELHI_BLOG_PATH,
  BEST_MBA_DELHI_FAQS,
} from "@/data/best-mba-colleges-delhi-blog-content";
import {
  MBA_ENTRANCE_EXAMS_2027_BLOG,
  MBA_ENTRANCE_EXAMS_2027_FAQS,
  MBA_ENTRANCE_EXAMS_2027_PATH,
  MBA_ENTRANCE_EXAMS_2027_URL,
} from "@/data/mba-entrance-exams-2027-blog-content";
import { HR_FAQS } from "@/data/pgdm-hr-page-content";
import { PLACEMENT_FAQS } from "@/data/placement-page-content";
import { MKT_FAQS } from "@/data/pgdm-marketing-page-content";
import { PGDM_FAQS, plainText } from "@/data/pgdm-page-content";

export type JsonLdObject = Readonly<Record<string, unknown>>;

/** EducationalOrganization and WebSite: rendered once, on every public page. */
export const SITEWIDE_STRUCTURED_DATA: readonly JsonLdObject[] = [
  {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    "@id": "https://www.fostiima.org/#organization",
    "name": "FOSTIIMA Business School",
    "url": "https://www.fostiima.org/",
    "description": "FOSTIIMA Business School offers AICTE-approved, two-year PGDM programmes with specializations in Marketing, Finance, Human Resource Management and Business Analytics.",
    "foundingDate": "2007",
    "logo": {
      "@type": "ImageObject",
      "url": "https://www.fostiima.org/logo.webp"
    },
    "email": "admissions@fostiima.org",
    "telephone": "+91-76783 91245",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Plot No. HAF-1, Dwarka Sector 9",
      "addressLocality": "New Delhi",
      "addressRegion": "Delhi",
      "postalCode": "110077",
      "addressCountry": "IN"
    }
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://www.fostiima.org/#website",
    "url": "https://www.fostiima.org/",
    "name": "FOSTIIMA Business School",
    "inLanguage": "en-IN"
  }
];

// Course entities for the PGDM, Marketing, HR, AI/Analytics/Operations and Fee
// Structure pages: values exactly as in the client's Course + FAQPage brief
// (December 2026). The provider shares the sitewide organization's @id, so it
// describes that entity and is not a second organization.
const COURSE_ADDRESS = {
  "@type": "PostalAddress",
  "streetAddress": "Plot No. HAF-1, Dwarka Sector 9",
  "addressLocality": "New Delhi",
  "postalCode": "110077",
  "addressCountry": "IN"
} as const;

const COURSE_PROVIDER = {
  "@type": "CollegeOrUniversity",
  "@id": "https://www.fostiima.org/#organization",
  "name": "FOSTIIMA Business School",
  "url": "https://www.fostiima.org/",
  "logo": "https://www.fostiima.org/logo.webp",
  "image": "https://www.fostiima.org/og-image.jpg",
  "telephone": "+91-76783-91245",
  "email": "admissions@fostiima.org",
  "address": COURSE_ADDRESS
} as const;

const COURSE_INSTANCE = {
  "@type": "CourseInstance",
  "courseMode": "Onsite",
  "location": {
    "@type": "Place",
    "name": "FOSTIIMA Business School",
    "address": COURSE_ADDRESS
  }
} as const;

/** Parent course of the specialization pages; the full entity is on /programs/pgdm. */
const PARENT_PGDM_COURSE = {
  "@type": "Course",
  "@id": "https://www.fostiima.org/programs/pgdm#course",
  "name": "PGDM (Post Graduate Diploma in Management)",
  "url": "https://www.fostiima.org/programs/pgdm",
  "description": "Two-year, full-time AICTE-approved PGDM at FOSTIIMA.",
  "provider": {
    "@id": "https://www.fostiima.org/#organization"
  }
} as const;

type VisibleFaq = { question: string; answer: string; table?: { rows: string[][] } };

/**
 * FAQPage built from the FAQ list a page renders: every visible question and
 * answer, in order, so the markup always matches the page. A table shown under
 * an answer is written out as "label, value; …" after it.
 */
function faqPage(pageUrl: string, visible: readonly VisibleFaq[]): JsonLdObject {
  return {
    "@type": "FAQPage",
    "@id": `${pageUrl}#faq`,
    "url": pageUrl,
    "mainEntity": visible.map((faq) => {
      const table = faq.table?.rows.map((row) => row.join(", ")).join("; ");

      return {
        "@type": "Question",
        "name": faq.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": table ? `${faq.answer} ${table}.` : faq.answer
        }
      };
    })
  };
}

/**
 * WebPage, BreadcrumbList and FAQPage for a state landing page built from its
 * content (the Uttar Pradesh, Madhya Pradesh, Haryana and West Bengal pages; same shape as the Bihar
 * entry). Not from the client's schema document. The FAQPage uses the list the
 * page's FAQ section renders, so the markup always matches the visible FAQs.
 */
function stateLandingPage(content: StateLandingContent, breadcrumbName: string): JsonLdObject[] {
  const url = `https://www.fostiima.org${content.path}`;

  return [
    {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          "@id": `${url}#webpage`,
          "url": url,
          "name": content.seo.title,
          "description": content.seo.description,
          "isPartOf": { "@id": "https://www.fostiima.org/#website" },
          "about": { "@id": "https://www.fostiima.org/#organization" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "BreadcrumbList",
          "@id": `${url}#breadcrumb`,
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.fostiima.org/" },
            { "@type": "ListItem", "position": 2, "name": breadcrumbName, "item": url }
          ]
        },
        { ...faqPage(url, content.faq.items), "isPartOf": { "@id": "https://www.fostiima.org/#website" } }
      ]
    }
  ];
}

/** Page-level JSON-LD keyed by page path (as used for canonicals). */
export const PAGE_STRUCTURED_DATA: Readonly<Record<string, readonly JsonLdObject[]>> = {
  "/": [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": "https://www.fostiima.org/#webpage",
      "url": "https://www.fostiima.org/",
      "name": "FOSTIIMA Business School",
      "isPartOf": {
        "@id": "https://www.fostiima.org/#website"
      },
      "about": {
        "@id": "https://www.fostiima.org/#organization"
      },
      "inLanguage": "en-IN"
    },
    // FAQPage: built from the list the homepage FAQ section renders
    // (src/data/homepage-faqs.ts: the five FAQs from the homepage DOCX, then
    // the six from the schema document), so the markup always matches the
    // visible questions.
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": "https://www.fostiima.org/#faq",
      "url": "https://www.fostiima.org/",
      "isPartOf": {
        "@id": "https://www.fostiima.org/#website"
      },
      "mainEntity": HOMEPAGE_FAQS.map((faq) => ({
        "@type": "Question",
        "name": faq.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": faq.answer
        }
      }))
    }
  ],
  // FAQPage only: built from the list the page's FAQ section renders
  // (src/data/pgdm-admission-faqs.ts, from "FOSTIIMA_PGDM_FAQs.docx"), so the
  // markup always matches the visible questions.
  "/pgdm-admission": [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": "https://www.fostiima.org/pgdm-admission#faq",
      "url": "https://www.fostiima.org/pgdm-admission",
      "isPartOf": {
        "@id": "https://www.fostiima.org/#website"
      },
      "mainEntity": PGDM_ADMISSION_FAQS.map((faq) => ({
        "@type": "Question",
        "name": faq.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": faq.answer
        }
      }))
    }
  ],
  // Haryana landing page (local-only): built from its content, as the UP and
  // MP pages are.
  [HARYANA_PATH]: stateLandingPage(HARYANA_CONTENT, "PGDM Colleges in Delhi NCR for Haryana Students"),
  // Bihar landing page (not from the client's schema document): WebPage and
  // BreadcrumbList as on the other pages, and FAQPage built from the list the
  // page's FAQ section renders (src/data/bihar-landing-content.ts), so the
  // markup always matches the visible questions.
  [BIHAR_PATH]: [
    {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          "@id": `https://www.fostiima.org${BIHAR_PATH}#webpage`,
          "url": `https://www.fostiima.org${BIHAR_PATH}`,
          "name": BIHAR_SEO.title,
          "description": BIHAR_SEO.description,
          "isPartOf": {
            "@id": "https://www.fostiima.org/#website"
          },
          "about": {
            "@id": "https://www.fostiima.org/#organization"
          },
          "inLanguage": "en-IN"
        },
        {
          "@type": "BreadcrumbList",
          "@id": `https://www.fostiima.org${BIHAR_PATH}#breadcrumb`,
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://www.fostiima.org/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "PGDM Colleges in Delhi NCR for Bihar Students",
              "item": `https://www.fostiima.org${BIHAR_PATH}`
            }
          ]
        },
        {
          "@type": "FAQPage",
          "@id": `https://www.fostiima.org${BIHAR_PATH}#faq`,
          "url": `https://www.fostiima.org${BIHAR_PATH}`,
          "isPartOf": {
            "@id": "https://www.fostiima.org/#website"
          },
          "mainEntity": BIHAR_FAQS.map((faq) => ({
            "@type": "Question",
            "name": faq.question,
            "acceptedAnswer": {
              "@type": "Answer",
              "text": faq.answer
            }
          }))
        }
      ]
    }
  ],
  [UP_CONTENT.path]: stateLandingPage(UP_CONTENT, "PGDM Colleges in Delhi NCR for UP Students"),
  [MP_CONTENT.path]: stateLandingPage(MP_CONTENT, "PGDM Colleges in Delhi NCR for Madhya Pradesh Students"),
  // West Bengal landing page (local-only).
  [WEST_BENGAL_CONTENT.path]: stateLandingPage(WEST_BENGAL_CONTENT, "PGDM Colleges in Delhi NCR for West Bengal Students"),
  "/about-us": [
    {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      "@id": "https://www.fostiima.org/about-us#webpage",
      "url": "https://www.fostiima.org/about-us",
      "name": "About FOSTIIMA Business School",
      "description": "Learn about FOSTIIMA Business School, its history, IIM Ahmedabad alumni founders, vision, mission, educational philosophy, leadership and campus.",
      "isPartOf": {
        "@id": "https://www.fostiima.org/#website"
      },
      "about": {
        "@id": "https://www.fostiima.org/#organization"
      },
      "inLanguage": "en-IN"
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": "https://www.fostiima.org/about-us#breadcrumb",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.fostiima.org/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "About Us",
          "item": "https://www.fostiima.org/about-us"
        }
      ]
    }
  ],
  "/programs": [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "@id": "https://www.fostiima.org/programs#webpage",
      "url": "https://www.fostiima.org/programs",
      "name": "PGDM Programmes & Specialisations | FOSTIIMA Business School",
      "description": "Explore FOSTIIMA Business School's two-year PGDM programmes and specialisations in Marketing, Finance, Human Resources, Business Analytics, International Business, and AI, Analytics & Operations.",
      "isPartOf": {
        "@id": "https://www.fostiima.org/#website"
      },
      "about": {
        "@id": "https://www.fostiima.org/#organization"
      },
      "inLanguage": "en-IN"
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "@id": "https://www.fostiima.org/programs#program-list",
      "name": "PGDM Programmes and Specialisations at FOSTIIMA Business School",
      "description": "List of PGDM programmes and specialisations offered by FOSTIIMA Business School.",
      "numberOfItems": 7,
      "itemListOrder": "https://schema.org/ItemListOrderAscending",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "PGDM - Two Year Full-Time Programme",
          "url": "https://www.fostiima.org/programs/pgdm"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "PGDM in Marketing",
          "url": "https://www.fostiima.org/programs/pgdm-marketing"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "PGDM in Finance",
          "url": "https://www.fostiima.org/programs/pgdm-finance"
        },
        {
          "@type": "ListItem",
          "position": 4,
          "name": "PGDM in Human Resource Management",
          "url": "https://www.fostiima.org/programs/pgdm-human-resource-management"
        },
        {
          "@type": "ListItem",
          "position": 5,
          "name": "PGDM in Business Analytics",
          "url": "https://www.fostiima.org/programs/business-analytics"
        },
        {
          "@type": "ListItem",
          "position": 6,
          "name": "International Business Specialisation",
          "url": "https://www.fostiima.org/programs/international-business"
        },
        {
          "@type": "ListItem",
          "position": 7,
          "name": "AI, Analytics and Operations Specialisation",
          "url": "https://www.fostiima.org/programs/ai-analytics-operations"
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": "https://www.fostiima.org/programs#breadcrumb",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.fostiima.org/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Programs",
          "item": "https://www.fostiima.org/programs"
        }
      ]
    }
  ],
  "/programs/pgdm": [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": "https://www.fostiima.org/programs/pgdm#webpage",
      "url": "https://www.fostiima.org/programs/pgdm",
      "name": "PGDM: 2-Year Full-Time Programme in Delhi | FOSTIIMA Business School",
      "description": "Explore FOSTIIMA's AICTE-approved two-year full-time PGDM programme, its four-semester curriculum, management subjects and learning opportunities.",
      "isPartOf": {
        "@id": "https://www.fostiima.org/#website"
      },
      "inLanguage": "en-IN"
    },
    {
      "@context": "https://schema.org",
      "@type": "Course",
      "@id": "https://www.fostiima.org/programs/pgdm#course",
      "url": "https://www.fostiima.org/programs/pgdm",
      "name": "PGDM (Post Graduate Diploma in Management)",
      "description": "Two-year, full-time AICTE-approved PGDM at Dwarka Sector 9, New Delhi, recognised by AIU as equivalent to an MBA. 4 semesters and 54 courses, with a dual specialization in the second year and a 2-month summer internship.",
      "provider": COURSE_PROVIDER,
      "educationalCredentialAwarded": "Post Graduate Diploma in Management (PGDM)",
      "inLanguage": "en",
      "timeRequired": "P2Y",
      "hasCourseInstance": COURSE_INSTANCE,
      "coursePrerequisites": "Bachelor's degree in any discipline recognised by the UGC, with a minimum of 50% marks or equivalent CGPA.",
      "offers": {
        "@type": "Offer",
        "name": "PGDM fee, 2027-29 batch",
        "category": "Paid",
        "price": "1195000",
        "priceCurrency": "INR",
        "url": "https://www.fostiima.org/fee-structure"
      },
      "image": "https://www.fostiima.org/home/programs/programs1.webp"
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": "https://www.fostiima.org/programs/pgdm#breadcrumb",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.fostiima.org/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Programs",
          "item": "https://www.fostiima.org/programs"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "PGDM",
          "item": "https://www.fostiima.org/programs/pgdm"
        }
      ]
    },
    // FAQPage built from the FAQ list the page renders (src/data/pgdm-page-content.ts,
    // from "FOSTIIMA_PGDM_Page_SEO_Content.docx"), so the markup always matches
    // the visible questions and answers. Not from the client's schema document.
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": "https://www.fostiima.org/programs/pgdm#faq",
      "url": "https://www.fostiima.org/programs/pgdm",
      "isPartOf": {
        "@id": "https://www.fostiima.org/#website"
      },
      "mainEntity": PGDM_FAQS.map((faq) => ({
        "@type": "Question",
        "name": faq.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": plainText(faq.answer)
        }
      }))
    }
  ],
  "/programs/pgdm-marketing": [
    {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Course",
          "@id": "https://www.fostiima.org/programs/pgdm-marketing#course",
          "url": "https://www.fostiima.org/programs/pgdm-marketing",
          "name": "PGDM in Marketing Management",
          "description": "Two-year, full-time AICTE-approved PGDM focused on marketing, customer understanding, brand management, digital marketing and strategic decision-making.",
          "provider": COURSE_PROVIDER,
          "educationalCredentialAwarded": "Post Graduate Diploma in Management (PGDM)",
          "inLanguage": "en",
          "timeRequired": "P2Y",
          "hasCourseInstance": COURSE_INSTANCE,
          "isPartOf": PARENT_PGDM_COURSE,
          "teaches": [
            "Integrated Marketing Communication",
            "Product & Brand Management",
            "Business Marketing & Sales",
            "Rural Marketing",
            "Customer Relationship Management",
            "Neuroscience & Consumer Behavior",
            "Retail Marketing",
            "Services Marketing",
            "Marketing Analytics",
            "International Marketing"
          ],
          "image": "https://www.fostiima.org/home/programs/programs2.webp"
        },
        {
          "@type": "WebPage",
          "@id": "https://www.fostiima.org/programs/pgdm-marketing#webpage",
          "url": "https://www.fostiima.org/programs/pgdm-marketing",
          "name": "PGDM (Marketing): 2-Year Full-Time Programme in Delhi | FOSTIIMA Business School",
          "description": "Explore FOSTIIMA's AICTE-approved two-year full-time PGDM Marketing programme, its marketing specialisation subjects and career-focused management education.",
          "isPartOf": {
            "@id": "https://www.fostiima.org/#website"
          },
          "inLanguage": "en-IN"
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://www.fostiima.org/programs/pgdm-marketing#breadcrumb",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://www.fostiima.org/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Programs",
              "item": "https://www.fostiima.org/programs"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "PGDM (Marketing)",
              "item": "https://www.fostiima.org/programs/pgdm-marketing"
            }
          ]
        },
        faqPage("https://www.fostiima.org/programs/pgdm-marketing", MKT_FAQS.items)
      ]
    }
  ],
  "/programs/pgdm-finance": [
    {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Course",
          "@id": "https://www.fostiima.org/programs/pgdm-finance#course",
          "name": "Post Graduate Diploma in Management (PGDM) - Finance",
          "description": "The PGDM Finance program at FOSTIIMA Business School is a two-year full-time management program designed to develop financial management, analytical and strategic decision-making capabilities. The program covers financial management, investment, financial analysis and business decision-making.",
          "url": "https://www.fostiima.org/programs/pgdm-finance",
          "courseCode": "PGDM-FINANCE",
          "timeRequired": "P2Y",
          "educationalLevel": "Postgraduate",
          "educationalCredentialAwarded": "Post Graduate Diploma in Management",
          "provider": {
            "@type": "EducationalOrganization",
            "@id": "https://www.fostiima.org/#organization"
          },
          "inLanguage": "en-IN",
          "teaches": [
            "International Financial Management",
            "Project Financing and Management",
            "Security Analysis and Portfolio Management",
            "Futures, Options and Derivatives",
            "Mergers, Acquisitions and Corporate Restructuring",
            "Financial Modelling and Analytics"
          ]
        },
        {
          "@type": "WebPage",
          "@id": "https://www.fostiima.org/programs/pgdm-finance#webpage",
          "url": "https://www.fostiima.org/programs/pgdm-finance",
          "name": "PGDM (Finance): 2-Year Full-Time Programme in Delhi | FOSTIIMA Business School",
          "description": "Explore the two-year full-time PGDM Finance program at FOSTIIMA Business School, designed to develop financial management, analytical and strategic decision-making skills.",
          "isPartOf": {
            "@id": "https://www.fostiima.org/#website"
          },
          "inLanguage": "en-IN"
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://www.fostiima.org/programs/pgdm-finance#breadcrumb",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://www.fostiima.org/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Programs",
              "item": "https://www.fostiima.org/programs"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "PGDM (Finance)",
              "item": "https://www.fostiima.org/programs/pgdm-finance"
            }
          ]
        }
      ]
    }
  ],
  "/programs/pgdm-human-resource-management": [
    {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Course",
          "@id": "https://www.fostiima.org/programs/pgdm-human-resource-management#course",
          "url": "https://www.fostiima.org/programs/pgdm-human-resource-management",
          "name": "PGDM (Human Resource Management)",
          "description": "Two-year, full-time AICTE-approved PGDM program focused on human capital, leadership, employee relations, organizational development and modern HR practices.",
          "provider": COURSE_PROVIDER,
          "educationalCredentialAwarded": "Post Graduate Diploma in Management (PGDM)",
          "inLanguage": "en",
          "timeRequired": "P2Y",
          "hasCourseInstance": COURSE_INSTANCE,
          "isPartOf": PARENT_PGDM_COURSE,
          "teaches": [
            "Talent Acquisition",
            "Learning & Development",
            "Performance Management",
            "Compensation Management",
            "Managerial Interpersonal Skill & Group Dynamics",
            "Leadership Power & Control",
            "HR Analytics",
            "Manpower Development in Technological Change",
            "Diversity & Inclusion",
            "Employee Relations & Organisational Relations"
          ],
          "image": "https://www.fostiima.org/home/programs/programs4.webp"
        },
        {
          "@type": "WebPage",
          "@id": "https://www.fostiima.org/programs/pgdm-human-resource-management#webpage",
          "url": "https://www.fostiima.org/programs/pgdm-human-resource-management",
          "name": "PGDM (HR): 2-Year Full-Time Programme in Delhi | FOSTIIMA Business School",
          "description": "Explore the two-year full-time PGDM HR program at FOSTIIMA Business School, focused on human capital, leadership, employee relations, organizational development and modern HR practices.",
          "isPartOf": {
            "@id": "https://www.fostiima.org/#website"
          },
          "inLanguage": "en-IN"
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://www.fostiima.org/programs/pgdm-human-resource-management#breadcrumb",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://www.fostiima.org/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Programs",
              "item": "https://www.fostiima.org/programs"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "PGDM (HR)",
              "item": "https://www.fostiima.org/programs/pgdm-human-resource-management"
            }
          ]
        },
        faqPage("https://www.fostiima.org/programs/pgdm-human-resource-management", HR_FAQS.items)
      ]
    }
  ],
  "/programs/business-analytics": [
    {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Course",
          "@id": "https://www.fostiima.org/programs/business-analytics#course",
          "name": "Post Graduate Diploma in Management (PGDM) - Business Analytics",
          "description": "The PGDM Business Analytics program at FOSTIIMA Business School is a two-year full-time management program that combines management education with analytical thinking, business analytics and data-driven decision-making.",
          "url": "https://www.fostiima.org/programs/business-analytics",
          "courseCode": "PGDM-BUSINESS-ANALYTICS",
          "timeRequired": "P2Y",
          "educationalLevel": "Postgraduate",
          "educationalCredentialAwarded": "Post Graduate Diploma in Management",
          "provider": {
            "@type": "EducationalOrganization",
            "@id": "https://www.fostiima.org/#organization"
          },
          "inLanguage": "en-IN",
          "teaches": [
            "Business Analytics",
            "Data-Driven Decision Making",
            "Predictive Analytics",
            "Data Visualization",
            "Statistical Analysis for Business"
          ]
        },
        {
          "@type": "WebPage",
          "@id": "https://www.fostiima.org/programs/business-analytics#webpage",
          "url": "https://www.fostiima.org/programs/business-analytics",
          "name": "PGDM (Business Analytics): 2-Year Full-Time Programme in Delhi | FOSTIIMA Business School",
          "description": "Explore the two-year full-time PGDM Business Analytics program at FOSTIIMA Business School, combining management education with analytical thinking and data-driven business decision-making.",
          "isPartOf": {
            "@id": "https://www.fostiima.org/#website"
          },
          "inLanguage": "en-IN"
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://www.fostiima.org/programs/business-analytics#breadcrumb",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://www.fostiima.org/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Programs",
              "item": "https://www.fostiima.org/programs"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "PGDM (Business Analytics)",
              "item": "https://www.fostiima.org/programs/business-analytics"
            }
          ]
        }
      ]
    }
  ],
  "/programs/international-business": [
    {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Course",
          "@id": "https://www.fostiima.org/programs/international-business#course",
          "name": "PGDM Specialization in International Business",
          "description": "The International Business specialization at FOSTIIMA Business School focuses on international trade, global business operations, foreign exchange, international logistics and international marketing.",
          "url": "https://www.fostiima.org/programs/international-business",
          "courseCode": "PGDM-INTERNATIONAL-BUSINESS",
          "educationalLevel": "Postgraduate",
          "provider": {
            "@type": "EducationalOrganization",
            "@id": "https://www.fostiima.org/#organization"
          },
          "inLanguage": "en-IN",
          "teaches": [
            "Exim Financing, Documentation and Forex Management",
            "Foreign Trade and Policy",
            "Global Services and Supply Management",
            "International Logistics Management",
            "International Marketing",
            "Perspectives in International Business"
          ]
        },
        {
          "@type": "WebPage",
          "@id": "https://www.fostiima.org/programs/international-business#webpage",
          "url": "https://www.fostiima.org/programs/international-business",
          "name": "International Business: PGDM Specialisation in Delhi | FOSTIIMA Business School",
          "description": "Explore the International Business PGDM specialization at FOSTIIMA Business School, covering global trade, international logistics, foreign exchange and international marketing.",
          "isPartOf": {
            "@id": "https://www.fostiima.org/#website"
          },
          "inLanguage": "en-IN"
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://www.fostiima.org/programs/international-business#breadcrumb",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://www.fostiima.org/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Programs",
              "item": "https://www.fostiima.org/programs"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "International Business - Specialization",
              "item": "https://www.fostiima.org/programs/international-business"
            }
          ]
        }
      ]
    }
  ],
  "/programs/ai-analytics-operations": [
    {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Course",
          "@id": "https://www.fostiima.org/programs/ai-analytics-operations#course",
          "url": "https://www.fostiima.org/programs/ai-analytics-operations",
          "name": "PGDM Specialization in AI, Analytics & Operations",
          "description": "A PGDM specialization focused on analytics, artificial intelligence, operations management and data-driven business decision-making.",
          "provider": COURSE_PROVIDER,
          "educationalCredentialAwarded": "Post Graduate Diploma in Management (PGDM)",
          "inLanguage": "en",
          "timeRequired": "P2Y",
          "hasCourseInstance": COURSE_INSTANCE,
          "isPartOf": PARENT_PGDM_COURSE,
          "teaches": [
            "TQM, Six Sigma & BPR",
            "Predictive Analytics",
            "Big Data Analytics",
            "Enterprise Resource Planning",
            "Logistics Management",
            "Service Operations Management",
            "Introduction to Artificial Intelligence",
            "AI in Business and Decision Making",
            "Ethics and Governance in AI",
            "Lean Manufacturing, Strategic Sourcing and E Business Operations"
          ],
          "image": "https://www.fostiima.org/home/programs/programs7.webp"
        },
        {
          "@type": "WebPage",
          "@id": "https://www.fostiima.org/programs/ai-analytics-operations#webpage",
          "url": "https://www.fostiima.org/programs/ai-analytics-operations",
          "name": "AI, Analytics & Operations: PGDM Specialisation in Delhi | FOSTIIMA Business School",
          "description": "Explore the AI, Analytics and Operations PGDM specialization at FOSTIIMA Business School, covering artificial intelligence, analytics, predictive insights, operations management and data-driven business decision-making.",
          "isPartOf": {
            "@id": "https://www.fostiima.org/#website"
          },
          "inLanguage": "en-IN"
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://www.fostiima.org/programs/ai-analytics-operations#breadcrumb",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://www.fostiima.org/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Programs",
              "item": "https://www.fostiima.org/programs"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "AI, Analytics & Operations - Specialization",
              "item": "https://www.fostiima.org/programs/ai-analytics-operations"
            }
          ]
        },
        faqPage("https://www.fostiima.org/programs/ai-analytics-operations", AIOPS_FAQS.items)
      ]
    }
  ],
  "/fostiima-strength": [
    {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          "@id": "https://www.fostiima.org/fostiima-strength#webpage",
          "url": "https://www.fostiima.org/fostiima-strength",
          "name": "FOSTIIMA Strength | The FOSTIIMA Difference",
          "description": "Discover the key strengths of FOSTIIMA Business School, including its experienced faculty, industry connections, contemporary curriculum, learning environment, infrastructure and placement support.",
          "isPartOf": {
            "@id": "https://www.fostiima.org/#website"
          },
          "inLanguage": "en-IN"
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://www.fostiima.org/fostiima-strength#breadcrumb",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://www.fostiima.org/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "About Us",
              "item": "https://www.fostiima.org/about-us"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "FOSTIIMA Strength",
              "item": "https://www.fostiima.org/fostiima-strength"
            }
          ]
        },
        // FAQPage built from the FAQ list the page renders (StrengthFaqs; DOCX
        // "FOSTIIMA Strength Page – SEO Content & Replacement Guide", section 7).
        faqPage("https://www.fostiima.org/fostiima-strength", STRENGTH_FAQS)
      ]
    }
  ],
  "/academics": [
    {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          "@id": "https://www.fostiima.org/academics#webpage",
          "url": "https://www.fostiima.org/academics",
          "name": "Academics | FOSTIIMA Business School",
          "description": "Explore the academic approach at FOSTIIMA Business School, featuring contemporary management education, industry-relevant curriculum, analytical skill development, research-driven learning, case studies and student achievements.",
          "isPartOf": {
            "@id": "https://www.fostiima.org/#website"
          },
          "inLanguage": "en-IN"
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://www.fostiima.org/academics#breadcrumb",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://www.fostiima.org/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Academics",
              "item": "https://www.fostiima.org/academics"
            }
          ]
        }
      ]
    }
  ],
  // Faculty list built from the faculty the page shows (src/data/faculty.ts),
  // the client's source of truth: 37 today. The document's
  // "numberOfItems": 39 is not used.
  "/faculties": [
    {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "CollectionPage",
          "@id": "https://www.fostiima.org/faculties#webpage",
          "url": "https://www.fostiima.org/faculties",
          "name": "Core Faculty | FOSTIIMA Business School",
          "description": "Meet the experienced academicians and industry professionals at FOSTIIMA Business School who contribute their academic knowledge and industry experience to the learning environment.",
          "isPartOf": {
            "@id": "https://www.fostiima.org/#website"
          },
          "inLanguage": "en-IN"
        },
        {
          "@type": "ItemList",
          "@id": "https://www.fostiima.org/faculties#faculty-list",
          "name": "Core Faculty at FOSTIIMA Business School",
          "description": "A list of experienced academicians and industry professionals associated with FOSTIIMA Business School.",
          "numberOfItems": facultyData.length,
          "itemListOrder": "https://schema.org/ItemListUnordered",
          "itemListElement": facultyData.map((faculty, index) => ({
            "@type": "ListItem",
            "position": index + 1,
            "name": faculty.name
          }))
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://www.fostiima.org/faculties#breadcrumb",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://www.fostiima.org/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Academics",
              "item": "https://www.fostiima.org/academics"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "Core Faculty",
              "item": "https://www.fostiima.org/faculties"
            }
          ]
        }
      ]
    }
  ],
  // HELD: BreadcrumbList. Position 2 "Admissions Process" and position 3
  // "How to Apply" both point to /how-to-apply; Admissions Process is a menu
  // group with no page of its own.
  "/how-to-apply": [
    {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          "@id": "https://www.fostiima.org/how-to-apply#webpage",
          "url": "https://www.fostiima.org/how-to-apply",
          "name": "How to Apply | FOSTIIMA Business School",
          "description": "Learn how to apply for the PGDM program at FOSTIIMA Business School. Find details about application requirements, academic transcripts, entrance exam score sheets, application submission, application fees and the admission process.",
          "isPartOf": {
            "@id": "https://www.fostiima.org/#website"
          },
          "inLanguage": "en-IN"
        }
      ]
    }
  ],
  "/fee-structure": [
    {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          "@id": "https://www.fostiima.org/fee-structure#webpage",
          "url": "https://www.fostiima.org/fee-structure",
          "name": "Fee Structure | FOSTIIMA Business School",
          "description": "Explore the FOSTIIMA Business School PGDM fee structure for the 2027-29 batch, including the standard two-year program fee, Select Group fee, installment schedule, fee inclusions and additional learning opportunities.",
          "isPartOf": {
            "@id": "https://www.fostiima.org/#website"
          },
          "inLanguage": "en-IN"
        },
        {
          "@type": "OfferCatalog",
          "@id": "https://www.fostiima.org/fee-structure#fee-catalog",
          "name": "FOSTIIMA PGDM Fee Structure 2027-29",
          "itemListElement": [
            {
              "@type": "Offer",
              "name": "PGDM Program Fee 2027-29",
              "description": "Total fee for the two-year PGDM program, including registration fee.",
              "price": "1195000",
              "priceCurrency": "INR",
              "category": "PGDM Program Fee",
              "itemOffered": {
                "@type": "EducationalOccupationalProgram",
                "name": "Post Graduate Diploma in Management (PGDM)"
              }
            },
            {
              "@type": "Offer",
              "name": "PGDM Select Group Fee 2027-29",
              "description": "Total fee for the two-year PGDM Select Group, including registration fee.",
              "price": "1275000",
              "priceCurrency": "INR",
              "category": "Select Group Fee",
              "itemOffered": {
                "@type": "EducationalOccupationalProgram",
                "name": "PGDM Select Group"
              }
            }
          ]
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://www.fostiima.org/fee-structure#breadcrumb",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://www.fostiima.org/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Fee Structure",
              "item": "https://www.fostiima.org/fee-structure"
            }
          ]
        },
        {
          "@type": "Course",
          "@id": "https://www.fostiima.org/fee-structure#course",
          "url": "https://www.fostiima.org/fee-structure",
          "name": "PGDM (Post Graduate Diploma in Management)",
          "description": "Two-year, full-time PGDM at FOSTIIMA, Dwarka, 2027-29 batch. The fee includes a laptop, books and study material, a team building and leadership camp and a 4-5 day international exposure program.",
          "provider": COURSE_PROVIDER,
          "educationalCredentialAwarded": "Post Graduate Diploma in Management (PGDM)",
          "inLanguage": "en",
          "timeRequired": "P2Y",
          "hasCourseInstance": COURSE_INSTANCE,
          "offers": [
            {
              "@type": "Offer",
              "name": "PGDM fee, 2027-29 batch (including registration fee)",
              "category": "Paid",
              "price": "1195000",
              "priceCurrency": "INR",
              "url": "https://www.fostiima.org/fee-structure"
            },
            {
              "@type": "Offer",
              "name": "PGDM Select Group fee (including registration fee)",
              "category": "Paid",
              "price": "1275000",
              "priceCurrency": "INR",
              "url": "https://www.fostiima.org/fee-structure"
            }
          ],
          "image": "https://www.fostiima.org/og-image.jpg",
          "sameAs": "https://www.fostiima.org/programs/pgdm"
        },
        faqPage("https://www.fostiima.org/fee-structure", feeStructureData.faqs.items)
      ]
    }
  ],
  "/placement": [
    {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          "@id": "https://www.fostiima.org/placement#webpage",
          "url": "https://www.fostiima.org/placement",
          "name": "Placement Opportunities | FOSTIIMA Business School",
          "description": "Explore placement opportunities at FOSTIIMA Business School, including corporate linkages, industry interaction, placement support, experiential learning and career opportunities across multiple business domains.",
          "isPartOf": {
            "@id": "https://www.fostiima.org/#website"
          },
          "inLanguage": "en-IN"
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://www.fostiima.org/placement#breadcrumb",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://www.fostiima.org/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Placement",
              "item": "https://www.fostiima.org/placement"
            }
          ]
        },
        // FAQPage built from the FAQ list the page renders
        // (src/data/placement-page-content.ts, from "FOSTIIMA PLACEMENT CONTENT.docx").
        faqPage("https://www.fostiima.org/placement", PLACEMENT_FAQS)
      ]
    }
  ],
  "/placement/summer-internship": [
    {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          "@id": "https://www.fostiima.org/placement/summer-internship#webpage",
          "url": "https://www.fostiima.org/placement/summer-internship",
          "name": "Summer Internship (SIP) | FOSTIIMA Business School",
          "description": "Explore the specialization-wise profile distribution of FOSTIIMA Business School students across summer internship batches, including opportunities in finance, human resources, marketing, sales, operations, logistics, research and consulting.",
          "isPartOf": {
            "@id": "https://www.fostiima.org/#website"
          },
          "inLanguage": "en-IN"
        },
        {
          "@type": "Dataset",
          "@id": "https://www.fostiima.org/placement/summer-internship#dataset",
          "name": "FOSTIIMA Summer Internship Profile Distribution 2024-2026",
          "description": "Specialization-wise percentage distribution of students participating in the FOSTIIMA Summer Internship Programme for the 2024-2026 batch.",
          "url": "https://www.fostiima.org/placement/summer-internship",
          "temporalCoverage": "2024/2026",
          "variableMeasured": [
            {
              "@type": "PropertyValue",
              "name": "Finance",
              "value": 35,
              "unitText": "%"
            },
            {
              "@type": "PropertyValue",
              "name": "Human Resources",
              "value": 5,
              "unitText": "%"
            },
            {
              "@type": "PropertyValue",
              "name": "Marketing and Sales, including Digital Marketing",
              "value": 45,
              "unitText": "%"
            },
            {
              "@type": "PropertyValue",
              "name": "Operations and Logistics",
              "value": 5,
              "unitText": "%"
            },
            {
              "@type": "PropertyValue",
              "name": "Research and Consulting",
              "value": 10,
              "unitText": "%"
            }
          ],
          "inLanguage": "en-IN"
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://www.fostiima.org/placement/summer-internship#breadcrumb",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://www.fostiima.org/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Placement",
              "item": "https://www.fostiima.org/placement"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "Summer Internship",
              "item": "https://www.fostiima.org/placement/summer-internship"
            }
          ]
        },
        // FAQPage built from the FAQ list the page renders (SummerInternshipFaqs;
        // DOCX "Summer Internship Page – SEO Content & Replacement Guide", section 5).
        faqPage("https://www.fostiima.org/placement/summer-internship", SUMMER_INTERNSHIP_FAQS)
      ]
    }
  ],
  "/placement/final-placements": [
    {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          "@id": "https://www.fostiima.org/placement/final-placements#webpage",
          "url": "https://www.fostiima.org/placement/final-placements",
          "name": "Final Placements | FOSTIIMA Business School",
          "description": "Explore final placement statistics at FOSTIIMA Business School, including batch-wise placement information, industry-wise and domain-wise distribution, recruiting companies and student career outcomes.",
          "isPartOf": {
            "@id": "https://www.fostiima.org/#website"
          },
          "inLanguage": "en-IN"
        },
        {
          "@type": "Dataset",
          "@id": "https://www.fostiima.org/placement/final-placements#dataset",
          "name": "FOSTIIMA Final Placement Statistics 2023-2025",
          "description": "Industry-wise and domain-wise distribution of final placements for the FOSTIIMA Business School 2023-2025 batch.",
          "url": "https://www.fostiima.org/placement/final-placements",
          "temporalCoverage": "2023/2025",
          "variableMeasured": [
            {
              "@type": "PropertyValue",
              "name": "BFSI",
              "value": 5,
              "unitText": "%"
            },
            {
              "@type": "PropertyValue",
              "name": "Consulting",
              "value": 8,
              "unitText": "%"
            },
            {
              "@type": "PropertyValue",
              "name": "FMCG",
              "value": 12,
              "unitText": "%"
            },
            {
              "@type": "PropertyValue",
              "name": "Retail Marketing",
              "value": 12,
              "unitText": "%"
            },
            {
              "@type": "PropertyValue",
              "name": "Real Estate",
              "value": 11,
              "unitText": "%"
            },
            {
              "@type": "PropertyValue",
              "name": "Logistics",
              "value": 33,
              "unitText": "%"
            },
            {
              "@type": "PropertyValue",
              "name": "E-Commerce",
              "value": 3,
              "unitText": "%"
            },
            {
              "@type": "PropertyValue",
              "name": "Advertising",
              "value": 15,
              "unitText": "%"
            },
            {
              "@type": "PropertyValue",
              "name": "EdTech",
              "value": 1,
              "unitText": "%"
            },
            {
              "@type": "PropertyValue",
              "name": "Finance",
              "value": 34,
              "unitText": "%"
            },
            {
              "@type": "PropertyValue",
              "name": "Human Resources",
              "value": 6,
              "unitText": "%"
            },
            {
              "@type": "PropertyValue",
              "name": "Marketing",
              "value": 23,
              "unitText": "%"
            },
            {
              "@type": "PropertyValue",
              "name": "Operations",
              "value": 11,
              "unitText": "%"
            },
            {
              "@type": "PropertyValue",
              "name": "Sales",
              "value": 7,
              "unitText": "%"
            },
            {
              "@type": "PropertyValue",
              "name": "Digital Marketing",
              "value": 9,
              "unitText": "%"
            },
            {
              "@type": "PropertyValue",
              "name": "Analytics",
              "value": 10,
              "unitText": "%"
            }
          ],
          "inLanguage": "en-IN"
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://www.fostiima.org/placement/final-placements#breadcrumb",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://www.fostiima.org/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Placement",
              "item": "https://www.fostiima.org/placement"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "Final Placements",
              "item": "https://www.fostiima.org/placement/final-placements"
            }
          ]
        },
        // FAQPage built from the FAQ list the page renders
        // (src/data/final-placements-page-content.ts, from the Final Placements DOCX).
        faqPage("https://www.fostiima.org/placement/final-placements", FINAL_PLACEMENTS_FAQS)
      ]
    }
  ],
  "/life-at-fostiima": [
    {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "CollectionPage",
          "@id": "https://www.fostiima.org/life-at-fostiima#webpage",
          "url": "https://www.fostiima.org/life-at-fostiima",
          "name": "Life at FOSTIIMA | Campus Life and Student Activities",
          "description": "Discover life at FOSTIIMA Business School, including academic experiences, brainstorming sessions, global immersion trips, corporate talks, sports and fitness, leadership camps and cultural events.",
          "isPartOf": {
            "@id": "https://www.fostiima.org/#website"
          },
          "inLanguage": "en-IN"
        },
        {
          "@type": "ItemList",
          "@id": "https://www.fostiima.org/life-at-fostiima#activities",
          "name": "Campus Life and Student Activities at FOSTIIMA",
          "description": "A collection of academic, cultural, sports, leadership and industry-related experiences at FOSTIIMA Business School.",
          "itemListOrder": "https://schema.org/ItemListUnordered",
          "numberOfItems": 7,
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Academic Excellence",
              "description": "A contemporary learning environment focused on industry-aligned curriculum, experienced faculty, practical exposure, global perspectives and professional skills."
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Brain Storming",
              "description": "Collaborative brainstorming and idea-driven learning experiences."
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "Global Immersion Trips",
              "description": "International business exposure through educational and industry experiences in Dubai and Malaysia."
            },
            {
              "@type": "ListItem",
              "position": 4,
              "name": "Corporate Talk",
              "description": "Industry leaders and professionals sharing insights and experiences with students."
            },
            {
              "@type": "ListItem",
              "position": 5,
              "name": "Sports and Fitness",
              "description": "Sports, fitness and recreational activities that promote an active campus experience."
            },
            {
              "@type": "ListItem",
              "position": 6,
              "name": "Team Building and Leadership Camp",
              "description": "Collaborative activities designed to strengthen teamwork, leadership and student engagement."
            },
            {
              "@type": "ListItem",
              "position": 7,
              "name": "Cultural Events",
              "description": "Celebrations of festivals, traditions, sports and student experiences at FOSTIIMA Business School."
            }
          ]
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://www.fostiima.org/life-at-fostiima#breadcrumb",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://www.fostiima.org/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Life at FOSTIIMA",
              "item": "https://www.fostiima.org/life-at-fostiima"
            }
          ]
        }
      ]
    }
  ],
  "/conclave-conference": [
    {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "CollectionPage",
          "@id": "https://www.fostiima.org/conclave-conference#webpage",
          "url": "https://www.fostiima.org/conclave-conference",
          "name": "Conclave & Conference | FOSTIIMA Business School",
          "description": "Explore conferences, summits, conclaves and industry-led initiatives organized by FOSTIIMA Business School, bringing together business leaders, academicians, industry experts and thought leaders.",
          "isPartOf": {
            "@id": "https://www.fostiima.org/#website"
          },
          "inLanguage": "en-IN"
        },
        {
          "@type": "ItemList",
          "@id": "https://www.fostiima.org/conclave-conference#events",
          "name": "Conferences and Events at FOSTIIMA Business School",
          "itemListOrder": "https://schema.org/ItemListUnordered",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Margdarshak 4.0"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "FOSTIIMA Convocation 2026"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "Responsible AI Summit 2026"
            },
            {
              "@type": "ListItem",
              "position": 4,
              "name": "Mission AI Sashakt Bharat"
            },
            {
              "@type": "ListItem",
              "position": 5,
              "name": "Margdarshak Awards Ceremony 3.0"
            },
            {
              "@type": "ListItem",
              "position": 6,
              "name": "Margdarshak 2.0 Award Ceremony"
            },
            {
              "@type": "ListItem",
              "position": 7,
              "name": "AIMA's 51st National Management Convention 2024"
            },
            {
              "@type": "ListItem",
              "position": 8,
              "name": "Olympian Manu Bhaker at FOSTIIMA"
            },
            {
              "@type": "ListItem",
              "position": 9,
              "name": "HR Round Table 2024"
            },
            {
              "@type": "ListItem",
              "position": 10,
              "name": "Anil Somani with Ashwini Vaishnaw at Indian Express Adda"
            },
            {
              "@type": "ListItem",
              "position": 11,
              "name": "Exit Poll Discussion"
            },
            {
              "@type": "ListItem",
              "position": 12,
              "name": "Dr. S. Jaishankar at Indian Express Adda"
            },
            {
              "@type": "ListItem",
              "position": 13,
              "name": "Budget 2024 Discussion on ABP News"
            },
            {
              "@type": "ListItem",
              "position": 14,
              "name": "Anil Somani's Conversation with Sadhguru"
            }
          ]
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://www.fostiima.org/conclave-conference#breadcrumb",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://www.fostiima.org/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Conclave & Conference",
              "item": "https://www.fostiima.org/conclave-conference"
            }
          ]
        }
      ]
    }
  ],
  "/margdarshak": [
    {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "CollectionPage",
          "@id": "https://www.fostiima.org/margdarshak#webpage",
          "url": "https://www.fostiima.org/margdarshak",
          "name": "Margdarshak Awards | FOSTIIMA Business School",
          "description": "Discover the Margdarshak Awards instituted by FOSTIIMA Business School to recognize outstanding HR professionals and honour the contributions of the founding faculty of IIM Ahmedabad to management education.",
          "isPartOf": {
            "@id": "https://www.fostiima.org/#website"
          },
          "inLanguage": "en-IN"
        },
        {
          "@type": "ItemList",
          "@id": "https://www.fostiima.org/margdarshak#award-editions",
          "name": "Margdarshak Award Editions",
          "itemListOrder": "https://schema.org/ItemListUnordered",
          "numberOfItems": 4,
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Margdarshak 1"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Margdarshak 2"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "Margdarshak 3"
            },
            {
              "@type": "ListItem",
              "position": 4,
              "name": "Margdarshak 4"
            }
          ]
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://www.fostiima.org/margdarshak#breadcrumb",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://www.fostiima.org/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Margdarshak",
              "item": "https://www.fostiima.org/margdarshak"
            }
          ]
        }
      ]
    }
  ],
  "/contact-us": [
    {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "ContactPage",
          "@id": "https://www.fostiima.org/contact-us#contactpage",
          "url": "https://www.fostiima.org/contact-us",
          "name": "Contact Us | FOSTIIMA Business School",
          "description": "Contact FOSTIIMA Business School for admissions enquiries, program information, general assistance and campus visits.",
          "isPartOf": {
            "@id": "https://www.fostiima.org/#website"
          },
          "inLanguage": "en-IN"
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://www.fostiima.org/contact-us#breadcrumb",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://www.fostiima.org/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Contact Us",
              "item": "https://www.fostiima.org/contact-us"
            }
          ]
        }
      ]
    }
  ],
  "/grievance-helpline": [
    {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          "@id": "https://www.fostiima.org/grievance-helpline#webpage",
          "url": "https://www.fostiima.org/grievance-helpline",
          "name": "Grievance & Helpline | FOSTIIMA Business School",
          "description": "Find grievance redressal information, feedback and suggestions channels, student support contacts, women's helpline numbers and psychological counselling guidance at FOSTIIMA Business School.",
          "isPartOf": {
            "@id": "https://www.fostiima.org/#website"
          },
          "inLanguage": "en-IN"
        },
        {
          "@type": "ItemList",
          "@id": "https://www.fostiima.org/grievance-helpline#support-services",
          "name": "Grievance and Student Support Services",
          "itemListOrder": "https://schema.org/ItemListUnordered",
          "numberOfItems": 5,
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Online Grievance Redressal Committee",
              "description": "Official grievance redressal channel for submitting student grievances."
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Student and Alumni Feedback",
              "description": "Feedback and suggestions channel for students and alumni."
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "Faculty and Staff Feedback",
              "description": "Feedback and suggestions channel for faculty and staff members."
            },
            {
              "@type": "ListItem",
              "position": 4,
              "name": "24X7 Women Helpline",
              "description": "Round-the-clock support contact for women students."
            },
            {
              "@type": "ListItem",
              "position": 5,
              "name": "Psychological Counselling Guidance",
              "description": "Contact information for psychological counselling and student guidance."
            }
          ]
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://www.fostiima.org/grievance-helpline#breadcrumb",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://www.fostiima.org/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Grievance & Helpline",
              "item": "https://www.fostiima.org/grievance-helpline"
            }
          ]
        }
      ]
    }
  ],
  // Openings list built from the openings the page shows (src/data/careers.ts),
  // the client's source of truth. The document's roles (Assistant/Associate
  // Professor, Professor, Placement Officer) and its CollectionPage
  // "description" naming them are not used. No JobPosting markup: the page
  // gives no posting or closing dates, which JobPosting needs.
  "/careers": [
    {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "CollectionPage",
          "@id": "https://www.fostiima.org/careers#webpage",
          "url": "https://www.fostiima.org/careers",
          "name": "Careers | Join FOSTIIMA Business School",
          "isPartOf": {
            "@id": "https://www.fostiima.org/#website"
          },
          "inLanguage": "en-IN"
        },
        ...(careerOpenings.length > 0
          ? [
              {
                "@type": "ItemList",
                "@id": "https://www.fostiima.org/careers#job-opportunities",
                "name": "Career Opportunities at FOSTIIMA Business School",
                "itemListOrder": "https://schema.org/ItemListUnordered",
                "numberOfItems": careerOpenings.length,
                "itemListElement": careerOpenings.map((opening, index) => ({
                  "@type": "ListItem",
                  "position": index + 1,
                  "name": opening.title,
                  "description": opening.description
                }))
              }
            ]
          : []),
        {
          "@type": "BreadcrumbList",
          "@id": "https://www.fostiima.org/careers#breadcrumb",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://www.fostiima.org/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Careers",
              "item": "https://www.fostiima.org/careers"
            }
          ]
        }
      ]
    }
  ],
  "/awards-accreditation": [
    {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "CollectionPage",
          "@id": "https://www.fostiima.org/awards-accreditation#webpage",
          "url": "https://www.fostiima.org/awards-accreditation",
          "name": "Awards & Accreditations | FOSTIIMA Business School",
          "description": "View the AICTE approval records, NBA-related documentation and institutional recognition information published by FOSTIIMA Business School.",
          "isPartOf": {
            "@id": "https://www.fostiima.org/#website"
          },
          "inLanguage": "en-IN"
        },
        {
          "@type": "ItemList",
          "@id": "https://www.fostiima.org/awards-accreditation#approval-records",
          "name": "FOSTIIMA Business School Approval and Accreditation Records",
          "itemListOrder": "https://schema.org/ItemListUnordered",
          "numberOfItems": 3,
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "NBA 2025-26 Online Application",
              "description": "Institutional online application submitted for extension of approval."
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "AICTE Approval 2026-27",
              "description": "Online application of the institution submitted for extension of approval for the academic year 2026-27."
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "AICTE Approval 2025-26",
              "description": "Online application of the institution submitted for extension of approval for the academic year 2025-26."
            }
          ]
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://www.fostiima.org/awards-accreditation#breadcrumb",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://www.fostiima.org/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Awards & Accreditations",
              "item": "https://www.fostiima.org/awards-accreditation"
            }
          ]
        },
        // FAQPage built from the FAQ list the page renders (AwardsAccreditationFaqs;
        // DOCX "Awards & Accreditations Page – SEO Content & Replacement Guide", section 3).
        faqPage("https://www.fostiima.org/awards-accreditation", AWARDS_FAQS)
      ]
    }
  ],
  // HELD: Dataset "temporalCoverage": "2020-2025". It is not an ISO 8601
  // interval ("YYYY/YYYY"), and the page's intake table covers 2019-20 to
  // 2024-25, so the intended range needs confirming.
  "/nirf": [
    {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          "@id": "https://www.fostiima.org/nirf#webpage",
          "url": "https://www.fostiima.org/nirf",
          "name": "NIRF 2026 | FOSTIIMA Business School",
          "description": "Explore FOSTIIMA Business School's submitted NIRF 2026 institutional data, including academic intake, student strength, placements, financial resources, research, consultancy, accessibility and faculty details.",
          "isPartOf": {
            "@id": "https://www.fostiima.org/#website"
          },
          "publisher": {
            "@id": "https://www.fostiima.org/#organization"
          }
        },
        {
          "@type": "Dataset",
          "@id": "https://www.fostiima.org/nirf#dataset",
          "name": "FOSTIIMA Business School NIRF 2026 Institutional Data",
          "description": "Institutional data submitted by FOSTIIMA Business School for the National Institutional Ranking Framework (NIRF) 2026. The data includes sanctioned academic intake, actual student strength, tuition fee reimbursement, placement and higher studies information, financial expenditure, sponsored research, consultancy projects, management development programs, accessibility facilities and faculty details.",
          "url": "https://www.fostiima.org/nirf",
          "identifier": "IR-M-S-766",
          "keywords": [
            "NIRF 2026",
            "National Institutional Ranking Framework",
            "FOSTIIMA Business School",
            "Academic Intake",
            "Student Strength",
            "Placement Data",
            "Financial Resources",
            "Sponsored Research",
            "Consultancy Projects",
            "Faculty Details"
          ],
          "spatialCoverage": {
            "@type": "Place",
            "name": "New Delhi, India"
          },
          "creator": {
            "@type": "Organization",
            "name": "FOSTIIMA Business School"
          }
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://www.fostiima.org/nirf#breadcrumb",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://www.fostiima.org/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "NIRF",
              "item": "https://www.fostiima.org/nirf"
            }
          ]
        }
      ]
    }
  ],
  // BlogPosting and FAQPage for this CMS post, values as supplied. Rendered by
  // src/app/(site)/blog/[slug]/page.tsx only while the post is published.
  "/blog/pgdm-business-analytics-syllabus-skills-career-scope": [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.fostiima.org/blog/pgdm-business-analytics-syllabus-skills-career-scope"
      },
      "headline": "PGDM Business Analytics in Delhi: Syllabus, Skills, Fees & Career Scope",
      "alternativeHeadline": "PGDM Business Analytics in Delhi: Syllabus, Fees & Career Scope",
      "description": "Explore PGDM Business Analytics in Delhi: syllabus, skills, Fostiima Business School PGDM fees, CUET PG MBA syllabus link and career scope.",
      "image": {
        "@type": "ImageObject",
        "url": "https://bdaddtyz0jzeqxij.public.blob.vercel-storage.com/blog/images/1796821513193-aEWNevqZOjWNSywRRF4dTcmdF9o4l1.webp"
      },
      "author": {
        "@type": "Organization",
        "name": "FOSTIIMA Business School",
        "url": "https://www.fostiima.org/"
      },
      "publisher": {
        "@type": "EducationalOrganization",
        "name": "FOSTIIMA Business School",
        "url": "https://www.fostiima.org/",
        "logo": {
          "@type": "ImageObject",
          "url": "https://www.fostiima.org/logo.webp"
        }
      },
      // datePublished / dateModified: added from the database when the page
      // renders (withBlogPostingDates in src/lib/blog-date.ts).
      "articleSection": "PGDM",
      "inLanguage": "en-IN",
      "keywords": "PGDM Business Analytics, PGDM course in Delhi, PGDM Business Analytics syllabus, Fostiima Business School PGDM fees, CUET PG MBA syllabus, business analytics career scope"
    },
    // FAQPage: the five questions and answers in the post's visible
    // "Frequently Asked Questions" section, word for word.
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is PGDM in Business Analytics?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It is a two-year postgraduate diploma in management with a specialisation in data analytics. You study management fundamentals and then learn tools such as Excel, SQL, Python and Power BI to support business decisions."
          }
        },
        {
          "@type": "Question",
          "name": "What are the Fostiima Business School PGDM fees?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The current fee, payment details and inclusions are listed on the Fostiima fee structure page. Fees can change between batches, so confirm the latest amount with the admissions team before applying."
          }
        },
        {
          "@type": "Question",
          "name": "Is PGDM equal to an MBA?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "PGDM is awarded by autonomous institutes approved by AICTE, while MBA is a university degree. Employers generally value both for management roles, and many PGDM programmes are known for industry-aligned curriculum. If degree equivalence matters for higher studies or government jobs, check with the Association of Indian Universities."
          }
        },
        {
          "@type": "Question",
          "name": "Does the CUET PG MBA syllabus help with a business analytics career?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It helps indirectly. The syllabus covers quantitative ability, logical reasoning and data interpretation, which build the numerical comfort needed for analytics subjects. It is an entrance-exam syllabus, not a career curriculum."
          }
        },
        {
          "@type": "Question",
          "name": "What jobs can I get after PGDM Business Analytics?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Typical roles include business analyst, data analyst, marketing analyst, financial analyst, operations analyst and business intelligence developer. Roles and pay depend on your skills, projects, internship and the hiring company."
          }
        }
      ]
    }
  ],
  // BlogPosting and FAQPage for this CMS post, from its visible title, banner
  // paragraph and FAQs after the DOCX update of 2026-12-19
  // (src/data/best-mba-colleges-delhi-blog-content.ts). Rendered by
  // src/app/(site)/blog/[slug]/page.tsx only while the post is published.
  [BEST_MBA_DELHI_BLOG_PATH]: [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": `https://www.fostiima.org${BEST_MBA_DELHI_BLOG_PATH}`
      },
      "headline": BEST_MBA_DELHI_BLOG.headline,
      "description": BEST_MBA_DELHI_BLOG.description,
      "image": {
        "@type": "ImageObject",
        "url": BEST_MBA_DELHI_BLOG.image
      },
      "author": {
        "@type": "Organization",
        "name": "FOSTIIMA Business School",
        "url": "https://www.fostiima.org/"
      },
      "publisher": {
        "@type": "EducationalOrganization",
        "name": "FOSTIIMA Business School",
        "url": "https://www.fostiima.org/",
        "logo": {
          "@type": "ImageObject",
          "url": "https://www.fostiima.org/logo.webp"
        }
      },
      // datePublished / dateModified: added from the database when the page
      // renders (withBlogPostingDates in src/lib/blog-date.ts).
      "articleSection": BEST_MBA_DELHI_BLOG.category,
      "inLanguage": "en-IN",
      "keywords": BEST_MBA_DELHI_BLOG.keywords
    },
    {
      "@context": "https://schema.org",
      ...faqPage(`https://www.fostiima.org${BEST_MBA_DELHI_BLOG_PATH}`, BEST_MBA_DELHI_FAQS)
    }
  ],
  // BlogPosting and FAQPage for the Blog 3 CMS post
  // (src/data/mba-entrance-exams-2027-blog-content.ts, from
  // FOSTIIMA_Blog_3_MBA_Entrance_Exams_2027_FINAL.docx). Rendered by
  // src/app/(site)/blog/[slug]/page.tsx only while the post is published.
  // datePublished, dateModified and image are not written here: the page adds
  // them from the database (publishedAt, updatedAt and the stored cover image;
  // withBlogPostingDates and withBlogPostingImage). The FAQPage uses the same
  // six questions and answers as the visible FAQ section, without the visible
  // "Q1."–"Q6." numbering.
  [MBA_ENTRANCE_EXAMS_2027_PATH]: [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "@id": `${MBA_ENTRANCE_EXAMS_2027_URL}#blogposting`,
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": MBA_ENTRANCE_EXAMS_2027_URL
      },
      "url": MBA_ENTRANCE_EXAMS_2027_URL,
      "headline": MBA_ENTRANCE_EXAMS_2027_BLOG.headline,
      "description": MBA_ENTRANCE_EXAMS_2027_BLOG.metaDescription,
      "author": {
        "@type": "Organization",
        "name": "FOSTIIMA Business School",
        "url": "https://www.fostiima.org/"
      },
      "publisher": {
        "@type": "EducationalOrganization",
        "name": "FOSTIIMA Business School",
        "url": "https://www.fostiima.org/",
        "logo": {
          "@type": "ImageObject",
          "url": "https://www.fostiima.org/logo.webp"
        }
      },
      "articleSection": MBA_ENTRANCE_EXAMS_2027_BLOG.category,
      "inLanguage": "en-IN",
      "keywords": MBA_ENTRANCE_EXAMS_2027_BLOG.keywords.join(", ")
    },
    {
      "@context": "https://schema.org",
      ...faqPage(
        MBA_ENTRANCE_EXAMS_2027_URL,
        MBA_ENTRANCE_EXAMS_2027_FAQS.map((faq) => ({
          ...faq,
          question: faq.question.replace(/^Q\d+\.\s+/, ""),
        })),
      )
    }
  ],
  // BlogPosting and FAQPage for this CMS post, values as supplied by the client
  // (2026-12-21). The five FAQs match the post's visible FAQ section word for
  // word. Rendered by src/app/(site)/blog/[slug]/page.tsx only while the post
  // is published.
  "/blog/mba-colleges-in-delhi-with-low-fees": [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "@id": "https://www.fostiima.org/blog/mba-colleges-in-delhi-with-low-fees#blogposting",
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.fostiima.org/blog/mba-colleges-in-delhi-with-low-fees"
      },
      "url": "https://www.fostiima.org/blog/mba-colleges-in-delhi-with-low-fees",
      "headline": "Affordable MBA Colleges in Delhi 2027: Fees, Admission and Value Compared",
      "description": "Looking for an affordable MBA in Delhi? Compare MBA fees in Delhi, understand what drives the cost, and learn how to get admission without overspending.",
      "image": [
        "https://bdaddtyz0jzeqxij.public.blob.vercel-storage.com/blog/images/1797400862504-Ki3dc4JJLQ0eJhianSred9cT9dnrax.webp"
      ],
      // datePublished / dateModified: added from the database when the page
      // renders (withBlogPostingDates in src/lib/blog-date.ts).
      "inLanguage": "en-IN",
      "articleSection": "MBA",
      "author": {
        "@type": "Organization",
        "name": "FOSTIIMA Business School",
        "url": "https://www.fostiima.org/"
      },
      "publisher": {
        "@type": "Organization",
        "name": "FOSTIIMA Business School",
        "url": "https://www.fostiima.org/",
        "logo": {
          "@type": "ImageObject",
          "url": "https://www.fostiima.org/logo.webp"
        }
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": "https://www.fostiima.org/blog/mba-colleges-in-delhi-with-low-fees#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Which MBA college in Delhi has the lowest fees?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Government and university-run departments are generally the most affordable, followed by value-focused private PGDM institutes. Fees change yearly, so verify on each official site."
          }
        },
        {
          "@type": "Question",
          "name": "What is the average MBA fee in Delhi?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It can range from about ₹1 lakh at public institutions to ₹12 lakh or more at premium private schools for the full programme."
          }
        },
        {
          "@type": "Question",
          "name": "Can I get an MBA in Delhi without CAT?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Many institutes accept other national or state-level exams such as MAT, CMAT, XAT or ATMA, along with their own selection process."
          }
        },
        {
          "@type": "Question",
          "name": "Are low-fee MBA colleges good for placements?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Not necessarily weaker. Evaluate placement records, recruiter quality and internship exposure rather than fees alone."
          }
        },
        {
          "@type": "Question",
          "name": "Is an education loan available for MBA in Delhi?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, most banks fund MBA programmes at approved institutes, and many colleges help with the paperwork."
          }
        }
      ]
    }
  ],
  // BlogPosting and FAQPage for the Blog 4 CMS post (FOSTIIMA Business School
  // guide), values as supplied (2026-12-31). The image is the post's stored
  // cover image. The seven FAQs match the post's visible FAQ section word for
  // word, without the visible "Q1."–"Q7." numbering. Rendered by
  // src/app/(site)/blog/[slug]/page.tsx only while the post is published.
  "/blog/fostiima-business-school-fees-placements-admission-guide": [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "@id": "https://www.fostiima.org/blog/fostiima-business-school-fees-placements-admission-guide#blogposting",
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.fostiima.org/blog/fostiima-business-school-fees-placements-admission-guide"
      },
      "url": "https://www.fostiima.org/blog/fostiima-business-school-fees-placements-admission-guide",
      "headline": "FOSTIIMA Business School, Dwarka: Fees, Placements, Admission and Campus Guide for 2027",
      "description": "Everything aspirants ask about FOSTIIMA Business School in Dwarka, Delhi: PGDM programmes, fees, placements, cut-off, location and how to apply.",
      "image": "https://bdaddtyz0jzeqxij.public.blob.vercel-storage.com/blog/images/1798701153773-o6FWhDvcX8voL8rEnjcV6t9jhX3JdY.webp",
      // datePublished / dateModified: added from the database when the page
      // renders (withBlogPostingDates in src/lib/blog-date.ts).
      "inLanguage": "en-IN",
      "articleSection": "PGDM",
      "author": {
        "@type": "Organization",
        "name": "FOSTIIMA Business School",
        "url": "https://www.fostiima.org/"
      },
      "publisher": {
        "@type": "Organization",
        "name": "FOSTIIMA Business School",
        "url": "https://www.fostiima.org/",
        "logo": {
          "@type": "ImageObject",
          "url": "https://www.fostiima.org/logo.webp"
        }
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": "https://www.fostiima.org/blog/fostiima-business-school-fees-placements-admission-guide#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is FOSTIIMA Business School?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "FOSTIIMA Business School, also searched as FBS, is a management institute in Dwarka, New Delhi. It offers a two-year AICTE-approved PGDM with specialisations in areas such as marketing, finance, human resource management and analytics."
          }
        },
        {
          "@type": "Question",
          "name": "Where is FOSTIIMA Business School located?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "FOSTIIMA Business School is in Dwarka, New Delhi. The full address, map and nearest metro details are on the Contact Us page of the website."
          }
        },
        {
          "@type": "Question",
          "name": "Is FOSTIIMA Business School AICTE approved?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, the PGDM programme is AICTE approved. Approval records are shown on the awards and accreditation page, and you can also verify them on the official AICTE website."
          }
        },
        {
          "@type": "Question",
          "name": "What is the PGDM fee at FOSTIIMA for the 2027–29 batch?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The total fee, instalment schedule and inclusions for the 2027–29 batch are published on the fee structure page, which is updated for each admission cycle."
          }
        },
        {
          "@type": "Question",
          "name": "What is the average package at FOSTIIMA?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Verified average and highest package figures are published in the latest placement report on the placement page. Compare the average and the median, not just the highest offer."
          }
        },
        {
          "@type": "Question",
          "name": "Which entrance exams are accepted at FOSTIIMA?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The accepted entrance scores, documents and the group discussion and interview stages are listed on the How to Apply page, which is updated for each admission cycle."
          }
        },
        {
          "@type": "Question",
          "name": "Which PGDM specialisations does FOSTIIMA offer?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "FOSTIIMA offers PGDM specialisations including marketing management, finance, human resource management, and AI and analytics with operations, along with business analytics."
          }
        }
      ]
    }
  ],
};
