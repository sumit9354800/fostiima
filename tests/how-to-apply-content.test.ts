// /how-to-apply content from "How to Apply Page – SEO Content & Replacement
// Guide.docx". Run: npm test

import { describe, test } from "node:test";
import assert from "node:assert/strict";

import { howToApplyData as page } from "../src/data/how-to-apply";
import { PAGE_SEO } from "../src/config/page-seo";

describe("How to Apply page content", () => {
  test("headings are the document's", () => {
    assert.equal(`${page.hero.lead} ${page.hero.accent}`, "MBA Admission in Delhi: How to Apply to FOSTIIMA Business School");
    assert.equal(page.requirementsSection.heading, "Documents Required for MBA Admission in Delhi at FOSTIIMA");
    assert.deepEqual(
      page.applicationRequirements.map((item) => item.title),
      ["Application Form", "Academic Transcripts", "Passport-Size Photographs", "Entrance Exam Score Sheets"],
    );
    assert.equal(page.applicationRequirements[3].description, "Photocopies of the CAT / XAT / CMAT / FEAT Score Sheets.");
    assert.equal(page.submission.title, "How to Submit Your Application");
    assert.equal(page.applicationKit.title, "Application Kit and Fee");
    assert.equal(page.pgdm.title, "Post Graduate Diploma in Management (PGDM) at FOSTIIMA");
    assert.equal(page.pgdm.programLine.heading, "Two-Year, Full-Time PGDM Program");
    assert.equal(page.admissionProcess.title, "PGDM Admission Process in Delhi: Selection Stages");
    assert.equal(page.workExperience.title, "Admission Criteria: How Applicants Are Evaluated");
    assert.equal(page.feat.title, "FEAT: FOSTIIMA Eligibility and Aptitude Test");
    assert.equal(page.faqs.heading, "Frequently Asked Questions About MBA Admission in Delhi");
  });

  test("six FAQs with unique questions; no placeholder from the document", () => {
    assert.equal(page.faqs.items.length, 6);
    assert.equal(new Set(page.faqs.items.map((faq) => faq.question)).size, 6);
    const strings = (value: unknown): string[] =>
      typeof value === "string" ? [value] : value && typeof value === "object" ? Object.values(value).flatMap(strings) : [];
    assert.doesNotMatch(strings(page).join("\n"), /\[|\]|Add the actual|paste this|CURRENT TEXT/);
  });

  test("metadata still comes from the SEO sheet through withPageSeo (the document gives none)", () => {
    assert.equal(PAGE_SEO["/how-to-apply"]?.title, "MBA Admission Delhi: How to Apply | Fostiima");
  });
});
