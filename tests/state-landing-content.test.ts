import { describe, test } from "node:test";
import assert from "node:assert/strict";

import { richToText } from "@/components/state-landing/Rich";
import type { StateLandingContent } from "@/components/state-landing/types";
import { LOCAL_ONLY_ROUTES } from "@/config/local-only-routes";
import { SITE_ROUTES } from "@/config/site-routes";
import { PAGE_STRUCTURED_DATA } from "@/config/structured-data";
import { feeStructureData } from "@/data/fee-structure";
import { HARYANA_CONTENT, HARYANA_PATH } from "@/data/haryana-landing-content";
import { MP_CONTENT, MP_PATH } from "@/data/mp-landing-content";
import { UP_CONTENT, UP_PATH } from "@/data/up-landing-content";
import { WEST_BENGAL_CONTENT, WEST_BENGAL_PATH } from "@/data/west-bengal-landing-content";

// The Uttar Pradesh, Madhya Pradesh, Haryana and West Bengal landing pages. Each page's text is
// copied from its own source document (see the header of each data file). These tests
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
const pageTextOf = (content: StateLandingContent) => strings(content).join("\n");

type PageCase = {
  name: string;
  path: string;
  content: StateLandingContent;
  /** Place names from the other state pages that must not appear. */
  foreign: RegExp;
  /** Local-only (Haryana, West Bengal), or public (Madhya Pradesh since 28 Dec 2026, Uttar Pradesh since 29 Dec 2026). */
  localOnly: boolean;
  /**
   * Longest allowed meta description. The MP document's own description is
   * 190 characters and is used as written (search results may cut it short).
   */
  maxDescription: number;
  sizes: Record<string, number>;
};

const PAGES: PageCase[] = [
  {
    name: "Uttar Pradesh",
    path: UP_PATH,
    content: UP_CONTENT,
    foreign: /Bihar|Patna|Haryana|Rohtak|Madhya|\bMP\b|Bhopal|Indore|Gwalior|Jabalpur|Ujjain|Sagar/,
    localOnly: false,
    maxDescription: 160,
    sizes: {
      why: 4,
      checks: 4,
      facts: 5,
      approvals: 3,
      steps: 5,
      documents: 5, // the document's last bullet, "Dates: …", is admission.notes
      feeRows: 7, // the seven instalments; the "Total amount" line is fees.table.total
      figures: 3, // "Placement rate: 100%" follows the recruiters (placements.afterRecruiters)
      travel: 6,
      stay: 4,
      faqs: 6,
    },
  },
  {
    name: "Madhya Pradesh",
    path: MP_PATH,
    content: MP_CONTENT,
    foreign: /Bihar|Patna|Haryana|Rohtak|Uttar|\bUP\b|Lucknow|Kanpur|Agra|Meerut|Varanasi|Prayagraj/,
    localOnly: false,
    maxDescription: 190,
    sizes: {
      why: 4,
      checks: 4,
      facts: 5,
      approvals: 3,
      steps: 5,
      documents: 5,
      feeRows: 7, // the seven instalments; the "Total amount" line is fees.table.total
      figures: 3, // "Placement rate: 100%" follows the recruiters (placements.afterRecruiters)
      travel: 6,
      stay: 5,
      faqs: 6,
    },
  },
  {
    name: "Haryana",
    path: HARYANA_PATH,
    content: HARYANA_CONTENT,
    foreign: /Bihar|Patna|Uttar|\bUP\b|Lucknow|Kanpur|Agra|Meerut|Varanasi|Prayagraj|Madhya|\bMP\b|Bhopal|Indore|Gwalior|Jabalpur|Ujjain/,
    localOnly: false,
    maxDescription: 160,
    sizes: {
      why: 4,
      checks: 4,
      facts: 5,
      approvals: 3,
      steps: 5,
      documents: 5, // the document's last bullet, "Dates: …", is admission.notes
      feeRows: 7, // the seven instalments; the "Total amount" line is fees.table.total
      figures: 3, // "Placement rate: 100%" follows the recruiters (placements.afterRecruiters)
      travel: 8,
      stay: 3, // the "Campus hostel: [Confirm availability …]" placeholder is not shown
      faqs: 6,
    },
  },
  {
    name: "West Bengal",
    path: WEST_BENGAL_PATH,
    content: WEST_BENGAL_CONTENT,
    foreign: /Bihar|Patna|Haryana|Rohtak|Uttar|\bUP\b|Lucknow|Madhya|\bMP\b|Bhopal|Indore/,
    localOnly: false,
    maxDescription: 160,
    sizes: {
      why: 4,
      checks: 4,
      facts: 5,
      approvals: 4, // AICTE, AIU, CAT/XAT/CMAT, FEAT
      steps: 6,
      documents: 4, // the document's last bullet, "Dates: …", is admission.notes
      feeRows: 7, // the seven instalments; the "Total amount" line is fees.table.total
      figures: 3, // "Placement rate: 100%" follows the recruiters (placements.afterRecruiters)
      travel: 5,
      stay: 5,
      faqs: 6,
    },
  },
];

for (const { name, path, content, foreign, localOnly, maxDescription, sizes } of PAGES) {
  const pageText = strings(content).join("\n");

  describe(`${name} landing page: route and metadata`, () => {
    test(`the path is the content's, listed in the site routes and ${localOnly ? "local-only" : "public"}`, () => {
      assert.equal(content.path, path);
      assert.ok((SITE_ROUTES as readonly string[]).includes(path));
      assert.equal((LOCAL_ONLY_ROUTES as readonly string[]).includes(path), localOnly);
    });

    test("title and description fit search-result lengths", () => {
      assert.ok(content.seo.title.length <= 65, `title is ${content.seo.title.length} characters`);
      assert.ok(
        content.seo.description.length <= maxDescription,
        `description is ${content.seo.description.length} characters`,
      );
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
      const { rows, total: totalLine } = content.fees.table;
      const amountColumn = content.fees.table.amountColumn ?? 1;
      const labelColumn = amountColumn === 0 ? 1 : 0;
      // The total is the separate "Total amount" line if given, else the first row.
      const total = totalLine ? totalLine.amount : rows[0][amountColumn];
      const instalments = (totalLine ? rows : rows.slice(1)).slice(0, 7);
      const source = feeStructureData.installments;

      assert.equal(digits(total), digits(feeStructureData.totalFee));
      assert.equal(source.length - 1, instalments.length, "seven instalments plus the total");
      instalments.forEach((row, index) => {
        const label = row[labelColumn];
        assert.equal(digits(row[amountColumn]), digits(source[index].amount), label);
        const date = label.match(/\d{2}\.\d{2}\.\d{4}/)?.[0];
        if (date) assert.ok(source[index].due.includes(date), `${label} vs ${source[index].due}`);
      });
      // The total is also stated in words, in the fee intro or an FAQ answer.
      assert.ok(
        [richToText(content.fees.intro), ...content.faq.items.map((faq) => faq.answer)].some((text) =>
          digits(text).includes(digits(total)),
        ),
      );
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
        ...(content.placements.report ? [content.placements.report] : []),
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

// Madhya Pradesh: key strings from the document supplied on 28 Dec 2026,
// exactly as written (see src/data/mp-landing-content.ts).
describe("Madhya Pradesh landing page: document text", () => {
  test("title tag, meta description and H1", () => {
    assert.equal(MP_CONTENT.seo.title, "Best PGDM College in Delhi NCR for Madhya Pradesh Students");
    assert.equal(
      MP_CONTENT.seo.description,
      "If you are looking for the best PGDM college in Delhi NCR for Madhya Pradesh students, you are in the right place. Check fees, approvals, admission procedure and travel in Dwarka. Apply now.",
    );
    assert.equal(
      MP_CONTENT.hero.h1,
      "Best PGDM College in Delhi NCR for Madhya Pradesh Students: Is Fostiima Dwarka Worth a Look?",
    );
  });

  test("section headings, in document order", () => {
    assert.deepEqual(
      [
        MP_CONTENT.why.heading,
        MP_CONTENT.compare.heading,
        MP_CONTENT.programme.heading,
        MP_CONTENT.approvals.heading,
        MP_CONTENT.admission.heading,
        MP_CONTENT.fees.heading,
        MP_CONTENT.placements.heading,
        MP_CONTENT.travel.heading,
        MP_CONTENT.stay.heading,
        MP_CONTENT.faq.heading,
        MP_CONTENT.enquiry.heading,
      ],
      [
        "Madhya Pradesh to Delhi NCR: Why Students Make the Move",
        "How Should You Compare PGDM Colleges?",
        "What Does Fostiima's PGDM Cover?",
        "Is the PGDM Approved? Which Exams Count?",
        "PGDM Admission 2027-29: Steps for Madhya Pradesh Applicants",
        "Fees, Education Loans and Scholarships",
        "Placements",
        "How to Reach Dwarka from Bhopal, Indore and Gwalior",
        "Where Will You Stay? Dwarka Hostel and PG Options",
        "Frequently Asked Questions",
        "Enquiry Form",
      ],
    );
  });

  test("FAQ questions, in document order", () => {
    assert.deepEqual(
      MP_CONTENT.faq.items.map((faq) => faq.question),
      [
        "What are the best PGDM colleges in Delhi NCR for students from MP?",
        "What do I need to be eligible to apply for PGDM in 2027-29?",
        "How long does it take to get to Dwarka from Bhopal or Indore?",
        "What is the total cost, and are there any scholarships?",
        "Is a PGDM the same as an MBA?",
        "Is Dwarka safe for students living away from home?",
      ],
    );
  });

  test("fee table, total, scholarships and placement figures", () => {
    assert.deepEqual(MP_CONTENT.fees.table.columns, ["Amount", "Due date"]);
    assert.deepEqual(MP_CONTENT.fees.table.total, { label: "Total amount:", amount: "Rs. 11,95,000/-" });
    assert.deepEqual(
      MP_CONTENT.fees.cards.map((card) => card.label),
      ["Scholarships:", "Loans:"],
    );
    assert.equal(MP_CONTENT.fees.cards[0].points?.length, 3);
    assert.deepEqual(
      MP_CONTENT.placements.figures.map((figure) => `${figure.label} ${figure.value}`),
      ["Highest package: ₹30 LPA", "Average package: ₹11.20 LPA", "Median package: ₹11.60 LPA"],
    );
    assert.deepEqual(MP_CONTENT.placements.afterRecruiters, [{ label: "Placement rate:", text: "100%" }]);
  });

  test("buttons are the document's, on the site's existing forms", () => {
    assert.deepEqual(
      [
        ...MP_CONTENT.hero.buttons,
        ...MP_CONTENT.compare.buttons,
        ...MP_CONTENT.admission.buttons,
        ...MP_CONTENT.placements.buttons,
        ...MP_CONTENT.stay.buttons,
      ].map((button) => `${button.label} → ${button.form}`),
      [
        "Apply Now → apply",
        "Talk to a Counsellor → callback",
        "Check Your Eligibility → callback",
        "Start Your Application → apply",
        "Request the Placement Report → callback",
        "Hostel Information → callback",
      ],
    );
  });
});

// Uttar Pradesh: key strings from the document supplied on 29 Dec 2026,
// exactly as written except for the two approved changes listed in
// src/data/up-landing-content.ts.
describe("Uttar Pradesh landing page: document text", () => {
  test("title tag, meta description and H1", () => {
    assert.equal(UP_CONTENT.seo.title, "Best PGDM College in Delhi NCR for UP Students | Fostiima");
    assert.equal(
      UP_CONTENT.seo.description,
      "Best PGDM college in Delhi NCR for Uttar Pradesh students: check Fostiima's fees, scholarships, eligibility and metro access to Dwarka. Enquire today.",
    );
    assert.equal(
      UP_CONTENT.hero.h1,
      "Best PGDM College in Delhi NCR for Uttar Pradesh Students: Is Fostiima Dwarka a Smart Pick?",
    );
  });

  test("section headings, in document order", () => {
    assert.deepEqual(
      [
        UP_CONTENT.why.heading,
        UP_CONTENT.compare.heading,
        UP_CONTENT.programme.heading,
        UP_CONTENT.approvals.heading,
        UP_CONTENT.admission.heading,
        UP_CONTENT.fees.heading,
        UP_CONTENT.placements.heading,
        UP_CONTENT.travel.heading,
        UP_CONTENT.stay.heading,
        UP_CONTENT.faq.heading,
        UP_CONTENT.enquiry.heading,
      ],
      [
        "Why Do Uttar Pradesh Students Look at Delhi NCR for PGDM?",
        "How Should You Compare PGDM Colleges?",
        "What Does Fostiima's PGDM Offer?",
        "Is the PGDM Approved? Which Exam Scores Count?",
        "PGDM Admission 2027-29 for Uttar Pradesh Students",
        "PGDM Fees, Education Loans and Scholarships",
        "Placements: What the Reports",
        "How to Reach Dwarka from Lucknow and Nearby UP Cities",
        "Dwarka Hostel and PG Ecosystem",
        "Frequently Asked Questions",
        "Enquiry Form",
      ],
    );
  });

  test("FAQ questions, in document order", () => {
    assert.deepEqual(
      UP_CONTENT.faq.items.map((faq) => faq.question),
      [
        "Do I need a CAT score to apply?",
        "Can final-year students from UP apply?",
        "Does work experience help my application?",
        "What is the Select Group, and who qualifies?",
        "Can I commute daily from Noida or Ghaziabad?",
        "What happens after I get the offer letter?",
      ],
    );
  });

  test("approved changes: no AIU editorial note; the offer-letter FAQ's cleaned first sentence", () => {
    assert.doesNotMatch(pageTextOf(UP_CONTENT), /Verify and connect|official letter|pay the Rs\. To get/);
    assert.equal(
      UP_CONTENT.approvals.items[1].text,
      "The PGDM is equivalent to an MBA that a person can get from the Indian universities and that it is accredited by AIU.",
    );
    assert.ok(
      UP_CONTENT.faq.items[5].answer.startsWith(
        "To get admission, you will have to pay the Rs. 75,000 registration fee by the deadline mentioned in the Admission Letter. ",
      ),
    );
  });

  test("fee table, total, scholarships and placement figures", () => {
    assert.deepEqual(UP_CONTENT.fees.table.columns, ["Amount", "Due date"]);
    assert.deepEqual(UP_CONTENT.fees.table.total, { label: "Total amount:", amount: "Rs. 11,95,000/-" });
    assert.deepEqual(
      UP_CONTENT.fees.cards.map((card) => card.label),
      ["Scholarships:"],
    );
    assert.equal(UP_CONTENT.fees.cards[0].points?.length, 3);
    assert.deepEqual(
      UP_CONTENT.placements.figures.map((figure) => `${figure.label} ${figure.value}`),
      ["Highest package: ₹30 LPA", "Average package: ₹11.20 LPA", "Median package: ₹11.60 LPA"],
    );
    assert.deepEqual(UP_CONTENT.placements.afterRecruiters, [{ label: "Placement rate:", text: "100%" }]);
    assert.ok(UP_CONTENT.travel.rows.every((row) => row.time && row.time.length > 0));
  });

  test("buttons are the document's (plus the existing hero buttons), on the site's existing forms", () => {
    assert.deepEqual(
      [
        ...UP_CONTENT.hero.buttons,
        ...UP_CONTENT.compare.buttons,
        ...UP_CONTENT.admission.buttons,
        ...UP_CONTENT.placements.buttons,
        ...UP_CONTENT.stay.buttons,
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

// West Bengal: key strings from the document supplied on 30 Dec 2026, and
// the malformed passages fixed from the site's fee data (see the data file's header).
describe("West Bengal landing page: document text", () => {
  const content = WEST_BENGAL_CONTENT;
  const text = pageTextOf(content);

  test("title tag, meta description and H1", () => {
    assert.equal(content.seo.title, "Best PGDM College in Delhi NCR for West Bengal Students");
    assert.equal(
      content.seo.description,
      "Looking for the best PGDM college in Delhi NCR for West Bengal students? Check fees, approvals, admission procedure and Dwarka Travel. Apply now.",
    );
    assert.equal(
      content.hero.h1,
      "Best PGDM College in Delhi NCR for West Bengal Students: Why Look at Fostiima Dwarka?",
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
        "Why Do Students from West Bengal Look at Delhi NCR for PGDM?",
        "What Should You Compare Before Deciding?",
        "What Will You Study in Fostiima's PGDM?",
        "Which Approvals and Entrance Tests Should You Check?",
        "PGDM Admission 2027-29: How Bengal Applicants Apply",
        "PGDM Fees, Education Loans and Scholarships",
        "Placements: What the Numbers Look Like",
        "How Do You Get to Dwarka from Kolkata and Other Bengal Cities?",
        "Where Will You Live? Dwarka Hostel and PG Ecosystem",
        "West Bengal FAQs: Best PGDM College in Delhi NCR",
        "Enquiry Form",
      ],
    );
  });

  test("FAQ questions, in document order", () => {
    assert.deepEqual(
      content.faq.items.map((faq) => faq.question),
      [
        "Can I apply if I have no CAT, XAT or CMAT score?",
        "Can I attend the interview online from Kolkata?",
        "What is the fastest way to reach Dwarka from Kolkata?",
        "Are there any scholarships for West Bengal students?",
        "When do I have to pay after the offer letter?",
        "Which are the best PGDM colleges in Delhi NCR for West Bengal students?",
      ],
    );
  });

  test("malformed passages are fixed from the site's fee data", () => {
    assert.doesNotMatch(text, /Rs\. 60%|offers a Rs\. Students|Rs\. Incentive|Rs\. This amount|25,000\/- Select Group/);
    assert.ok(content.fees.cards[0].points?.[0].startsWith("Academic scholarship: Rs. 25,000 for 60% or higher"));
    const scholarship = feeStructureData.faqs.items.find((faq) => /scholarships/i.test(faq.question));
    assert.ok(scholarship?.answer.includes("₹25,000"), "the site's academic scholarship is Rs. 25,000");
    assert.ok(content.faq.items[4].answer.includes("The first instalment of Rs. 2,50,000 is due within 30 days of registration."));
    assert.equal(digits(content.fees.table.rows[1][0]), digits(feeStructureData.installments[1].amount));
  });

  test("each recruiter is listed once", () => {
    const names = content.placements.recruiters.text
      .replace(/, and others\.$/, "")
      .split(", ");
    assert.equal(new Set(names).size, names.length);
    assert.equal(names.filter((name) => name === "Asian Paints").length, 1);
  });

  test("buttons are the document's (plus the hero buttons), on the site's existing forms", () => {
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
        "Get Hostel Details → callback",
      ],
    );
  });
});
