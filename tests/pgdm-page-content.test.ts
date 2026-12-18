// /programs/pgdm and /programs/pgdm-marketing content checks. Run: npm test
//
// Both pages show the body from their content documents. These checks make
// sure the PGDM curriculum shown matches the program data other pages use, no
// placeholder or editing note from the documents is published, every internal
// link points to a page that exists, and the Marketing page does not reuse
// PGDM page copy.

import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";

import * as pgdm from "../src/data/pgdm-page-content";
import * as marketing from "../src/data/pgdm-marketing-page-content";
import { getProgramBySlug } from "../src/data/programs";
import { accreditations } from "../src/data/awards-accreditation";
import { PAGE_STRUCTURED_DATA } from "../src/config/structured-data";

const sorted = (values: readonly string[]) => [...values].sort();
// "Digital Marketing-I" and "Digital Marketing - I" are the same course.
const normalise = (course: string) => course.replace(/\s*-\s*/g, " - ").trim();

const internalLinkExists = (href: string) => {
  const program = href.match(/^\/programs\/([^/]+)$/)?.[1];
  if (program !== undefined) return getProgramBySlug(program) !== undefined;
  const accreditation = href.match(/^\/awards-accreditation\/([^/]+)$/)?.[1];
  if (accreditation !== undefined) return accreditations.some((item) => item.id === accreditation);
  // Static pages under src/app/(site)/<path>/page.tsx.
  return existsSync(`src/app/(site)${href}/page.tsx`);
};

const hrefsOf = (serialized: string) => [...serialized.matchAll(/"href":"([^"]+)"/g)].map((match) => match[1]);

describe("PGDM page curriculum", () => {
  const courses = pgdm.PGDM_CURRICULUM.semesters.map((semester) =>
    semester.groups.flatMap((group) => group.courses),
  );

  test("each semester lists the same courses as the PGDM program data", () => {
    const program = getProgramBySlug("pgdm");
    assert.ok(program);
    assert.equal(program.semesters.length, courses.length);
    program.semesters.forEach((semester, index) => {
      assert.deepEqual(
        sorted(courses[index].map(normalise)),
        sorted(semester.subjects.map(normalise)),
        semester.title,
      );
    });
  });

  test("semester headings state the right course counts, 54 in all", () => {
    pgdm.PGDM_CURRICULUM.semesters.forEach((semester, index) => {
      const count = Number(semester.heading.match(/\((\d+) courses\)$/)?.[1]);
      assert.equal(count, courses[index].length, semester.heading);
    });
    assert.equal(courses.flat().length, 54);
  });
});

for (const [name, content] of [
  ["PGDM", pgdm],
  ["PGDM (Marketing)", marketing],
] as const) {
  describe(`${name} page content`, () => {
    const serialized = JSON.stringify(content);

    test("no placeholder or editing note from the document is published", () => {
      // Bracketed placeholders only: "confirm the seat" is real copy.
      assert.doesNotMatch(serialized, /\[CONFIRM|CONFIRM:/i);
      assert.doesNotMatch(serialized, /\[(Apply|Download|Request|Fostiima)/);
      assert.doesNotMatch(serialized, /before publishing/i);
      assert.doesNotMatch(serialized, /from the blueprint|Keep the original|Place the|Then add/i);
    });

    test("internal links point to existing pages and external links use https", () => {
      for (const href of hrefsOf(serialized)) {
        if (href.startsWith("/")) assert.ok(internalLinkExists(href), `unknown internal link ${href}`);
        else assert.match(href, /^(https:\/\/|tel:|mailto:)/, href);
      }
    });
  });
}

describe("PGDM page", () => {
  test("the document's four button rows open existing site forms", () => {
    const rows = Object.values(pgdm.PGDM_BUTTONS);
    assert.equal(rows.length, 4);
    const labels = rows.map((row) => row.map((button) => button.label).join(" · "));
    assert.deepEqual(labels, [
      "Apply Now · Download Brochure",
      "Apply Now",
      "Apply Now · Download Brochure",
      "Apply Online · Request a Call Back · Download Brochure",
    ]);
    const formFor: Record<string, string> = {
      "Apply Now": "apply",
      "Apply Online": "apply",
      "Download Brochure": "brochure",
      "Request a Call Back": "callback",
    };
    for (const button of rows.flat()) assert.equal(button.form, formFor[button.label], button.label);
  });

  test("six FAQs from the SEO document, with unique ids, mirrored once in the FAQPage JSON-LD", () => {
    const ids = pgdm.PGDM_FAQS.map((faq) => faq.id);
    assert.equal(ids.length, 6);
    assert.equal(new Set(ids).size, ids.length);
    const faqPages = (PAGE_STRUCTURED_DATA["/programs/pgdm"] ?? []).filter((node) => node["@type"] === "FAQPage") as {
      mainEntity: { name: string; acceptedAnswer: { text: string } }[];
    }[];
    assert.equal(faqPages.length, 1);
    assert.deepEqual(
      faqPages[0].mainEntity.map((entity) => [entity.name, entity.acceptedAnswer.text]),
      pgdm.PGDM_FAQS.map((faq) => [faq.question, pgdm.plainText(faq.answer)]),
    );
  });

  test("SEO document text replaces the earlier headings", () => {
    assert.equal(pgdm.PGDM_HERO.heading, "PGDM Courses in Delhi");
    assert.equal(pgdm.PGDM_OVERVIEW.heading, "Build Your Future with PGDM Courses in Delhi");
    assert.equal(pgdm.PGDM_DUAL_SPECIALIZATION.heading, "PGDM Dual Specialization at FOSTIIMA");
    assert.equal(pgdm.PGDM_CURRICULUM.heading, "PGDM Curriculum: Semester-wise Subjects");
    assert.equal(pgdm.PGDM_WHY_CHOOSE.heading, "Why Choose FOSTIIMA for PGDM Courses in Delhi NCR?");
    assert.equal(pgdm.PGDM_FAQ_HEADING, "Frequently Asked Questions about PGDM Courses in Delhi");
    assert.equal(pgdm.PGDM_START.heading, "Interested in PGDM Courses in Delhi NCR?");
    assert.deepEqual(pgdm.PGDM_START.exploreAdmissions, { label: "Explore Admissions", href: "/how-to-apply" });
    // The hero keeps "AICTE APPROVED" and "2 Year Full-Time Program" from the program data.
    assert.equal(getProgramBySlug("pgdm")?.category, "AICTE Approved");
    assert.equal(getProgramBySlug("pgdm")?.duration, "2 Year Full-Time Program");
    const serialized = JSON.stringify(pgdm);
    for (const replaced of ["PGDM Colleges in Delhi NCR: FOSTIIMA", "PGDM Program Overview:", "PGDM Course FAQs", "Start Your PGDM Journey"]) {
      assert.ok(!serialized.includes(replaced), replaced);
    }
    // Developer notes from the document are not published.
    assert.doesNotMatch(serialized, /paste this|ADD NEW SECTION|CURRENT TEXT|grey box|Green box/i);
  });
});

describe("PGDM (Marketing) page", () => {
  test("keeps the existing opening sentence and ten specializations it builds on", () => {
    const program = getProgramBySlug("pgdm-marketing");
    assert.ok(program);
    assert.equal(
      program.overview,
      "The PGDM Marketing program focuses on developing practical marketing knowledge, customer understanding, brand building and strategic decision-making skills.",
    );
    assert.equal(program.specialization?.subjects.length, 10);
    // The at-a-glance table covers the same ten specializations.
    assert.deepEqual(
      sorted(marketing.MKT_SPECIALIZATION.atAGlance.table.rows.map((row) => row[0])),
      sorted(program.specialization?.subjects ?? []),
    );
  });

  test("does not reuse PGDM page copy", () => {
    const pgdmSentences = JSON.stringify(pgdm)
      .split(/(?<=[.?!])\s+|","/)
      .map((sentence) => sentence.replace(/[^\w ]/g, "").trim())
      .filter((sentence) => sentence.split(" ").length >= 6);
    const marketingText = JSON.stringify(marketing).replace(/[^\w ]/g, "");
    for (const sentence of pgdmSentences) {
      assert.ok(!marketingText.includes(sentence), `reused: ${sentence}`);
    }
  });

  test("seven FAQs with unique questions", () => {
    const questions = marketing.MKT_FAQS.items.map((faq) => faq.question);
    assert.equal(questions.length, 7);
    assert.equal(new Set(questions).size, 7);
  });
});
