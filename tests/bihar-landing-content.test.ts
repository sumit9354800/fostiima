import { describe, test } from "node:test";
import assert from "node:assert/strict";

import { SITE_ROUTES } from "@/config/site-routes";
import { PAGE_STRUCTURED_DATA } from "@/config/structured-data";
import * as page from "@/data/bihar-landing-content";
import { feeStructureData } from "@/data/fee-structure";

// The page text is copied from the client's updated Bihar page document
// (2026-12-23), as written. The client asked for its placeholders and
// verification notes to be kept, so these tests check that they are, and that
// the document's figures still match the site's own data.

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
    assert.equal(page.BIHAR_SEO.title, "Best PGDM Colleges in Delhi NCR for Bihar Students.");
    assert.equal(
      page.BIHAR_SEO.description,
      "Looking for the top PGDM college in Delhi NCR for Bihar students? Check fees, approvals, admission process, and transportation to Dwarka. Apply today.",
    );
    assert.ok(page.BIHAR_SEO.title.length <= 65, `title is ${page.BIHAR_SEO.title.length} characters`);
    assert.ok(page.BIHAR_SEO.description.length <= 160, `description is ${page.BIHAR_SEO.description.length} characters`);
  });
});

describe("Bihar landing page: document copy", () => {
  test("the H1 is the document's heading", () => {
    assert.equal(
      page.BIHAR_HERO.h1,
      "Best PGDM college in Delhi NCR for Bihar students? Would Fostiima Dwarka be a good choice?",
    );
  });

  test("the document's placeholders and verification notes are kept as written", () => {
    for (const note of [
      "2027-29 application deadline [CONFIRM]. Admission Day.",
      "[confirm availability, seats/room number, fees, rules]",
      "Rental charges: (Please verify or delete):",
      "I do not know if GMAT, MAT, and ATMA can also be used for admission.",
      "Please confirm the batch year",
      "Confirm if there are any specific rules/provisions at the State Level.",
    ]) {
      assert.ok(pageText.includes(note), note);
    }
  });

  test("text from the previous document and other states is gone", () => {
    assert.doesNotMatch(pageText, /First Week|Application kit|Important:|Business Analytics"|Mondelēz/);
    assert.doesNotMatch(pageText, /Haryana|Rohtak/i);
  });

  test("list and table sizes match the document", () => {
    assert.equal(page.BIHAR_WHY.points.length, 5);
    assert.equal(page.BIHAR_COMPARE.checks.length, 4);
    assert.equal(page.BIHAR_PROGRAMME.specialisations.items.length, 5);
    assert.equal(page.BIHAR_PROGRAMME.details.length, 2, "Dual specialization, Additional Courses");
    assert.equal(page.BIHAR_PROGRAMME.facts.length, 3, "Beyond the classroom, Duration, Campus");
    assert.equal(page.BIHAR_ADMISSION.steps.length, 5);
    assert.equal(page.BIHAR_ADMISSION.documents.length, 6);
    assert.equal(page.BIHAR_FEES.table.rows.length, 7);
    assert.equal(page.BIHAR_PLACEMENTS.figures.length, 4);
    // Document order; BiharPlacements renders them in this order.
    assert.deepEqual(
      page.BIHAR_PLACEMENTS.figures.map((figure) => figure.label),
      ["Highest package:", "Average package:", "Median package:", "Placement rate:"],
    );
    assert.equal(page.BIHAR_TRAVEL.rows.length, 6);
    assert.deepEqual(
      page.BIHAR_TRAVEL.rows.map((row) => row.from),
      ["Patna", "Gaya", "Muzaffarpur", "Darbhanga", "Bhagalpur", "Purnia"],
    );
    assert.equal(page.BIHAR_STAY.options.length, 4);
    assert.equal(page.BIHAR_FAQS.length, 6);
  });

  test("the specializations line reads exactly as in the document", () => {
    const { label, items } = page.BIHAR_PROGRAMME.specialisations;
    assert.equal(
      `${label} ${items.map((item) => item.name).join(", ")}`,
      "Specializations: Marketing, Finance, Human Resource Management, Artificial Intelligence, Analytics and Operations Management, International Business",
    );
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

describe("Bihar landing page: document figures match the site's data", () => {
  test("the fee table matches the Fee Structure page's amounts and dates", () => {
    const { rows, total } = page.BIHAR_FEES.table;
    const source = feeStructureData.installments;

    assert.equal(source.length - 1, rows.length, "seven instalments plus the Fee Structure page's total row");
    rows.forEach(([amount, due], index) => {
      assert.equal(digits(amount), digits(source[index].amount), due);
      const date = due.match(/\d{2}\.\d{2}\.\d{4}/)?.[0];
      if (date) assert.ok(source[index].due.includes(date), `${due} vs ${source[index].due}`);
    });

    const totalDigits = digits(feeStructureData.totalFee);
    assert.equal(total, "Total amount: Rs. 11,95,000/-");
    assert.equal(digits(total), totalDigits);
    assert.equal(
      rows.reduce((sum, [amount]) => sum + Number(digits(amount)), 0),
      Number(totalDigits),
      "the instalments add up to the total",
    );
    assert.equal(digits(page.BIHAR_FEES.intro.before.match(/₹[\d,]+/)?.[0] ?? ""), totalDigits);
    assert.ok(page.BIHAR_FAQS.some((faq) => faq.answer.includes("INR 1,195,000")));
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
      ...page.BIHAR_PROGRAMME.specialisations.items.map((item) => item.href),
      page.BIHAR_PROGRAMME.curriculum.href,
      page.BIHAR_APPROVALS.aicte.href,
      page.BIHAR_FEES.intro.href,
      page.BIHAR_PLACEMENTS.report.href,
    ];
    for (const href of hrefs) assert.ok((SITE_ROUTES as readonly string[]).includes(href), href);
  });
});
