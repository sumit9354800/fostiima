import { describe, test } from "node:test";
import assert from "node:assert/strict";

import { PAGE_STRUCTURED_DATA } from "@/config/structured-data";
import { SITE_ROUTES } from "@/config/site-routes";
import { placementAdvantages, placementDomains, placementHighlights, placementStats } from "@/data/placement";
import * as page from "@/data/placement-page-content";

// /placement copy from "FOSTIIMA PLACEMENT CONTENT.docx". Headings are checked
// as one string because the page shows them in two colours.

describe("Placement page: DOCX replacements", () => {
  test("headings read exactly as in the document", () => {
    assert.equal(page.headingText(page.PLACEMENT_HERO.h1), "Placement Opportunities at FOSTIIMA: An MBA College with Good Placements in Delhi");
    assert.equal(page.headingText(page.PLACEMENT_SUPPORT.heading), "Placement Support That Prepares Students Before Recruiters Arrive");
    assert.equal(page.PLACEMENT_SNAPSHOT_HEADING, "FOSTIIMA Placements at a Glance (2023–25 Batch)");
    assert.equal(page.headingText(page.PLACEMENT_ADVANTAGE_HEADING), "The FOSTIIMA Placement Advantage");
    assert.equal(page.headingText(page.PLACEMENT_CORPORATE_HEADING), "Industry Linkages That Make FOSTIIMA an MBA College with Placement Support");
    assert.equal(page.headingText(page.PLACEMENT_DOMAINS.heading), "Career Domains Open to FOSTIIMA Students");
    assert.equal(page.PLACEMENT_CTA_HEADING, "Build Your Management Career at FOSTIIMA");
  });

  test("card titles are replaced and the card texts kept", () => {
    assert.deepEqual(
      placementAdvantages.map((card) => [card.number, card.title]),
      [
        ["01", "Corporate Links via IIT-IIM Alumni"],
        ["02", "Learn from Cross-Functional Industry Experts"],
        ["03", "IIMA Alumni-Led Placement Cell"],
        ["04", "Classroom Theory Meets Business Practice"],
      ],
    );
    assert.match(placementAdvantages[0].description, /^FOSTIIMA has a wide Pan IIT-IIM alumni network/);
  });

  test("kept items stay as they were: four stat cards, six checklist points, nine domain tiles", () => {
    assert.equal(placementStats.length, 4);
    assert.equal(placementHighlights.length, 6);
    assert.equal(placementDomains.length, 9);
    // FAQ 5 lists the same nine domains, in the same order.
    assert.equal(
      page.PLACEMENT_FAQS[4].answer,
      `Students can enter ${placementDomains.slice(0, -1).join(", ")}, and ${placementDomains.at(-1)}.`,
    );
  });

  test("the linked phrase is in the support paragraph and in FAQ 2 only", () => {
    const { text, href } = page.FINAL_PLACEMENTS_LINK;
    assert.ok((SITE_ROUTES as readonly string[]).includes(href));
    assert.ok(page.PLACEMENT_SUPPORT.text.endsWith(`visit the ${text}.`));
    assert.deepEqual(
      page.PLACEMENT_FAQS.map((faq) => faq.answer.includes(text)),
      [false, true, false, false, false, false],
    );
  });

  test("FAQ 2 figures match the stat cards", () => {
    const answer = page.PLACEMENT_FAQS[1].answer;
    for (const label of ["Highest Package", "Average Package", "Companies Visited"]) {
      const stat = placementStats.find((item) => item.label === label);
      assert.ok(stat && answer.includes(stat.value), label);
    }
  });
});

describe("Placement page: FAQPage JSON-LD", () => {
  test("one FAQPage mirroring the six visible FAQs, WebPage and BreadcrumbList kept", () => {
    const graph = (PAGE_STRUCTURED_DATA["/placement"]?.[0]?.["@graph"] ?? []) as Record<string, unknown>[];
    assert.deepEqual(graph.map((node) => node["@type"]), ["WebPage", "BreadcrumbList", "FAQPage"]);
    const faqPage = graph[2] as { "@id": string; mainEntity: { name: string; acceptedAnswer: { text: string } }[] };
    assert.equal(faqPage["@id"], "https://www.fostiima.org/placement#faq");
    assert.deepEqual(
      faqPage.mainEntity.map((entry) => [entry.name, entry.acceptedAnswer.text]),
      page.PLACEMENT_FAQS.map((faq) => [faq.question, faq.answer]),
    );
  });
});
