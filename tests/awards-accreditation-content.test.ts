import { describe, test } from "node:test";
import assert from "node:assert/strict";

import { ADMISSIONS_PHONE } from "@/config/contact";
import { PAGE_STRUCTURED_DATA } from "@/config/structured-data";
import { accreditations } from "@/data/awards-accreditation";
import * as page from "@/data/awards-accreditation-page-content";

// /awards-accreditation copy from "Awards & Accreditations Page – SEO Content
// & Replacement Guide.docx". Expected strings are the document's, as written.

describe("Awards & Accreditations page: DOCX replacements", () => {
  test("H1, hero paragraph and Approval Records paragraph read as in the document", () => {
    assert.equal(page.AWARDS_HERO.h1, "Awards & Accreditations – AICTE Approved Institute in Delhi");
    assert.ok(page.AWARDS_HERO.h1.includes(page.AWARDS_HERO.h1Accent));
    assert.ok(page.AWARDS_HERO.intro.startsWith("Awards and accreditations reflect the recognition an institute has earned from national education bodies."));
    assert.ok(page.AWARDS_HERO.intro.endsWith("This page brings together its NBA record and its AICTE Extension of Approval records for each academic year."));
    assert.equal(
      page.APPROVAL_RECORDS_INTRO,
      "Below are FOSTIIMA’s NBA record for 2025–26 and its AICTE Extension of Approval records for the academic years 2025–26 and 2026–27.",
    );
  });

  test("the three cards (kept as they are) are the records the copy describes", () => {
    assert.deepEqual(
      accreditations.map((item) => `${item.title} ${item.year}`),
      ["NBA 2025-26", "AICTE APPROVAL 2026-27", "AICTE APPROVAL 2025-26"],
    );
    assert.ok(accreditations[1].description.includes("Extension of Approval for the Academic Year 2026-27"));
    assert.ok(accreditations.every((item) => item.logo.startsWith("/badge/")));
  });
});

describe("Awards & Accreditations page: FAQs", () => {
  test("heading and six questions as in the document, unique ids", () => {
    assert.equal(page.AWARDS_FAQ_HEADING, "Frequently Asked Questions about FOSTIIMA as an AICTE Approved Institute in Delhi");
    assert.deepEqual(
      page.AWARDS_FAQS.map((faq) => faq.question),
      [
        "Is FOSTIIMA an AICTE approved institute in Delhi?",
        "Which AICTE approval records are available on this page?",
        "What does the AICTE Approval 2026–27 record show?",
        "Does FOSTIIMA have an NBA record?",
        "Where is this AICTE approved institute in Delhi located?",
        "How can I contact FOSTIIMA about its approvals and accreditations?",
      ],
    );
    assert.equal(new Set(page.AWARDS_FAQS.map((faq) => faq.id)).size, 6);
  });

  test("address and contact answers as in the document; phone matches the site's", () => {
    assert.equal(page.AWARDS_FAQS[4].answer, "FOSTIIMA Business School is at Plot No. HAF-1, Dwarka Sector 9, New Delhi – 110077.");
    assert.equal(
      page.AWARDS_FAQS[5].answer,
      "Email admissions@fostiima.org or call +91-76783 91245 or 011-46126000, between 9:00 am and 6:00 pm.",
    );
    assert.ok(page.AWARDS_FAQS[5].answer.includes(ADMISSIONS_PHONE.display));
  });

  test("FAQPage JSON-LD mirrors the visible FAQs; existing nodes kept", () => {
    const graph = (PAGE_STRUCTURED_DATA["/awards-accreditation"]?.[0]?.["@graph"] ?? []) as Record<string, unknown>[];
    assert.deepEqual(graph.map((node) => node["@type"]), ["CollectionPage", "ItemList", "BreadcrumbList", "FAQPage"]);
    const faqPage = graph[3] as { "@id": string; mainEntity: { name: string; acceptedAnswer: { text: string } }[] };
    assert.equal(faqPage["@id"], "https://www.fostiima.org/awards-accreditation#faq");
    assert.deepEqual(
      faqPage.mainEntity.map((entry) => [entry.name, entry.acceptedAnswer.text]),
      page.AWARDS_FAQS.map((faq) => [faq.question, faq.answer]),
    );
  });
});
