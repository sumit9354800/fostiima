import { describe, test } from "node:test";
import assert from "node:assert/strict";

import { PAGE_STRUCTURED_DATA } from "@/config/structured-data";
import { getCanonicalUrl } from "@/lib/seo";

// The post body is in the CMS database. These tests cover the JSON-LD in code:
// it must equal the client-supplied BlogPosting and FAQPage objects
// (2026-12-21), and its FAQs must equal the post's visible FAQ section.

const PATH = "/blog/mba-colleges-in-delhi-with-low-fees";
const URL = "https://www.fostiima.org/blog/mba-colleges-in-delhi-with-low-fees";

// The five FAQs as shown on the live post on 2026-12-21 (question = H3,
// answer = the paragraph under it).
const VISIBLE_FAQS: readonly (readonly [string, string])[] = [
  [
    "Which MBA college in Delhi has the lowest fees?",
    "Government and university-run departments are generally the most affordable, followed by value-focused private PGDM institutes. Fees change yearly, so verify on each official site.",
  ],
  [
    "What is the average MBA fee in Delhi?",
    "It can range from about ₹1 lakh at public institutions to ₹12 lakh or more at premium private schools for the full programme.",
  ],
  [
    "Can I get an MBA in Delhi without CAT?",
    "Yes. Many institutes accept other national or state-level exams such as MAT, CMAT, XAT or ATMA, along with their own selection process.",
  ],
  [
    "Are low-fee MBA colleges good for placements?",
    "Not necessarily weaker. Evaluate placement records, recruiter quality and internship exposure rather than fees alone.",
  ],
  [
    "Is an education loan available for MBA in Delhi?",
    "Yes, most banks fund MBA programmes at approved institutes, and many colleges help with the paperwork.",
  ],
];

// Client-supplied objects, verbatim.
const SUPPLIED_BLOG_POSTING = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "@id": "https://www.fostiima.org/blog/mba-colleges-in-delhi-with-low-fees#blogposting",
  "mainEntityOfPage": {
    "@type": "WebPage",
    "@id": "https://www.fostiima.org/blog/mba-colleges-in-delhi-with-low-fees",
  },
  "url": "https://www.fostiima.org/blog/mba-colleges-in-delhi-with-low-fees",
  "headline": "Affordable MBA Colleges in Delhi 2027: Fees, Admission and Value Compared",
  "description": "Looking for an affordable MBA in Delhi? Compare MBA fees in Delhi, understand what drives the cost, and learn how to get admission without overspending.",
  "image": [
    "https://bdaddtyz0jzeqxij.public.blob.vercel-storage.com/blog/images/1797400862504-Ki3dc4JJLQ0eJhianSred9cT9dnrax.webp",
  ],
  "datePublished": "2026-12-16T00:00:00+05:30",
  "dateModified": "2026-12-16T00:00:00+05:30",
  "inLanguage": "en-IN",
  "articleSection": "MBA",
  "author": {
    "@type": "Organization",
    "name": "FOSTIIMA Business School",
    "url": "https://www.fostiima.org/",
  },
  "publisher": {
    "@type": "Organization",
    "name": "FOSTIIMA Business School",
    "url": "https://www.fostiima.org/",
    "logo": {
      "@type": "ImageObject",
      "url": "https://www.fostiima.org/logo.webp",
    },
  },
};

const SUPPLIED_FAQ_PAGE = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://www.fostiima.org/blog/mba-colleges-in-delhi-with-low-fees#faq",
  "mainEntity": VISIBLE_FAQS.map(([name, text]) => ({
    "@type": "Question",
    "name": name,
    "acceptedAnswer": { "@type": "Answer", "text": text },
  })),
};

describe("Low-fee MBA colleges in Delhi blog: structured data", () => {
  const entry = PAGE_STRUCTURED_DATA[PATH];

  test("the post has exactly one BlogPosting and one FAQPage", () => {
    assert.ok(entry, "entry exists");
    assert.deepEqual(
      entry.map((item) => item["@type"]),
      ["BlogPosting", "FAQPage"],
    );
  });

  test("BlogPosting equals the supplied object, less its dates (added from the database)", () => {
    const { datePublished, dateModified, ...rest } = SUPPLIED_BLOG_POSTING;

    assert.ok(datePublished && dateModified);
    assert.deepEqual(entry[0], rest);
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

  test("the JSON-LD round-trips through JSON unchanged", () => {
    assert.deepEqual(JSON.parse(JSON.stringify(entry)), entry);
  });
});
