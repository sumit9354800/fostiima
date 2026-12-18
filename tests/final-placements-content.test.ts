import { describe, test } from "node:test";
import assert from "node:assert/strict";

import { PAGE_STRUCTURED_DATA } from "@/config/structured-data";
import * as page from "@/data/final-placements-page-content";
import { finalPlacementBatches } from "@/data/placement/final-placements";

// /placement/final-placements copy from "Final Placements Page – SEO Content &
// Replacement Guide.docx". The new 2023–2025 texts apply to that batch only.

describe("Final Placements: DOCX content", () => {
  test("hero H1 and the red word", () => {
    assert.equal(page.FINAL_PLACEMENTS_HERO.h1, "Final Placements – MBA College with 100% Placement Assistance in Delhi");
    assert.equal(page.FINAL_PLACEMENTS_HERO.h1.split(page.FINAL_PLACEMENTS_HERO.accent).length, 2);
  });

  test("only the 2023–2025 batch has the new intro, heading and highlights", () => {
    const [latest, ...others] = finalPlacementBatches;
    assert.equal(latest.batch, "2023 - 2025");
    assert.equal(latest.intro, page.BATCH_2023_25.intro);
    assert.equal(latest.highlightsHeading, "Key Highlights of Placement 2023–2025");
    assert.equal(latest.highlights, page.BATCH_2023_25.highlights);
    for (const batch of others) {
      assert.equal(batch.intro, undefined, batch.batch);
      assert.equal(batch.highlightsHeading, undefined, batch.batch);
    }
    assert.match(others.at(-1)!.highlights, /^The majority of the students of 2019-21/);
  });

  test("the domain figures quoted match the 2023–2025 chart", () => {
    const domains = finalPlacementBatches[0].placementCharts.find((chart) => chart.id === "domain-wise")!.data;
    const share = (category: string) => domains.find((item) => item.category === category)?.percentage;
    assert.equal(share("Finance"), 34);
    assert.equal(share("Marketing"), 23);
    assert.ok(page.BATCH_2023_25.intro.includes("Finance was the leading domain at 34%, followed by Marketing at 23%."));
  });
});

describe("Final Placements: FAQs and schema", () => {
  test("six FAQs, mirrored once in the FAQPage JSON-LD; existing schema kept", () => {
    assert.equal(page.FINAL_PLACEMENTS_FAQS.length, 6);
    const graph = (PAGE_STRUCTURED_DATA["/placement/final-placements"]?.[0]?.["@graph"] ?? []) as Record<string, unknown>[];
    assert.deepEqual(graph.map((node) => node["@type"]), ["WebPage", "Dataset", "BreadcrumbList", "FAQPage"]);
    const faqPage = graph[3] as { "@id": string; mainEntity: { name: string; acceptedAnswer: { text: string } }[] };
    assert.equal(faqPage["@id"], "https://www.fostiima.org/placement/final-placements#faq");
    assert.deepEqual(
      faqPage.mainEntity.map((entry) => [entry.name, entry.acceptedAnswer.text]),
      page.FINAL_PLACEMENTS_FAQS.map((faq) => [faq.question, faq.answer]),
    );
  });
});
