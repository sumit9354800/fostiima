import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

import BlogContent from "@/components/blog/BlogContent";
import { PAGE_STRUCTURED_DATA } from "@/config/structured-data";
import {
  BEST_MBA_DELHI_BLOG,
  BEST_MBA_DELHI_BLOG_PATH,
  BEST_MBA_DELHI_FAQ_HEADING,
  BEST_MBA_DELHI_FAQS,
} from "@/data/best-mba-colleges-delhi-blog-content";

// The post body is in the CMS database. These tests cover what lives in code:
// the JSON-LD values that must mirror the post's visible title, banner
// paragraph and FAQs ("Best MBA Colleges in Delhi Page – SEO Content &
// Replacement Guide.docx"), and the list-item rendering the post's new lists use.

describe("Best MBA Colleges in Delhi blog: schema mirrors the DOCX content", () => {
  test("headline, description and FAQs read as in the document", () => {
    assert.equal(BEST_MBA_DELHI_BLOG.headline, "Best MBA Colleges in Delhi: Comparing ROI, Placement Packages and Fees");
    assert.equal(
      BEST_MBA_DELHI_BLOG.description,
      "Compare the best MBA colleges in Delhi NCR on fees, placement packages and ROI, and learn how to pick the right B-school for your career goals.",
    );
    assert.equal(BEST_MBA_DELHI_FAQ_HEADING, "Frequently Asked Questions about the Best MBA Colleges in Delhi");
    assert.deepEqual(
      BEST_MBA_DELHI_FAQS.map((faq) => faq.question),
      [
        "Which are the best MBA colleges in Delhi?",
        "What is the average fee of the top MBA colleges in Delhi?",
        "How do I calculate the ROI of an MBA from a Delhi NCR college?",
        "What placement package can I expect from the best MBA colleges in Delhi NCR?",
        "How do I choose the best institute for MBA in Delhi?",
        "What factors are used to rank the top 10 MBA colleges in Delhi?",
      ],
    );
    assert.equal(
      BEST_MBA_DELHI_FAQS[5].answer,
      "Common factors include approvals and accreditation, faculty quality, placement outcomes, recruiter diversity, industry links, alumni network, infrastructure and overall ROI.",
    );
  });

  test("BlogPosting has no hard-coded dates (added from the database); FAQPage mirrors the visible FAQs", () => {
    const nodes = (PAGE_STRUCTURED_DATA[BEST_MBA_DELHI_BLOG_PATH] ?? []) as Record<string, unknown>[];
    assert.deepEqual(nodes.map((node) => node["@type"]), ["BlogPosting", "FAQPage"]);
    const [post, faq] = nodes as [
      Record<string, unknown>,
      { "@id": string; mainEntity: { name: string; acceptedAnswer: { text: string } }[] },
    ];
    assert.equal(post.headline, BEST_MBA_DELHI_BLOG.headline);
    assert.equal("datePublished" in post, false);
    assert.equal("dateModified" in post, false);
    assert.equal(
      (post.mainEntityOfPage as { "@id": string })["@id"],
      "https://www.fostiima.org/blog/best-mba-colleges-in-delhi-ncr-comparing-roi-placement-packages-and-fees",
    );
    assert.equal(faq["@id"], `https://www.fostiima.org${BEST_MBA_DELHI_BLOG_PATH}#faq`);
    assert.deepEqual(
      faq.mainEntity.map((entry) => [entry.name, entry.acceptedAnswer.text]),
      BEST_MBA_DELHI_FAQS.map((entry) => [entry.question, entry.answer]),
    );
  });
});

describe("BlogContent list items", () => {
  const render = (items: string[]) =>
    renderToStaticMarkup(createElement(BlogContent, { content: [{ type: "list", items }] }));

  test("plain-text items render exactly as before (escaped text)", () => {
    const html = render(["It's plain", "A <b-tag> & \"quote\"", "Line\nbreak"]);
    assert.match(html, /<li class="pl-1 \[overflow-wrap:anywhere\]">It&#x27;s plain<\/li>/);
    assert.match(html, />A &lt;b-tag&gt; &amp; &quot;quote&quot;<\/li>/);
    assert.match(html, />Line\nbreak<\/li>/);
  });

  test("an item with a saved link renders the sanitized link", () => {
    const html = render(['AICTE-approved, two-year full-time <a href="https://www.fostiima.org/programs">PGDM program</a>']);
    assert.match(
      html,
      />AICTE-approved, two-year full-time <a href="https:\/\/www\.fostiima\.org\/programs" target="_blank" rel="noopener noreferrer">PGDM program<\/a><\/li>/,
    );
  });

  test("unsafe link targets are dropped, as in paragraphs", () => {
    const html = render(['Click <a href="javascript:alert(1)">here</a>']);
    assert.doesNotMatch(html, /javascript:/);
    assert.match(html, />Click here<\/li>/);
  });
});
