import { describe, test } from "node:test";
import assert from "node:assert/strict";

import { richToText } from "@/components/state-landing/Rich";
import type { StateLandingContent } from "@/components/state-landing/types";
import { LOCAL_ONLY_ROUTES } from "@/config/local-only-routes";
import { SITE_ROUTES } from "@/config/site-routes";
import { PAGE_STRUCTURED_DATA } from "@/config/structured-data";
import { feeStructureData } from "@/data/fee-structure";
import { MP_CONTENT, MP_PATH } from "@/data/mp-landing-content";
import { UP_CONTENT, UP_PATH } from "@/data/up-landing-content";

// The Uttar Pradesh and Madhya Pradesh landing pages. Each page's text is
// copied from its own DOCX (see the header of each data file). These tests
// keep the copy free of the documents' author notes and of other states'
// text, and check its figures against the site's own data.

/** Every string in a value, for text checks. */
function strings(value: unknown): string[] {
  if (typeof value === "string") return [value];
  if (Array.isArray(value)) return value.flatMap(strings);
  if (value && typeof value === "object") return Object.values(value).flatMap(strings);
  return [];
}
const digits = (value: string) => value.replace(/\D/g, "");

type PageCase = {
  name: string;
  path: string;
  content: StateLandingContent;
  /** Place names from the other state pages that must not appear. */
  foreign: RegExp;
  sizes: Record<string, number>;
};

const PAGES: PageCase[] = [
  {
    name: "Uttar Pradesh",
    path: UP_PATH,
    content: UP_CONTENT,
    foreign: /Bihar|Patna|Haryana|Rohtak|Madhya|\bMP\b|Bhopal|Indore|Gwalior|Jabalpur|Ujjain|Sagar/,
    sizes: {
      why: 4,
      checks: 4,
      facts: 3, // 4 DOCX facts less the empty "Summer internship"
      approvals: 3, // 4 DOCX bullets less the empty "Other accreditations/rankings"
      steps: 5,
      documents: 6,
      feeRows: 9, // 10 DOCX rows less "Hostel (optional, if available) | Confirm"
      figures: 4,
      travel: 6,
      stay: 3, // 4 DOCX bullets less the "Campus hostel: Confirm …" note
      faqs: 6,
    },
  },
  {
    name: "Madhya Pradesh",
    path: MP_PATH,
    content: MP_CONTENT,
    // "Lucknow" is not listed: the MP DOCX's Bhopal FAQ answer names "Lucknow Jn" (kept as written).
    foreign: /Bihar|Patna|Haryana|Rohtak|Uttar|\bUP\b|Kanpur|Agra|Meerut|Varanasi|Prayagraj/,
    sizes: {
      why: 4,
      checks: 4,
      facts: 4,
      approvals: 3,
      steps: 5,
      documents: 5,
      feeRows: 9, // 10 DOCX rows less "Hostel (optional) | ------"
      figures: 3, // 4 DOCX bullets less the empty "Placement rate"
      travel: 6,
      stay: 4, // 5 DOCX bullets less the "Campus hostel: [CONFIRM …]" note
      faqs: 6,
    },
  },
];

for (const { name, path, content, foreign, sizes } of PAGES) {
  const pageText = strings(content).join("\n");

  describe(`${name} landing page: route and metadata`, () => {
    test("the path is the content's, listed in the site routes and local-only", () => {
      assert.equal(content.path, path);
      assert.ok((SITE_ROUTES as readonly string[]).includes(path));
      assert.ok((LOCAL_ONLY_ROUTES as readonly string[]).includes(path));
    });

    test("title and description fit search-result lengths", () => {
      assert.ok(content.seo.title.length <= 65, `title is ${content.seo.title.length} characters`);
      assert.ok(content.seo.description.length <= 160, `description is ${content.seo.description.length} characters`);
    });

    test("the hero accent is part of the H1", () => {
      assert.ok(content.hero.h1.includes(content.hero.accent));
    });
  });

  describe(`${name} landing page: DOCX copy`, () => {
    test("no author notes or placeholders are left in the page text", () => {
      assert.doesNotMatch(pageText, /CONFIRM|\[|\]|---/);
      assert.doesNotMatch(pageText, /to be confirmed|Provide details|tie-ups|Top roles|or remove/i);
      assert.doesNotMatch(pageText, /Campus hostels? (will be )?availab/i);
    });

    test("no other state's places or names appear", () => {
      assert.doesNotMatch(pageText, foreign);
    });

    test("list and table sizes match the document (less the valueless items)", () => {
      assert.equal(content.why.points.length, sizes.why);
      assert.equal(content.compare.checks.length, sizes.checks);
      assert.equal(content.programme.facts.length, sizes.facts);
      assert.equal(content.approvals.items.length, sizes.approvals);
      assert.equal(content.admission.steps.length, sizes.steps);
      assert.equal(content.admission.documents.length, sizes.documents);
      assert.equal(content.fees.table.rows.length, sizes.feeRows);
      assert.equal(content.placements.figures.length, sizes.figures);
      assert.equal(content.travel.rows.length, sizes.travel);
      assert.equal(content.stay.options.length, sizes.stay);
      assert.equal(content.faq.items.length, sizes.faqs);
    });

    test("the route map uses only the page's own travel-table cities", () => {
      assert.deepEqual(
        content.routeMap.cities,
        content.travel.rows.map((row) => row.from),
      );
    });
  });

  describe(`${name} landing page: figures match the site's data`, () => {
    test("the fee table matches the Fee Structure page's amounts and dates", () => {
      const [total, ...rest] = content.fees.table.rows;
      const instalments = rest.slice(0, 7);
      const source = feeStructureData.installments;

      assert.equal(digits(total[1]), digits(feeStructureData.totalFee));
      assert.equal(source.length - 1, instalments.length, "seven instalments plus the total row");
      instalments.forEach(([item, amount], index) => {
        assert.equal(digits(amount), digits(source[index].amount), item);
        const date = item.match(/\d{2}\.\d{2}\.\d{4}/)?.[0];
        if (date) assert.ok(source[index].due.includes(date), `${item} vs ${source[index].due}`);
      });
      assert.ok(content.faq.items.some((faq) => faq.answer.includes(total[1])));
    });
  });

  describe(`${name} landing page: FAQs, schema and links`, () => {
    test("FAQPage JSON-LD mirrors the visible FAQs exactly, once", () => {
      const graph = (PAGE_STRUCTURED_DATA[path]?.[0]?.["@graph"] ?? []) as Record<string, unknown>[];
      const faqPages = graph.filter((node) => node["@type"] === "FAQPage") as unknown as {
        mainEntity: { name: string; acceptedAnswer: { text: string } }[];
      }[];
      assert.equal(faqPages.length, 1);
      assert.deepEqual(
        faqPages[0].mainEntity.map((entity) => [entity.name, entity.acceptedAnswer.text]),
        content.faq.items.map((faq) => [faq.question, faq.answer]),
      );
      assert.equal(new Set(content.faq.items.map((faq) => faq.id)).size, content.faq.items.length);
    });

    test("WebPage JSON-LD uses the page's own title, description and URL", () => {
      const graph = (PAGE_STRUCTURED_DATA[path]?.[0]?.["@graph"] ?? []) as Record<string, unknown>[];
      const webPage = graph.find((node) => node["@type"] === "WebPage");
      assert.equal(webPage?.name, content.seo.title);
      assert.equal(webPage?.description, content.seo.description);
      assert.equal(webPage?.url, `https://www.fostiima.org${path}`);
    });

    test("internal links point to listed routes", () => {
      const linked = [
        content.programme.curriculum,
        content.fees.intro,
        content.placements.report,
        ...content.approvals.items.map((item) => item.text),
      ];
      const hrefs = [
        ...content.programme.specialisations.parts.flatMap((part) => (part.href ? [part.href] : [])),
        ...linked.flatMap((value) => (typeof value === "string" ? [] : [value.href])),
      ];
      assert.ok(hrefs.length >= 8);
      for (const href of hrefs) assert.ok((SITE_ROUTES as readonly string[]).includes(href), href);
      for (const value of linked) assert.ok(richToText(value).length > 0);
    });
  });
}
