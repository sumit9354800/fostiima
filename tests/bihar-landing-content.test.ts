import { describe, test } from "node:test";
import assert from "node:assert/strict";

import { SITE_ROUTES } from "@/config/site-routes";
import { PAGE_STRUCTURED_DATA } from "@/config/structured-data";
import * as page from "@/data/bihar-landing-content";
import { feeStructureData } from "@/data/fee-structure";

// The page text is copied from "Best PGDM College in Delhi NCR for Bihar
// Students.docx". These tests keep the copy free of the document's author
// notes and check that its figures still match the site's own data.

/** Every string in the page content, for text checks (not the JSON punctuation). */
function strings(value: unknown): string[] {
  if (typeof value === "string") return [value];
  if (Array.isArray(value)) return value.flatMap(strings);
  if (value && typeof value === "object") return Object.values(value).flatMap(strings);
  return [];
}
const pageText = strings(page).join("\n");
const digits = (value: string) => value.replace(/\D/g, "");

describe("Bihar landing page: route and metadata", () => {
  test("the route is listed in the site routes (HTML sitemap)", () => {
    assert.ok((SITE_ROUTES as readonly string[]).includes(page.BIHAR_PATH));
  });

  test("title and description are the document's; both fit search-result lengths", () => {
    assert.equal(page.BIHAR_SEO.title, "Best PGDM Colleges in Delhi NCR for Bihar Students | FOSTIIMA");
    assert.ok(page.BIHAR_SEO.title.length <= 65, `title is ${page.BIHAR_SEO.title.length} characters`);
    assert.ok(page.BIHAR_SEO.description.length <= 160, `description is ${page.BIHAR_SEO.description.length} characters`);
  });
});

describe("Bihar landing page: DOCX copy", () => {
  test("no author notes, placeholders or Haryana text are left in the page text", () => {
    assert.doesNotMatch(pageText, /CONFIRM|\[|\]|------/);
    assert.doesNotMatch(pageText, /Confirm(ed)? (batch|criteria|or remove)|trimester|Admission Day|hostel availability is confirmed/i);
    assert.doesNotMatch(pageText, /Haryana|Rohtak/i);
  });

  test("list and table sizes match the document", () => {
    assert.equal(page.BIHAR_WHY.points.length, 4);
    assert.equal(page.BIHAR_COMPARE.checks.length, 4);
    assert.equal(page.BIHAR_PROGRAMME.specialisations.length, 5);
    assert.equal(page.BIHAR_PROGRAMME.facts.length, 4);
    assert.equal(page.BIHAR_ADMISSION.steps.length, 5);
    assert.equal(page.BIHAR_ADMISSION.documents.length, 6);
    assert.equal(page.BIHAR_FEES.table.rows.length, 9, "10 DOCX rows less the empty Hostel (optional) row");
    assert.equal(page.BIHAR_PLACEMENTS.figures.length, 3, "4 DOCX bullets less the empty placement rate");
    assert.equal(page.BIHAR_TRAVEL.rows.length, 6);
    assert.equal(page.BIHAR_STAY.options.length, 4, "5 DOCX bullets less the On-campus hostel author note");
    assert.equal(page.BIHAR_FAQS.length, 6);
  });

  test("CTA labels are the document's six, each opening an existing site form", () => {
    assert.deepEqual(
      Object.values(page.CTA).map((cta) => [cta.label, cta.form]),
      [
        ["Apply Now", "apply"],
        ["Talk to a Counsellor", "callback"],
        ["Check Your Eligibility", "callback"],
        ["Start Your Application", "apply"],
        ["Request the Placement Report", "callback"],
        ["Get Hostel Details", "callback"],
      ],
    );
  });
});

describe("Bihar landing page: DOCX figures match the site's data", () => {
  test("the fee table matches the Fee Structure page's amounts and dates", () => {
    const [total, ...rest] = page.BIHAR_FEES.table.rows;
    const instalments = rest.slice(0, 7);
    const source = feeStructureData.installments;

    assert.equal(digits(total[1]), digits(feeStructureData.totalFee));
    assert.equal(source.length - 1, instalments.length, "seven instalments plus the total row");
    instalments.forEach(([item, amount], index) => {
      assert.equal(digits(amount), digits(source[index].amount), item);
      const date = item.match(/\d{2}\.\d{2}\.\d{4}/)?.[0];
      if (date) assert.ok(source[index].due.includes(date), `${item} vs ${source[index].due}`);
    });
    assert.ok(page.BIHAR_FEES.intro.before.includes(total[1]));
    assert.ok(page.BIHAR_FAQS.some((faq) => faq.answer.includes(total[1])));
  });
});

describe("Bihar landing page: FAQs, schema and links", () => {
  test("FAQPage JSON-LD mirrors the visible FAQs exactly, once", () => {
    const graph = (PAGE_STRUCTURED_DATA[page.BIHAR_PATH]?.[0]?.["@graph"] ?? []) as Record<string, unknown>[];
    const faqPages = graph.filter((node) => node["@type"] === "FAQPage") as unknown as {
      mainEntity: { name: string; acceptedAnswer: { text: string } }[];
    }[];
    assert.equal(faqPages.length, 1);
    assert.deepEqual(
      faqPages[0].mainEntity.map((entity) => [entity.name, entity.acceptedAnswer.text]),
      page.BIHAR_FAQS.map((faq) => [faq.question, faq.answer]),
    );
    assert.equal(new Set(page.BIHAR_FAQS.map((faq) => faq.id)).size, page.BIHAR_FAQS.length);
  });

  test("internal links point to listed routes", () => {
    const hrefs = [
      ...page.BIHAR_PROGRAMME.specialisations.map((item) => item.href),
      page.BIHAR_PROGRAMME.curriculum.href,
      page.BIHAR_APPROVALS.aicte.href,
      page.BIHAR_FEES.intro.href,
      page.BIHAR_PLACEMENTS.report.href,
    ];
    for (const href of hrefs) assert.ok((SITE_ROUTES as readonly string[]).includes(href), href);
  });
});
