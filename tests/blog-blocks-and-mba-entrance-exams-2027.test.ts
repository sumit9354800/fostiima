import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

import BlogContent from "@/components/blog/BlogContent";
import { PAGE_SEO } from "@/config/page-seo";
import { PAGE_STRUCTURED_DATA } from "@/config/structured-data";
import { isSafeCtaHref, parseCtaData, parseListData, serializeListData } from "@/lib/blog-blocks";
import { withBlogPostingDates } from "@/lib/blog-date";
import { withBlogPostingImage } from "@/lib/blog-structured-data";
import { mapBlocks } from "@/lib/mapper";
import { buildPageMetadata, withPageSeo } from "@/lib/seo";
import type { BlogPost } from "@/types/blog";
import {
  CAT_2026_KEY_DATE,
  MBA_ENTRANCE_EXAMS_2027_BLOCKS,
  MBA_ENTRANCE_EXAMS_2027_BLOG,
  MBA_ENTRANCE_EXAMS_2027_CTA,
  MBA_ENTRANCE_EXAMS_2027_FAQ_HEADING,
  MBA_ENTRANCE_EXAMS_2027_FAQS,
  MBA_ENTRANCE_EXAMS_2027_IMAGES,
  MBA_ENTRANCE_EXAMS_2027_PATH,
  MBA_ENTRANCE_EXAMS_2027_URL,
  type CmsBlockPayload,
} from "@/data/mba-entrance-exams-2027-blog-content";

// A saved row as the Admin blog API stores it (serializeBlockData in
// src/app/api/admin/blog/route.ts: headings keep { level }, other blocks
// keep JSON.stringify(data)).
function toDbBlock(block: CmsBlockPayload, position: number) {
  const now = new Date(0);
  return {
    id: `b${position}`,
    postId: "p",
    type: block.type,
    position,
    content: block.content,
    data:
      block.type === "heading"
        ? JSON.stringify({ level: block.level || 2 })
        : block.data === undefined
          ? null
          : JSON.stringify(block.data),
    createdAt: now,
    updatedAt: now,
  };
}

function render(content: BlogPost["content"]) {
  return renderToStaticMarkup(createElement(BlogContent, { content }));
}

function dbRow(type: string, content: string | null, data: unknown, position = 0) {
  return toDbBlock({ type: type as CmsBlockPayload["type"], content: content ?? "", data: data as Record<string, unknown> }, position);
}

describe("list block: bullet and numbered lists", () => {
  test("lists saved before ordered lists existed still map and render as <ul>", () => {
    // Shape of the 5 list blocks already in the CMS: { items: [...] }, empty content.
    const content = mapBlocks([dbRow("list", "", { items: ["One", "Two"] })]);
    assert.deepEqual(content, [{ type: "list", items: ["One", "Two"] }]);
    const html = render(content);
    assert.match(html, /^<div[^>]*><ul class="[^"]*list-disc[^"]*"><li[^>]*>One<\/li><li[^>]*>Two<\/li><\/ul><\/div>$/);
    assert.doesNotMatch(html, /<ol/);
  });

  test("ordered lists map and render as semantic <ol>", () => {
    const content = mapBlocks([dbRow("list", "", { items: ["First", "Second"], ordered: true })]);
    assert.deepEqual(content, [{ type: "list", items: ["First", "Second"], ordered: true }]);
    const html = render(content);
    assert.match(html, /<ol class="[^"]*list-decimal[^"]*"><li[^>]*>First<\/li><li[^>]*>Second<\/li><\/ol>/);
    assert.doesNotMatch(html, /<ul/);
  });

  test("list items keep safe inline HTML and drop unsafe markup", () => {
    const html = render([
      { type: "list", items: ['<strong>Bold.</strong> See <a href="https://www.fostiima.org/how-to-apply">this</a>', "<script>x</script>plain"] },
    ]);
    assert.match(html, /<li[^>]*><strong>Bold\.<\/strong> See <a href="https:\/\/www\.fostiima\.org\/how-to-apply" target="_blank" rel="noopener noreferrer">this<\/a><\/li>/);
    assert.doesNotMatch(html, /<script/);
  });

  test("parse and serialize round-trip; bad data gives an empty bullet list", () => {
    const stored = serializeListData([" a ", "", "b"], true);
    assert.deepEqual(stored, { items: ["a", "b"], ordered: true });
    assert.deepEqual(parseListData(JSON.stringify(stored)), stored);
    assert.deepEqual(parseListData({ items: ["x"], ordered: "yes" }), { items: ["x"], ordered: false });
    assert.deepEqual(parseListData("not json"), { items: [], ordered: false });
    assert.deepEqual(parseListData(null), { items: [], ordered: false });
  });
});

describe("cta block", () => {
  test("button links must be site-relative or https", () => {
    assert.equal(isSafeCtaHref("/how-to-apply"), true);
    assert.equal(isSafeCtaHref("https://www.fostiima.org/how-to-apply"), true);
    for (const bad of ["javascript:alert(1)", "http://www.fostiima.org/", "//evil.example", "/\\evil.example", "mailto:a@b.c", "", "how-to-apply"]) {
      assert.equal(isSafeCtaHref(bad), false, bad);
    }
  });

  test("unsafe or label-less CTAs are not rendered", () => {
    assert.equal(parseCtaData({ buttonLabel: "Go", buttonHref: "javascript:alert(1)" }), null);
    assert.equal(parseCtaData({ buttonLabel: " ", buttonHref: "/how-to-apply" }), null);
    assert.deepEqual(
      mapBlocks([dbRow("cta", "", { buttonLabel: "Go", buttonHref: "javascript:alert(1)" }), dbRow("paragraph", "After", undefined, 1)]),
      [{ type: "paragraph", content: "After" }],
    );
  });

  test("renders an accessible link button with sanitized lead-in text", () => {
    const [block] = mapBlocks([dbRow("cta", "", { text: 'Read <a href="/how-to-apply">this</a><img src=x onerror=alert(1)>', buttonLabel: "Apply Now", buttonHref: "/how-to-apply" })]);
    assert.deepEqual(block, { type: "cta", text: 'Read <a href="/how-to-apply">this</a><img src=x onerror=alert(1)>', buttonLabel: "Apply Now", buttonHref: "/how-to-apply" });
    const html = render([block]);
    assert.match(html, /<aside aria-label="Apply Now"/);
    assert.match(html, /<a href="\/how-to-apply" class="[^"]*min-h-11[^"]*focus-visible:outline[^"]*">Apply Now<\/a>/);
    assert.doesNotMatch(html, /<img|onerror/);
  });
});

describe("existing block types render as before", () => {
  test("headings, paragraphs, images and tables", () => {
    const content = mapBlocks([
      toDbBlock({ type: "heading", content: "H2 text", level: 2 }, 0),
      toDbBlock({ type: "heading", content: "H3 text", level: 3 }, 1),
      // Level 4 headings exist in older CMS rows (the editor offers H2/H3 only).
      { ...toDbBlock({ type: "heading", content: "H4 text" }, 2), data: JSON.stringify({ level: 4 }) },
      dbRow("paragraph", 'A <strong>b</strong> <a href="/x">c</a>', null, 3),
      dbRow("image", "Cap", { src: "https://example.com/a.webp", alt: "Alt text", caption: "Cap" }, 4),
      dbRow("table", "", { headers: ["A", "B"], rows: [["1", "2"]] }, 5),
      dbRow("something-unknown", "Fallback paragraph", null, 6),
    ]);
    assert.deepEqual(content.map((block) => block.type), ["heading", "heading", "heading", "paragraph", "image", "table", "paragraph"]);
    const html = render(content);
    assert.match(html, /<h2[^>]*>H2 text<\/h2><h3[^>]*>H3 text<\/h3><h4[^>]*>H4 text<\/h4>/);
    assert.match(html, /<p class="blog-content-paragraph[^"]*">A <strong>b<\/strong> <a href="\/x" target="_blank" rel="noopener noreferrer">c<\/a><\/p>/);
    assert.match(html, /<figure[^>]*><img src="https:\/\/example\.com\/a\.webp" alt="Alt text" loading="lazy"[^>]*\/><figcaption[^>]*>Cap<\/figcaption><\/figure>/);
    assert.match(html, /<div class="[^"]*overflow-x-auto[^"]*"><table[^>]*><thead><tr[^>]*><th[^>]*>A<\/th><th[^>]*>B<\/th><\/tr><\/thead><tbody><tr[^>]*><td[^>]*>1<\/td><td[^>]*>2<\/td><\/tr><\/tbody><\/table><\/div>/);
    assert.match(html, /<p[^>]*>Fallback paragraph<\/p>/);
  });
});

describe("Blog 3 content payload (from the DOCX)", () => {
  const blocks = MBA_ENTRANCE_EXAMS_2027_BLOCKS;
  const all = JSON.stringify(blocks);

  test("section headings in DOCX order, all H2; FAQ questions H3", () => {
    assert.deepEqual(
      blocks.filter((block) => block.type === "heading" && block.level === 2).map((block) => block.content),
      [
        "The five exams at a glance",
        "CAT: the IIM gateway",
        "XAT: decision-making under pressure",
        "CMAT: the NTA route to AICTE-approved colleges",
        "MAT: the flexible one",
        "CUET PG: for university MBA programmers",
        "How to choose: match the exam to your profile",
        "Can you take more than one exam?",
        "Four mistakes aspirants make",
        "Is CAT compulsory for PGDM in Delhi NCR?",
        "What your score unlocks at FOSTIIMA",
        "Quick decision checklist",
        "Frequently Asked Questions",
      ],
    );
    assert.equal(MBA_ENTRANCE_EXAMS_2027_FAQ_HEADING, "Frequently Asked Questions");
    assert.deepEqual(
      blocks.filter((block) => block.type === "heading" && block.level === 3).map((block) => block.content),
      MBA_ENTRANCE_EXAMS_2027_FAQS.map((faq) => faq.question),
    );
    assert.deepEqual(
      MBA_ENTRANCE_EXAMS_2027_FAQS.map((faq) => faq.question.slice(0, 3)),
      ["Q1.", "Q2.", "Q3.", "Q4.", "Q5.", "Q6."],
    );
  });

  test("both tables, a bullet list and a numbered list are real blocks", () => {
    const tables = blocks.filter((block) => block.type === "table");
    assert.equal(tables.length, 2);
    assert.equal((tables[0].data?.rows as string[][]).length, 5);
    assert.equal((tables[1].data?.rows as string[][]).length, 5);
    assert.equal((tables[0].data?.rows as string[][])[0][2], CAT_2026_KEY_DATE);

    const lists = blocks.filter((block) => block.type === "list");
    assert.deepEqual(lists.map((block) => [block.data?.ordered, (block.data?.items as string[]).length]), [[false, 4], [true, 5]]);
    // No fake lists stored as paragraphs.
    for (const block of blocks.filter((item) => item.type === "paragraph")) {
      assert.doesNotMatch(block.content, /<(ul|ol|li)\b|^\s*(\d+\.|[-•*])\s/);
    }
  });

  test("links: all 12 DOCX links are present; author notes are not", () => {
    const hrefs = [...all.matchAll(/href=\\"([^"\\]+)\\"/g)].map((match) => match[1]);
    assert.deepEqual([...new Set(hrefs)].sort(), [
      "https://www.fostiima.org/awards-accreditation",
      "https://www.fostiima.org/blog/best-mba-colleges-accepting-cat-scores",
      "https://www.fostiima.org/blog/best-mba-colleges-accepting-cmat-score-in-delhi",
      "https://www.fostiima.org/blog/cat-score-vs-percentile-percentile-data-and-insights",
      "https://www.fostiima.org/blog/gd-topics-group-discussion-topics-for-mba-admission-2024",
      "https://www.fostiima.org/blog/mba-eligibility-admission-criteria-minimum-qualification-and-percentage-entrance-exams-2024",
      "https://www.fostiima.org/blog/the-cuet-pg-mba-syllabus-2025-preparation",
      "https://www.fostiima.org/blog/xat-2025-notification-registration-exam-dates-pattern-syllabus-preparation-tips",
      "https://www.fostiima.org/how-to-apply",
      "https://www.fostiima.org/mba-colleges-in-delhi-without-cat",
      "https://www.fostiima.org/programs/pgdm",
    ]);
    // 12 DOCX links (How to Apply appears twice).
    assert.equal(hrefs.length, 12);
    assert.match(all, /Once our dedicated page is live, you can also read about <a href=\\"https:\/\/www\.fostiima\.org\/mba-colleges-in-delhi-without-cat\\">MBA colleges in Delhi without CAT<\/a>\./);
    assert.doesNotMatch(all, /Cannibali[sz]ation|Fact check|Title tag|Meta description|Robots|Primary keyword|marked ###/i);
    assert.doesNotMatch(all, /image1\.jpg|blog-images\//);
  });

  test("ends with the CTA: DOCX text, Apply Now, How to Apply page", () => {
    const last = blocks[blocks.length - 1];
    assert.equal(last.type, "cta");
    assert.deepEqual(last.data, { ...MBA_ENTRANCE_EXAMS_2027_CTA });
    assert.equal(MBA_ENTRANCE_EXAMS_2027_CTA.buttonLabel, "Apply Now");
    assert.equal(MBA_ENTRANCE_EXAMS_2027_CTA.buttonHref, "https://www.fostiima.org/how-to-apply");
  });

  test("the saved payload renders: H2/H3, tables, <ul>, <ol>, FAQs and the CTA button", () => {
    const content = mapBlocks(blocks.map(toDbBlock));
    assert.equal(content.length, blocks.length);
    const html = render(content);
    assert.equal(html.match(/<h2/g)?.length, 13);
    assert.equal(html.match(/<h3/g)?.length, 6);
    assert.equal(html.match(/<table/g)?.length, 2);
    assert.equal(html.match(/<ul /g)?.length, 1);
    assert.equal(html.match(/<ol /g)?.length, 1);
    assert.match(html, /<a href="https:\/\/www\.fostiima\.org\/how-to-apply" class="[^"]*">Apply Now<\/a><\/aside><\/div>$/);
    for (const faq of MBA_ENTRANCE_EXAMS_2027_FAQS) {
      assert.ok(html.includes(faq.answer.replace(/’/g, "&#x27;")) || html.includes(faq.answer), faq.question);
    }
    assert.doesNotMatch(html, /<script|javascript:/);
  });

  test("post fields and image alt texts as in the DOCX", () => {
    assert.equal(MBA_ENTRANCE_EXAMS_2027_BLOG.headline, "MBA Entrance Exams 2027: CAT vs XAT vs CMAT vs MAT vs CUET PG, Which One Should You Take?");
    assert.equal(MBA_ENTRANCE_EXAMS_2027_BLOG.category, "MBA Entrance Exams");
    assert.equal(MBA_ENTRANCE_EXAMS_2027_IMAGES.cover.alt, "Comparison of CAT, XAT, CMAT, MAT and CUET PG MBA entrance exams for 2027");
    assert.equal(MBA_ENTRANCE_EXAMS_2027_IMAGES.comparisonTable.alt, "Side-by-side table showing conductor, date and format of five MBA entrance exams");
    assert.equal(MBA_ENTRANCE_EXAMS_2027_IMAGES.decisionFlowchart.alt, "Flowchart helping students choose an MBA entrance exam based on their target college");
  });
});

describe("Blog 3 SEO", () => {
  test("PAGE_SEO entry matches the brief; title has no duplicate brand suffix; canonical is the slug", () => {
    const seo = PAGE_SEO[MBA_ENTRANCE_EXAMS_2027_PATH];
    assert.deepEqual(seo, {
      title: "MBA Entrance Exams 2027: CAT vs XAT vs CMAT vs MAT",
      description: "Not sure which MBA entrance exam to take for 2027? Compare CAT, XAT, CMAT, MAT and CUET PG on pattern, difficulty, dates and college options.",
      keywords: "mba entrance exams 2027, cat vs xat vs cmat vs mat, which mba entrance exam, mba entrance exam comparison",
      ogTitle: "MBA Entrance Exams 2027: CAT vs XAT vs CMAT vs MAT",
      ogDescription: "A simple side-by-side comparison of CAT, XAT, CMAT, MAT and CUET PG, with a clear way to pick the exam that fits your profile.",
    });
    assert.equal(seo.title, MBA_ENTRANCE_EXAMS_2027_BLOG.metaTitle);
    assert.equal(seo.description, MBA_ENTRANCE_EXAMS_2027_BLOG.metaDescription);

    // Same call as src/app/(site)/blog/[slug]/page.tsx.
    const metadata = withPageSeo(
      MBA_ENTRANCE_EXAMS_2027_PATH,
      buildPageMetadata({
        title: "CMS title",
        description: "CMS description",
        path: MBA_ENTRANCE_EXAMS_2027_PATH,
        image: null,
        imageAlt: "x",
        type: "article",
      }),
    );
    assert.deepEqual(metadata.title, { absolute: "MBA Entrance Exams 2027: CAT vs XAT vs CMAT vs MAT" });
    assert.equal(metadata.description, seo.description);
    assert.equal(metadata.alternates?.canonical, MBA_ENTRANCE_EXAMS_2027_URL);
    assert.equal(MBA_ENTRANCE_EXAMS_2027_URL, "https://www.fostiima.org/blog/mba-entrance-exams-2027-cat-vs-xat-vs-cmat-vs-mat");
    const og = metadata.openGraph as { title?: string; description?: string; url?: string };
    assert.equal(og.title, seo.ogTitle);
    assert.equal(og.description, seo.ogDescription);
    assert.equal(og.url, MBA_ENTRANCE_EXAMS_2027_URL);
  });
});

describe("Blog 3 structured data", () => {
  const nodes = (PAGE_STRUCTURED_DATA[MBA_ENTRANCE_EXAMS_2027_PATH] ?? []) as Record<string, unknown>[];

  test("one BlogPosting and one FAQPage; dates and image are not hard-coded", () => {
    assert.deepEqual(nodes.map((node) => node["@type"]), ["BlogPosting", "FAQPage"]);
    const post = nodes[0];
    assert.equal(post.headline, MBA_ENTRANCE_EXAMS_2027_BLOG.headline);
    assert.equal(post.description, MBA_ENTRANCE_EXAMS_2027_BLOG.metaDescription);
    assert.equal(post.url, MBA_ENTRANCE_EXAMS_2027_URL);
    assert.equal((post.mainEntityOfPage as { "@id": string })["@id"], MBA_ENTRANCE_EXAMS_2027_URL);
    assert.equal(post.articleSection, "MBA Entrance Exams");
    // Added from the database when the page renders (next test).
    assert.equal("datePublished" in post, false);
    assert.equal("dateModified" in post, false);
    assert.equal("image" in post, false);
  });

  test("as rendered: dates from publishedAt/updatedAt in +05:30, image = stored cover", () => {
    // The production record's values (read-only audit, 2026-12-24).
    const cover =
      "https://bdaddtyz0jzeqxij.public.blob.vercel-storage.com/blog/images/1798090593539-CaPwmiT1XW5ktvkRw6QfQBYy3VRf8F.webp";
    // Same calls as src/app/(site)/blog/[slug]/page.tsx.
    const rendered = withBlogPostingImage(
      withBlogPostingDates(nodes, "2026-12-24T05:33:21.886Z", "2026-12-24T05:38:29.686Z"),
      cover,
    ) as Record<string, unknown>[];

    assert.deepEqual(rendered.map((node) => node["@type"]), ["BlogPosting", "FAQPage"]);
    assert.equal(rendered[0].datePublished, "2026-12-24T11:03:21+05:30");
    assert.equal(rendered[0].dateModified, "2026-12-24T11:08:29+05:30");
    assert.deepEqual(rendered[0].image, { "@type": "ImageObject", url: cover });
    assert.equal("image" in rendered[1], false);
    // The config object itself is not modified.
    assert.equal("image" in nodes[0], false);
  });

  test("FAQPage: the six visible FAQs, without the visible Q1.–Q6. numbering", () => {
    const faq = nodes[1] as { "@id": string; mainEntity: { name: string; acceptedAnswer: { text: string } }[] };
    assert.equal(faq["@id"], `${MBA_ENTRANCE_EXAMS_2027_URL}#faq`);
    const visible = MBA_ENTRANCE_EXAMS_2027_BLOCKS.flatMap((block, index, list) =>
      block.type === "heading" && block.level === 3 ? [[block.content, list[index + 1].content]] : [],
    );
    assert.equal(visible.length, 6);

    assert.deepEqual(faq.mainEntity.map((entry) => entry.name), [
      "Which MBA entrance exam is the easiest to crack?",
      "Can I still take an entrance exam for 2027 admission after CAT?",
      "Is CAT compulsory for MBA or PGDM admission in Delhi NCR?",
      "Can one entrance exam score be used for many colleges?",
      "Should I take CMAT or MAT?",
      "Is a CUET PG score valid for PGDM colleges?",
    ]);
    // Same questions as the visible headings, minus "Qn. "; answers identical.
    assert.deepEqual(
      faq.mainEntity.map((entry, index) => [`Q${index + 1}. ${entry.name}`, entry.acceptedAnswer.text]),
      visible,
    );
  });

  test("no other entry duplicates this post's JSON-LD", () => {
    const urls = Object.entries(PAGE_STRUCTURED_DATA)
      .filter(([path]) => path !== MBA_ENTRANCE_EXAMS_2027_PATH)
      .filter(([, value]) => JSON.stringify(value).includes(MBA_ENTRANCE_EXAMS_2027_URL));
    assert.deepEqual(urls, []);
  });
});
