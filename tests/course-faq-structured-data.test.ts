import { describe, test } from "node:test";
import assert from "node:assert/strict";

import { PAGE_STRUCTURED_DATA, SITEWIDE_STRUCTURED_DATA } from "@/config/structured-data";
import { AIOPS_FAQS } from "@/data/ai-analytics-operations-page-content";
import { feeStructureData } from "@/data/fee-structure";
import { HR_FAQS } from "@/data/pgdm-hr-page-content";
import { MKT_FAQS } from "@/data/pgdm-marketing-page-content";
import { PGDM_FAQS, plainText } from "@/data/pgdm-page-content";

// Course and FAQPage JSON-LD of the five pages in the client's brief (December
// 2026). Each FAQPage holds every FAQ visible on its page.

type Node = Record<string, unknown>;

const SITE = "https://www.fostiima.org";
const ORGANIZATION = `${SITE}/#organization`;
const PARENT = `${SITE}/programs/pgdm#course`;
const SPECIALIZATIONS = [
  "/programs/pgdm-marketing",
  "/programs/pgdm-human-resource-management",
  "/programs/ai-analytics-operations",
];
const PATHS = ["/programs/pgdm", ...SPECIALIZATIONS, "/fee-structure"];

const nodes = (path: string): Node[] =>
  (PAGE_STRUCTURED_DATA[path] ?? []).flatMap((block) => (block["@graph"] as Node[] | undefined) ?? [block]);
const ofType = (path: string, type: string) => nodes(path).filter((node) => node["@type"] === type);

const COURSES: Record<string, { name: string; image: string }> = {
  "/programs/pgdm": { name: "PGDM (Post Graduate Diploma in Management)", image: "/home/programs/programs1.webp" },
  "/programs/pgdm-marketing": { name: "PGDM in Marketing Management", image: "/home/programs/programs2.webp" },
  "/programs/pgdm-human-resource-management": { name: "PGDM (Human Resource Management)", image: "/home/programs/programs4.webp" },
  "/programs/ai-analytics-operations": { name: "PGDM Specialization in AI, Analytics & Operations", image: "/home/programs/programs7.webp" },
  "/fee-structure": { name: "PGDM (Post Graduate Diploma in Management)", image: "/og-image.jpg" },
};

describe("Course structured data", () => {
  for (const path of PATHS) {
    test(`${path}: one Course with its own @id and the organization as provider`, () => {
      const courses = ofType(path, "Course");
      assert.equal(courses.length, 1);
      const [course] = courses;
      assert.equal(course["@id"], `${SITE}${path}#course`);
      assert.equal(course.url, `${SITE}${path}`);
      assert.equal(course.name, COURSES[path].name);
      assert.equal(course.image, `${SITE}${COURSES[path].image}`);
      assert.equal((course.provider as Node)["@id"], ORGANIZATION);
      assert.equal(course.timeRequired, "P2Y");
      assert.equal((course.hasCourseInstance as Node).courseMode, "Onsite");
    });

    test(`${path}: @ids are unique and WebPage and BreadcrumbList are kept`, () => {
      const ids = nodes(path).map((node) => node["@id"]);
      assert.equal(new Set(ids).size, ids.length);
      assert.equal(ofType(path, "WebPage").length, 1);
      assert.equal(ofType(path, "BreadcrumbList").length, 1);
    });
  }

  test("the provider @id is the sitewide organization", () => {
    assert.ok(SITEWIDE_STRUCTURED_DATA.some((node) => node["@id"] === ORGANIZATION));
  });

  test("only the specialization courses are part of the PGDM course", () => {
    for (const path of PATHS) {
      const parent = ofType(path, "Course")[0].isPartOf as Node | undefined;
      assert.equal(parent?.["@id"], SPECIALIZATIONS.includes(path) ? PARENT : undefined, path);
    }
    for (const path of SPECIALIZATIONS) assert.equal((ofType(path, "Course")[0].teaches as string[]).length, 10);
  });

  test("prices match the Fee Structure page", () => {
    const digits = (value: string) => value.replace(/\D/g, "");
    const [standard, selectGroup] = ofType("/fee-structure", "Course")[0].offers as Node[];
    assert.equal(standard.price, digits(feeStructureData.totalFee));
    assert.equal(selectGroup.price, digits(feeStructureData.selectGroup.totalFee));
    assert.equal((ofType("/programs/pgdm", "Course")[0].offers as Node).price, standard.price);
    assert.equal(ofType("/fee-structure", "OfferCatalog").length, 1);
  });
});

describe("FAQPage structured data", () => {
  type Entry = { "@type": string; name: string; acceptedAnswer: { "@type": string; text: string } };
  type Faq = { question: string; answer: string; table?: { rows: string[][] } };

  const visible: Record<string, { count: number; faqs: readonly Faq[] }> = {
    "/programs/pgdm": {
      count: 6,
      faqs: PGDM_FAQS.map((faq) => ({ question: faq.question, answer: plainText(faq.answer) })),
    },
    "/programs/pgdm-marketing": { count: 7, faqs: MKT_FAQS.items },
    "/programs/pgdm-human-resource-management": { count: 14, faqs: HR_FAQS.items },
    "/programs/ai-analytics-operations": { count: 18, faqs: AIOPS_FAQS.items },
    "/fee-structure": { count: 10, faqs: feeStructureData.faqs.items },
  };

  for (const path of PATHS) {
    test(`${path}: one FAQPage with all ${visible[path].count} visible FAQs, in order`, () => {
      const pages = ofType(path, "FAQPage");
      assert.equal(pages.length, 1);
      assert.equal(pages[0]["@id"], `${SITE}${path}#faq`);
      assert.equal(pages[0].url, `${SITE}${path}`);

      const entries = pages[0].mainEntity as Entry[];
      const { count, faqs } = visible[path];
      assert.equal(entries.length, count);
      assert.deepEqual(entries.map((entry) => entry.name), faqs.map((faq) => faq.question));
      assert.equal(new Set(entries.map((entry) => entry.name)).size, count);
      entries.forEach((entry, index) => {
        if (faqs[index].table) return; // checked below
        assert.equal(entry.acceptedAnswer.text, faqs[index].answer, entry.name);
      });
    });
  }

  test("the scholarship answer includes its visible table, the only table in these FAQs", () => {
    const withTable = PATHS.flatMap((path) => visible[path].faqs.filter((faq) => faq.table));
    assert.equal(withTable.length, 1);
    const entry = (ofType("/fee-structure", "FAQPage")[0].mainEntity as Entry[]).find(
      ({ name }) => name === withTable[0].question,
    );
    assert.equal(
      entry?.acceptedAnswer.text,
      `${withTable[0].answer} 75–80, ₹2.50 lakh; 80–85, ₹3 lakh; 85–90, ₹3.50 lakh; 90–95, ₹4 lakh; Above 95, ₹4.50 lakh.`,
    );
  });
});
