// Content checks for the document-based /programs/pgdm-human-resource-management,
// /programs/ai-analytics-operations and /fee-structure pages. Run: npm test
//
// No placeholder or editing note from the documents is published, internal
// links point to existing pages, the pages do not reuse each other's copy,
// and every fee figure agrees with the Fee Structure instalment table.

import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";

import * as hr from "../src/data/pgdm-hr-page-content";
import * as aiops from "../src/data/ai-analytics-operations-page-content";
import * as pgdm from "../src/data/pgdm-page-content";
import { feeStructureData as fee } from "../src/data/fee-structure";
import { getProgramBySlug } from "../src/data/programs";

const internalLinkExists = (href: string) => {
  const program = href.match(/^\/programs\/([^/]+)$/)?.[1];
  if (program !== undefined) return getProgramBySlug(program) !== undefined;
  return existsSync(`src/app/(site)${href}/page.tsx`);
};

const hrefsOf = (serialized: string) => [...serialized.matchAll(/"href":"([^"]+)"/g)].map((match) => match[1]);
const rupees = (value: string) => Number(value.replace(/[^\d]/g, ""));

for (const [name, content] of [
  ["PGDM (HR)", hr],
  ["AI, Analytics & Operations", aiops],
  ["Fee Structure", fee],
] as const) {
  describe(`${name} page content`, () => {
    const serialized = JSON.stringify(content);

    test("the writer's markers (NEW, END NEW, H2:, Buttons:) are not published", () => {
      assert.doesNotMatch(serialized, /\bNEW:|END NEW|\bH[1-4]:|Buttons:/);
    });

    test("internal links point to existing pages and external links are https, tel: or mailto:", () => {
      for (const href of hrefsOf(serialized)) {
        if (href.startsWith("/")) assert.ok(internalLinkExists(href), `unknown internal link ${href}`);
        else assert.match(href, /^(https:\/\/|tel:|mailto:)/, href);
      }
    });
  });
}

describe("pages do not reuse each other's copy", () => {
  // Sentences that both source documents contain (not copied between pages).
  const inBothDocuments = new Set(["One selfattested passportsize photograph on the form plus two extra"]);
  const sentences = (value: unknown) =>
    JSON.stringify(value)
      .split(/(?<=[.?!:])\s+|","/)
      .map((sentence) => sentence.replace(/[^\w ]/g, "").trim())
      .filter((sentence) => sentence.split(" ").length >= 8 && !inBothDocuments.has(sentence));
  const flat = (value: unknown) => JSON.stringify(value).replace(/[^\w ]/g, "");

  test("the HR page has no AI-Ops or PGDM page sentences", () => {
    const hrText = flat(hr);
    for (const sentence of [...sentences(aiops), ...sentences(pgdm)]) {
      assert.ok(!hrText.includes(sentence), `reused: ${sentence}`);
    }
  });

  test("the AI-Ops page has no HR or PGDM page sentences", () => {
    const aiopsText = flat(aiops);
    for (const sentence of [...sentences(hr), ...sentences(pgdm)]) {
      assert.ok(!aiopsText.includes(sentence), `reused: ${sentence}`);
    }
  });
});

describe("fee figures agree with the Fee Structure instalment table", () => {
  const instalments = fee.installments.filter((item) => item.id !== "total");
  const total = rupees(fee.totalFee);

  test("the seven instalments add up to the total", () => {
    assert.equal(instalments.length, 7);
    assert.equal(instalments.reduce((sum, item) => sum + rupees(item.amount), 0), total);
    assert.equal(total, 1195000);
    assert.equal(rupees(fee.selectGroup.totalFee), 1275000);
  });

  test("the AI-Ops page's instalment table matches amount for amount and date for date", () => {
    const rows = aiops.AIOPS_FEES.structure.table.rows.filter((row) => row[0] !== "Total");
    assert.deepEqual(rows.map((row) => rupees(row[1])), instalments.map((item) => rupees(item.amount)));
    rows.forEach((row, index) => {
      const date = instalments[index].due.match(/\d{2}\.\d{2}\.\d{4}/)?.[0];
      if (date) assert.ok(row[2].includes(date), `${row[2]} vs ${instalments[index].due}`);
    });
  });

  test("the fee page's new paragraph figures follow from the table", () => {
    const [first, second, third, fourth] = instalments.map((item) => rupees(item.amount));
    assert.match(fee.scheduleNote, /₹3,25,000/);
    assert.equal(first + second, 325000);
    // "about 71% of the fee is due by 15 January 2028" (instalments 1-4).
    assert.equal(Math.round(((first + second + third + fourth) / total) * 100), 71);
    assert.match(instalments[3].due, /15\.01\.2028/);
  });

  test("every rupee amount quoted on the three pages is a known fee figure", () => {
    const known = new Set([
      ...fee.installments.map((item) => rupees(item.amount)),
      rupees(fee.selectGroup.totalFee),
      325000, // first two instalments
      1200, // application kit / fee
      25000, // academic scholarship
    ]);
    const amounts = (value: unknown) =>
      [...JSON.stringify(value).matchAll(/(?:₹|Rs\. )(\d{1,2}(?:,\d{2})*,\d{3})(?!\d)/g)].map((match) => rupees(match[1]));
    for (const amount of [...amounts(hr), ...amounts(aiops), ...amounts(fee)]) {
      assert.ok(known.has(amount), `unexpected fee amount ₹${amount}`);
    }
  });
});

describe("document wording is kept as supplied", () => {
  test("HR page keeps the document's bracketed notes, the AIU status line and its original wording", () => {
    const serialized = JSON.stringify(hr);
    assert.ok(serialized.includes("[replace with the approved semester-wise syllabus]"));
    assert.ok(serialized.includes("Application dates for 2027-29: "));
    assert.ok(serialized.includes("[insert opening date, last date, test and interview dates]"));
    assert.ok(serialized.includes("Fostiima's AIU status:"));
    assert.ok(serialized.includes("pair HR with a second area . HR with Marketing"));
    assert.ok(serialized.includes("For Full payment schedule See "));
  });

  test("AI-Ops page keeps the two sentences without a closing full stop", () => {
    const serialized = JSON.stringify(aiops);
    assert.ok(serialized.includes('from a recognised university"'));
    assert.ok(serialized.includes('academic ability and personal qualities"'));
  });

  test("Fee page includes the MBA-equivalence and placement-return FAQs as supplied", () => {
    const answers = new Map(fee.faqs.items.map((faq) => [faq.question, faq.answer]));
    assert.match(answers.get("Is a PGDM equivalent to an MBA?") ?? "", /AICTE approved, accredited by the NBA, and recognised by AIU/);
    assert.match(answers.get("What is the return on the PGDM fee in placements?") ?? "", /average package was ₹11\.15 LPA, the median ₹11\.60 LPA and the highest ₹30 LPA/);
  });
});

describe("FAQs", () => {
  test("question counts follow the documents", () => {
    assert.equal(hr.HR_FAQS.items.length, 14);
    assert.equal(aiops.AIOPS_FAQS.items.length, 18);
    assert.equal(fee.faqs.items.length, 10);
    for (const list of [hr.HR_FAQS.items, aiops.AIOPS_FAQS.items, fee.faqs.items]) {
      const questions = list.map((faq) => faq.question);
      assert.equal(new Set(questions).size, questions.length);
    }
  });
});
