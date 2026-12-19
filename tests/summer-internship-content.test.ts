import { describe, test } from "node:test";
import assert from "node:assert/strict";

import { ADMISSIONS_PHONE } from "@/config/contact";
import { PAGE_STRUCTURED_DATA } from "@/config/structured-data";
import { summerInternshipBatches } from "@/data/placement/summer-internship";
import * as page from "@/data/placement/summer-internship-page-content";

// /placement/summer-internship copy from "Summer Internship Page – SEO Content
// & Replacement Guide.docx". Expected strings are the document's, as written.

describe("Summer Internship page: DOCX replacements", () => {
  test("H1 and hero paragraph read exactly as in the document", () => {
    assert.equal(page.SUMMER_INTERNSHIP_HERO.h1, "PGDM Summer Internship in Delhi – Summer Internship Programme (SIP)");
    assert.ok(page.SUMMER_INTERNSHIP_HERO.h1.endsWith(` ${page.SUMMER_INTERNSHIP_HERO.h1Accent}`));
    assert.ok(page.SUMMER_INTERNSHIP_HERO.intro.startsWith("The PGDM summer internship in Delhi at FOSTIIMA Business School gives students hands-on industry exposure"));
    assert.ok(page.SUMMER_INTERNSHIP_HERO.intro.endsWith("Explore the specialisation-wise profile of FOSTIIMA students across different summer internship batches."));
  });

  test("2024–2026 batch: new intro and Key Highlights text; old highlights text removed", () => {
    const batch = summerInternshipBatches.find((item) => item.id === "sip-2024-2026");
    assert.ok(batch);
    assert.equal(summerInternshipBatches[0], batch, "2024–2026 stays the default batch");
    assert.equal(batch.intro, page.SIP_2024_2026_INTRO);
    assert.equal(batch.highlights, page.SIP_2024_2026_HIGHLIGHTS);
    assert.ok(batch.highlights.startsWith("The 2024–2026 batch at FOSTIIMA gained strong industry exposure"));
    assert.ok(!summerInternshipBatches.some((item) => item.highlights.includes("the batch of 2024-26 got excellent exposure")));
  });

  test("other batches keep their existing text and have no intro", () => {
    for (const batch of summerInternshipBatches.slice(1)) {
      assert.equal(batch.intro, undefined, batch.id);
      assert.ok(batch.highlights.length > 0, batch.id);
    }
  });

  test("the copy's figures match the 2024–2026 table", () => {
    const batch = summerInternshipBatches[0];
    const percent = (id: string) => batch.profiles.find((profile) => profile.id === id)?.percentage;
    assert.equal(batch.profiles.length, 5, "five specialisations");
    assert.equal(percent("marketing-sales"), 45);
    assert.equal(percent("finance"), 35);
    assert.ok(page.SUMMER_INTERNSHIP_FAQS[2].answer.includes("45% of students") && page.SUMMER_INTERNSHIP_FAQS[2].answer.includes("Finance at 35%"));
  });
});

describe("Summer Internship page: FAQs", () => {
  test("heading and six questions as in the document, unique ids", () => {
    assert.equal(page.SUMMER_INTERNSHIP_FAQ_HEADING, "Frequently Asked Questions about PGDM Summer Internship in Delhi");
    assert.deepEqual(
      page.SUMMER_INTERNSHIP_FAQS.map((faq) => faq.question),
      [
        "What is the PGDM summer internship at FOSTIIMA?",
        "Which specialisations are covered in the PGDM summer internship in Delhi at FOSTIIMA?",
        "Which specialisation had the most interns in the 2024–2026 batch?",
        "In which domains did FOSTIIMA students do their summer internships?",
        "Can I see summer internship data for other batches?",
        "How can I learn more about the PGDM summer internship in Delhi at FOSTIIMA?",
      ],
    );
    assert.equal(new Set(page.SUMMER_INTERNSHIP_FAQS.map((faq) => faq.id)).size, 6);
  });

  test("the contact answer uses the site's admissions phone and email", () => {
    const answer = page.SUMMER_INTERNSHIP_FAQS[5].answer;
    assert.equal(answer, "Contact the admissions team at admissions@fostiima.org or +91-76783 91245.");
    assert.ok(answer.includes(ADMISSIONS_PHONE.display));
  });

  test("FAQPage JSON-LD mirrors the visible FAQs; WebPage, Dataset and BreadcrumbList kept", () => {
    const graph = (PAGE_STRUCTURED_DATA["/placement/summer-internship"]?.[0]?.["@graph"] ?? []) as Record<string, unknown>[];
    assert.deepEqual(graph.map((node) => node["@type"]), ["WebPage", "Dataset", "BreadcrumbList", "FAQPage"]);
    const faqPage = graph[3] as { "@id": string; mainEntity: { name: string; acceptedAnswer: { text: string } }[] };
    assert.equal(faqPage["@id"], "https://www.fostiima.org/placement/summer-internship#faq");
    assert.deepEqual(
      faqPage.mainEntity.map((entry) => [entry.name, entry.acceptedAnswer.text]),
      page.SUMMER_INTERNSHIP_FAQS.map((faq) => [faq.question, faq.answer]),
    );
  });
});
