import { describe, test } from "node:test";
import assert from "node:assert/strict";

import { PAGE_STRUCTURED_DATA } from "@/config/structured-data";
import { SITE_ROUTES } from "@/config/site-routes";
import { feeStructureData } from "@/data/fee-structure";
import * as page from "@/data/haryana-landing-content";

// The page text is copied from "Best PGDM College in Delhi NCR for Haryana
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

describe("Haryana landing page: route and metadata", () => {
  test("the route is listed in the site routes (HTML sitemap)", () => {
    assert.ok((SITE_ROUTES as readonly string[]).includes(page.HARYANA_PATH));
  });

  test("title is the DOCX title tag plus the site name; both fit search-result lengths", () => {
    assert.equal(page.HARYANA_SEO.title, "Best PGDM College in Delhi NCR for Haryana Students | FOSTIIMA");
    assert.ok(page.HARYANA_SEO.title.length <= 65, `title is ${page.HARYANA_SEO.title.length} characters`);
    assert.ok(page.HARYANA_SEO.description.length <= 160, `description is ${page.HARYANA_SEO.description.length} characters`);
  });
});

describe("Haryana landing page: DOCX copy", () => {
  test("no author notes or placeholders are left in the page text", () => {
    // "Confirm you qualify." is DOCX page text; the author notes are in capitals or brackets.
    assert.doesNotMatch(pageText, /CONFIRM|\[|\]|------/);
    assert.doesNotMatch(pageText, /shall be confirmed|NBFC tie-ups|Write and sign/i);
    assert.doesNotMatch(pageText, /Confirm (batch|availability)|trimester or semester|Availability of campus hostels/i);
  });

  test("every section heading of the document is present once", () => {
    const headings = [
      page.HARYANA_HERO.h1,
      page.HARYANA_WHY.heading,
      page.HARYANA_COMPARE.heading,
      page.HARYANA_PROGRAMME.heading,
      page.HARYANA_APPROVALS.heading,
      page.HARYANA_ADMISSION.heading,
      page.HARYANA_FEES.heading,
      page.HARYANA_PLACEMENTS.heading,
      page.HARYANA_TRAVEL.heading,
      page.HARYANA_STAY.heading,
      page.HARYANA_FAQ_HEADING,
      page.HARYANA_ENQUIRY.heading,
    ];
    // The order on the page is set in page.tsx and checked against the DOCX in the browser run.
    assert.equal(new Set(headings).size, 12);
    for (const heading of headings) assert.ok(heading.length > 0);
  });

  test("list and table sizes match the document", () => {
    assert.equal(page.HARYANA_WHY.points.length, 4);
    assert.equal(page.HARYANA_COMPARE.checks.length, 4);
    assert.equal(page.HARYANA_PROGRAMME.specialisations.length, 5);
    assert.equal(page.HARYANA_PROGRAMME.facts.length, 4);
    assert.equal(page.HARYANA_ADMISSION.steps.length, 5);
    assert.equal(page.HARYANA_ADMISSION.documents.length, 6);
    assert.equal(page.HARYANA_FEES.table.rows.length, 9, "10 DOCX rows less the empty Hostel (optional) row");
    assert.equal(page.HARYANA_PLACEMENTS.figures.length, 3);
    assert.equal(page.HARYANA_TRAVEL.rows.length, 8);
    assert.equal(page.HARYANA_STAY.options.length, 3, "4 DOCX bullets less the Campus hostel author note");
    assert.equal(page.HARYANA_FAQS.length, 6);
  });

  test("CTA labels are the document's six, each opening an existing site form", () => {
    assert.deepEqual(
      Object.values(page.CTA).map((cta) => cta.label),
      [
        "Apply Now",
        "Talk to a Counsellor",
        "Check Your Eligibility",
        "Start Your Application",
        "Request the Placement Report",
        "Get Hostel Details",
      ],
    );
    for (const cta of Object.values(page.CTA)) assert.ok(["apply", "callback", "brochure"].includes(cta.form));
  });

  test("splitLead keeps every word of a bullet", () => {
    for (const point of page.HARYANA_WHY.points) {
      const { label, text } = page.splitLead(point);
      assert.equal(`${label} ${text}`, point);
    }
  });
});

describe("Haryana landing page: DOCX figures match the site's data", () => {
  test("the fee table matches the Fee Structure page's amounts and dates", () => {
    const [total, ...rest] = page.HARYANA_FEES.table.rows;
    const instalments = rest.slice(0, 7);
    const source = feeStructureData.installments;

    assert.equal(digits(total[1]), digits(feeStructureData.totalFee));
    assert.equal(source.length - 1, instalments.length, "seven instalments plus the total row");
    instalments.forEach(([item, amount], index) => {
      assert.equal(digits(amount), digits(source[index].amount), item);
      const date = item.match(/\d{2}\.\d{2}\.\d{4}/)?.[0];
      if (date) assert.ok(source[index].due.includes(date), `${item} vs ${source[index].due}`);
    });
    assert.ok(page.HARYANA_FEES.intro.includes(total[1]));
    assert.ok(page.HARYANA_FAQS.some((faq) => faq.answer.includes(total[1])));
  });
});

describe("Haryana landing page: FAQs and schema", () => {
  test("FAQ ids and questions are unique", () => {
    assert.equal(new Set(page.HARYANA_FAQS.map((faq) => faq.id)).size, page.HARYANA_FAQS.length);
    assert.equal(new Set(page.HARYANA_FAQS.map((faq) => faq.question)).size, page.HARYANA_FAQS.length);
    assert.match(page.HARYANA_FAQS[0].question, /best PGDM colleges in Delhi NCR for Haryana students/);
  });

  test("FAQPage JSON-LD mirrors the visible FAQs exactly, once", () => {
    const graph = (PAGE_STRUCTURED_DATA[page.HARYANA_PATH]?.[0]?.["@graph"] ?? []) as Record<string, unknown>[];
    const faqPage = graph.find((node) => node["@type"] === "FAQPage") as
      | { mainEntity: { name: string; acceptedAnswer: { text: string } }[] }
      | undefined;
    assert.ok(faqPage);
    assert.deepEqual(
      faqPage.mainEntity.map((entity) => [entity.name, entity.acceptedAnswer.text]),
      page.HARYANA_FAQS.map((faq) => [faq.question, faq.answer]),
    );
    assert.equal(graph.filter((node) => node["@type"] === "FAQPage").length, 1);
  });
});

describe("Haryana landing page: links", () => {
  test("internal links point to listed routes", () => {
    const hrefs = [
      ...page.HARYANA_PROGRAMME.specialisations.map((item) => item.href),
      page.HARYANA_PROGRAMME.curriculum.href,
      page.HARYANA_APPROVALS.aicte.href,
      page.HARYANA_PLACEMENTS.report.href,
      "/fee-structure",
    ];
    for (const href of hrefs) assert.ok((SITE_ROUTES as readonly string[]).includes(href), href);
  });
});

describe("Haryana landing page: route map and highway cards", () => {
  test("every DOCX travel row is shown under exactly one highway, and no city is added", async () => {
    const { HARYANA_HIGHWAYS } = await import("@/components/haryana/haryana-highways");
    const grouped = HARYANA_HIGHWAYS.flatMap((highway) => [...highway.cities]);
    const fromDocx = page.HARYANA_TRAVEL.rows.map((row) => row.from);

    assert.deepEqual([...grouped].sort(), [...fromDocx].sort());
    assert.equal(new Set(grouped).size, grouped.length);
  });
});
