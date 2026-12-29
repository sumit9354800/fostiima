import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

import { HARYANA_CONTENT, HARYANA_PATH } from "@/data/haryana-landing-content";
import { feeStructureData } from "@/data/fee-structure";

// Key strings from the Haryana page content supplied on 29 Dec 2026
// (src/data/haryana-landing-content.ts). The checks shared with the other
// state pages (author notes, sizes, fee table, schema, links) are in
// tests/state-landing-content.test.ts.

/** Every string in a value, for text checks. */
function strings(value: unknown): string[] {
  if (typeof value === "string") return [value];
  if (Array.isArray(value)) return value.flatMap(strings);
  if (value && typeof value === "object") return Object.values(value).flatMap(strings);
  return [];
}
const pageText = strings(HARYANA_CONTENT).join("\n");
const content = HARYANA_CONTENT;

describe("Haryana landing page: document text", () => {
  test("title tag (with the existing site-name suffix), meta description and H1", () => {
    assert.equal(content.seo.title, "Best PGDM College in Delhi NCR for Haryana Students | FOSTIIMA");
    assert.equal(
      content.seo.description,
      "Looking for the best PGDM college in Delhi NCR for Haryana students? Check fees, approvals, admission procedure and travel plan to Dwarka. Apply now.",
    );
    assert.equal(
      content.hero.h1,
      "Best PGDM College in Delhi NCR for Haryana Students: Is Fostiima Dwarka Right for You?",
    );
  });

  test("section headings, in document order", () => {
    assert.deepEqual(
      [
        content.why.heading,
        content.compare.heading,
        content.programme.heading,
        content.approvals.heading,
        content.admission.heading,
        content.fees.heading,
        content.placements.heading,
        content.travel.heading,
        content.stay.heading,
        content.faq.heading,
        content.enquiry.heading,
      ],
      [
        "Why Do Haryana Students Choose Delhi NCR for PGDM?",
        "What Should You Check Before Shortlisting?",
        "What Does Fostiima's PGDM Offer?",
        "Is the PGDM Approved? Which Entrance Scores Count?",
        "PGDM Admission 2027-29: Steps for Haryana Students",
        "PGDM Fees, Loans and Scholarships",
        "Placements: What the Reports",
        "How to Reach Dwarka from Rohtak and Nearby Haryana Cities",
        "Dwarka Hostel and PG: Stay or Commute?",
        "Haryana FAQs: Best PGDM Colleges in Delhi NCR",
        "Enquiry Form",
      ],
    );
  });

  test("FAQ questions, in document order", () => {
    assert.deepEqual(
      content.faq.items.map((faq) => faq.question),
      [
        "Which PGDM colleges in Delhi NCR are best for students from Haryana?",
        "What are the requirements to be eligible to apply to PGDM programs in 2027-2029?",
        "Can I commute to and from Gurugram or Rohtak each day?",
        "What is the cost of the PGDM program, and are there any scholarships?",
        "Is a PGDM the same as an MBA?",
        "How long does it take to get to Dwarka from New Delhi Railway Station?",
      ],
    );
  });

  test("no text from the earlier Haryana document is left", () => {
    assert.doesNotMatch(pageText, /AICTA|FEAT|Haryana Students Ask|Fostiima says AIU|Colgate|Tata Chemicals/);
  });

  test("editorial notes and placeholders are not shown", () => {
    assert.doesNotMatch(pageText, /Confirm availability|Campus hostel|Verify batch year|then it is rare/);
    assert.ok(content.stay.options.every((option) => option.label !== "Campus hostel:"));
  });

  test("Select Group line: reordered fee sentence and the site's CAT/XAT cutoff", () => {
    const selectGroup = content.fees.cards[0].points?.[2] ?? "";
    assert.equal(
      selectGroup,
      "Select Group (PGDM 2027-29): CAT/XAT percentile above 75 and above 60% throughout. The fee is Rs. 12,75,000. The lists agreed to place placement opportunities in the 10-25 LPA range.",
    );
    assert.doesNotMatch(pageText, /The fee is Rs\. The|XAT percentile above 60/);
    assert.ok(
      feeStructureData.selectGroup.eligibility.some((line) => /CAT \/ XAT.*75 Percentile/.test(line)),
      "the site's Select Group cutoff is CAT/XAT 75 percentile",
    );
    assert.equal(feeStructureData.selectGroup.totalFee.replace(/\D/g, ""), "1275000");
  });

  test("Gurugram travel row shows its metro time once, in the time column", () => {
    const gurugram = content.travel.rows.find((row) => row.from === "Gurugram");
    assert.ok(gurugram);
    assert.doesNotMatch(gurugram.route, /About/);
    assert.equal(
      gurugram.time,
      "About 1 h 30 min to 1 h 50 min by metro; about 20 to 25 min by car in light traffic",
    );
  });

  test("fee table, total, scholarships, loans and placement figures", () => {
    assert.deepEqual(content.fees.table.columns, ["Amount", "Due date"]);
    assert.deepEqual(content.fees.table.total, { label: "Total amount:", amount: "Rs. 11,95,000/-" });
    assert.deepEqual(
      content.fees.cards.map((card) => card.label),
      ["Scholarships:", "Loans:"],
    );
    assert.equal(content.fees.cards[0].points?.length, 3);
    assert.deepEqual(
      content.placements.figures.map((figure) => `${figure.label} ${figure.value}`),
      ["Highest package: ₹30 LPA", "Average package: ₹11.20 LPA", "Median package: ₹11.60 LPA"],
    );
    assert.deepEqual(content.placements.afterRecruiters, [{ label: "Placement rate:", text: "100%" }]);
    assert.ok(content.travel.rows.every((row) => row.time && row.time.length > 0));
  });

  test("buttons are the document's, on the site's existing forms", () => {
    assert.deepEqual(
      [
        ...content.hero.buttons,
        ...content.compare.buttons,
        ...content.admission.buttons,
        ...content.placements.buttons,
        ...content.stay.buttons,
      ].map((button) => `${button.label} → ${button.form}`),
      [
        "Apply Now → apply",
        "Talk to a Counsellor → callback",
        "Check Your Eligibility → callback",
        "Start Your Application → apply",
        "Request the Placement Report → callback",
        "Get Hostel Details → callback",
      ],
    );
  });
});

describe("Haryana landing page: stays local-only", () => {
  test("the page keeps its notFound() guard", () => {
    const page = readFileSync(`src/app/(site)${HARYANA_PATH}/page.tsx`, "utf8");
    assert.match(page, /if \(!areLocalOnlyRoutesEnabled\(\)\) notFound\(\);/);
  });
});
