import { describe, test } from "node:test";
import assert from "node:assert/strict";

import { PAGE_STRUCTURED_DATA } from "@/config/structured-data";
import { withBlogPostingDates } from "@/lib/blog-date";
import { withBlogPostingImage } from "@/lib/blog-structured-data";
import { getCanonicalUrl } from "@/lib/seo";

// Blog 4, "FOSTIIMA Business School, Dwarka: Fees, Placements, Admission and
// Campus Guide for 2027". The post body is in the CMS database. These tests
// cover the JSON-LD in code: it must equal the supplied BlogPosting and FAQPage
// objects (2026-12-31), and its FAQs must equal the post's visible FAQ section.

const PATH = "/blog/fostiima-business-school-fees-placements-admission-guide";
const URL = "https://www.fostiima.org/blog/fostiima-business-school-fees-placements-admission-guide";
const COVER_IMAGE =
  "https://bdaddtyz0jzeqxij.public.blob.vercel-storage.com/blog/images/1798701153773-o6FWhDvcX8voL8rEnjcV6t9jhX3JdY.webp";

// The seven FAQs as shown on the live post on 2026-12-31 (question = H3
// without its "Qn." prefix, answer = the paragraph under it).
const VISIBLE_FAQS: readonly (readonly [string, string])[] = [
  [
    "What is FOSTIIMA Business School?",
    "FOSTIIMA Business School, also searched as FBS, is a management institute in Dwarka, New Delhi. It offers a two-year AICTE-approved PGDM with specialisations in areas such as marketing, finance, human resource management and analytics.",
  ],
  [
    "Where is FOSTIIMA Business School located?",
    "FOSTIIMA Business School is in Dwarka, New Delhi. The full address, map and nearest metro details are on the Contact Us page of the website.",
  ],
  [
    "Is FOSTIIMA Business School AICTE approved?",
    "Yes, the PGDM programme is AICTE approved. Approval records are shown on the awards and accreditation page, and you can also verify them on the official AICTE website.",
  ],
  [
    "What is the PGDM fee at FOSTIIMA for the 2027–29 batch?",
    "The total fee, instalment schedule and inclusions for the 2027–29 batch are published on the fee structure page, which is updated for each admission cycle.",
  ],
  [
    "What is the average package at FOSTIIMA?",
    "Verified average and highest package figures are published in the latest placement report on the placement page. Compare the average and the median, not just the highest offer.",
  ],
  [
    "Which entrance exams are accepted at FOSTIIMA?",
    "The accepted entrance scores, documents and the group discussion and interview stages are listed on the How to Apply page, which is updated for each admission cycle.",
  ],
  [
    "Which PGDM specialisations does FOSTIIMA offer?",
    "FOSTIIMA offers PGDM specialisations including marketing management, finance, human resource management, and AI and analytics with operations, along with business analytics.",
  ],
];

// Supplied BlogPosting, without dates: those come from the database.
const SUPPLIED_BLOG_POSTING = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "@id": `${URL}#blogposting`,
  "mainEntityOfPage": { "@type": "WebPage", "@id": URL },
  "url": URL,
  "headline": "FOSTIIMA Business School, Dwarka: Fees, Placements, Admission and Campus Guide for 2027",
  "description":
    "Everything aspirants ask about FOSTIIMA Business School in Dwarka, Delhi: PGDM programmes, fees, placements, cut-off, location and how to apply.",
  "image": COVER_IMAGE,
  "inLanguage": "en-IN",
  "articleSection": "PGDM",
  "author": {
    "@type": "Organization",
    "name": "FOSTIIMA Business School",
    "url": "https://www.fostiima.org/",
  },
  "publisher": {
    "@type": "Organization",
    "name": "FOSTIIMA Business School",
    "url": "https://www.fostiima.org/",
    "logo": { "@type": "ImageObject", "url": "https://www.fostiima.org/logo.webp" },
  },
};

const SUPPLIED_FAQ_PAGE = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${URL}#faq`,
  "mainEntity": VISIBLE_FAQS.map(([name, text]) => ({
    "@type": "Question",
    "name": name,
    "acceptedAnswer": { "@type": "Answer", "text": text },
  })),
};

describe("FOSTIIMA Business School guide blog (Blog 4): structured data", () => {
  const entry = PAGE_STRUCTURED_DATA[PATH];

  test("the post has exactly one BlogPosting and one FAQPage", () => {
    assert.ok(entry, "entry exists");
    assert.deepEqual(
      entry.map((item) => item["@type"]),
      ["BlogPosting", "FAQPage"],
    );
  });

  test("BlogPosting equals the supplied object and writes no dates of its own", () => {
    assert.deepEqual(entry[0], SUPPLIED_BLOG_POSTING);
    assert.ok(!("datePublished" in entry[0]));
    assert.ok(!("dateModified" in entry[0]));
  });

  test("FAQPage equals the supplied object", () => {
    assert.deepEqual(entry[1], SUPPLIED_FAQ_PAGE);
  });

  test("FAQPage questions and answers equal the visible FAQs, in order", () => {
    const faqs = (entry[1].mainEntity as { name: string; acceptedAnswer: { text: string } }[])
      .map((q) => [q.name, q.acceptedAnswer.text]);
    assert.deepEqual(faqs, VISIBLE_FAQS);
  });

  test("schema URLs match the page's canonical URL", () => {
    assert.equal(getCanonicalUrl(PATH), URL);
    const posting = entry[0] as { url: string; mainEntityOfPage: { "@id": string }; "@id": string };
    assert.equal(posting.url, URL);
    assert.equal(posting.mainEntityOfPage["@id"], URL);
    assert.equal(posting["@id"], `${URL}#blogposting`);
    assert.equal(entry[1]["@id"], `${URL}#faq`);
  });

  test("as rendered: dates from publishedAt and updatedAt in IST, image kept, FAQPage unchanged", () => {
    // The stored values of the post (2026-12-31), as Prisma returns them.
    const publishedAt = new Date("2026-12-31T07:21:10.970Z");
    const updatedAt = new Date("2026-12-31T07:21:11.240Z");
    const rendered = withBlogPostingImage(
      withBlogPostingDates(entry, publishedAt, updatedAt),
      COVER_IMAGE,
    );

    assert.equal(rendered[0].datePublished, "2026-12-31T12:51:10+05:30");
    assert.equal(rendered[0].dateModified, "2026-12-31T12:51:11+05:30");
    assert.equal(rendered[0].image, COVER_IMAGE);
    assert.deepEqual(rendered[1], SUPPLIED_FAQ_PAGE);
  });

  test("the JSON-LD round-trips through JSON unchanged", () => {
    assert.deepEqual(JSON.parse(JSON.stringify(entry)), entry);
  });
});
