import { describe, test } from "node:test";
import assert from "node:assert/strict";

import { PAGE_STRUCTURED_DATA } from "@/config/structured-data";
import { strengthData } from "@/data/strength";
import * as page from "@/data/strength-page-content";

// /fostiima-strength copy from "FOSTIIMA Strength Page – SEO Content &
// Replacement Guide.docx". Expected strings are the document's, as written.

describe("FOSTIIMA Strength page: DOCX replacements", () => {
  test("H1 and hero paragraph read as in the document", () => {
    assert.equal(page.STRENGTH_HERO.h1, "The FOSTIIMA Difference for Students Exploring MBA Colleges with International Exposure");
    assert.ok(page.STRENGTH_HERO.h1.includes(page.STRENGTH_HERO.h1Accent));
    assert.ok(page.STRENGTH_HERO.intro.startsWith("If you are exploring MBA colleges with international exposure, look for a program that helps you build a broader business outlook."));
    assert.ok(page.STRENGTH_HERO.intro.endsWith("Together, these help students develop the skills and perspective that today’s business environment demands."));
  });

  test("the four replaced headings, and the section titles use them", () => {
    assert.deepEqual(page.STRENGTH_HEADINGS, {
      faculty: "Faculty Who Bring Industry Experience into the Classroom",
      facultyMethodology: "A Blend of Theory and Experiential Learning",
      curriculum: "A Contemporary Curriculum Built for Industry",
      corporateLinkages: "Connections with Indian and Transnational Companies",
    });
    assert.deepEqual(
      strengthData.sections.map((section) => [section.id, section.title]),
      [
        ["faculty", page.STRENGTH_HEADINGS.faculty],
        ["curriculum", page.STRENGTH_HEADINGS.curriculum],
        ["corporate-linkages", page.STRENGTH_HEADINGS.corporateLinkages],
      ],
    );
  });

  test("kept content: section paragraphs and the eight key strengths are unchanged", () => {
    assert.deepEqual(
      strengthData.sections.map((section) => section.content.length),
      [3, 4, 4],
    );
    assert.deepEqual(
      strengthData.keyStrengths.map((item) => item.title),
      [
        "Amongst Top 20 B-Schools in India",
        "Two Year Full Time PGDM",
        "Top Ranked in Delhi NCR",
        "State-of-the-Art Infrastructure",
        "Modern & Futuristic Curriculum",
        "Research & Case Study Driven",
        "Strong Placement Outcomes",
        "IIM Graduate Core Faculty",
      ],
    );
  });
});

describe("FOSTIIMA Strength page: FAQs", () => {
  test("heading and six questions as in the document, unique ids", () => {
    assert.equal(page.STRENGTH_FAQ_HEADING, "Frequently Asked Questions About MBA Colleges with International Exposure");
    assert.deepEqual(
      page.STRENGTH_FAQS.map((faq) => faq.question),
      [
        "What should I look for in MBA colleges with international exposure?",
        "How does FOSTIIMA help students develop a broader business outlook?",
        "Who teaches at FOSTIIMA Business School?",
        "How does FOSTIIMA keep its curriculum relevant?",
        "What learning approach does FOSTIIMA follow?",
        "Which program does FOSTIIMA offer?",
      ],
    );
    assert.equal(new Set(page.STRENGTH_FAQS.map((faq) => faq.id)).size, 6);
    assert.equal(
      page.STRENGTH_FAQS[5].answer,
      "FOSTIIMA offers a two-year, full-time, AICTE-approved PGDM program at its campus in Dwarka Sector 9, New Delhi.",
    );
  });

  test("FAQPage JSON-LD mirrors the visible FAQs; WebPage and BreadcrumbList kept", () => {
    const graph = (PAGE_STRUCTURED_DATA["/fostiima-strength"]?.[0]?.["@graph"] ?? []) as Record<string, unknown>[];
    assert.deepEqual(graph.map((node) => node["@type"]), ["WebPage", "BreadcrumbList", "FAQPage"]);
    const faqPage = graph[2] as { "@id": string; mainEntity: { name: string; acceptedAnswer: { text: string } }[] };
    assert.equal(faqPage["@id"], "https://www.fostiima.org/fostiima-strength#faq");
    assert.deepEqual(
      faqPage.mainEntity.map((entry) => [entry.name, entry.acceptedAnswer.text]),
      page.STRENGTH_FAQS.map((faq) => [faq.question, faq.answer]),
    );
  });
});
