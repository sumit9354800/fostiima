// BlogPosting image from the stored cover (withBlogPostingImage), and the
// versioned getBlogBySlug cache key that keeps posts cached before updatedAt
// was mapped from being served (2026-12-24). Run: npm test.

import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

import { PAGE_STRUCTURED_DATA } from "@/config/structured-data";
import { withBlogPostingImage } from "@/lib/blog-structured-data";

const COVER = "https://bdaddtyz0jzeqxij.public.blob.vercel-storage.com/blog/images/cover.webp";
const posting = (extra: Record<string, unknown> = {}) => ({ "@type": "BlogPosting", headline: "H", ...extra });

describe("withBlogPostingImage", () => {
  test("adds the stored cover to a BlogPosting with no image", () => {
    const [post, faq] = withBlogPostingImage([posting(), { "@type": "FAQPage" }], COVER) as Record<string, unknown>[];

    assert.deepEqual(post.image, { "@type": "ImageObject", url: COVER });
    assert.equal("image" in faq, false);
  });

  test("keeps an image the config already names", () => {
    const configured = { "@type": "ImageObject", url: "https://example.org/configured.webp" };
    const [post] = withBlogPostingImage([posting({ image: configured })], COVER) as Record<string, unknown>[];

    assert.deepEqual(post.image, configured);
  });

  test("site-relative covers become absolute; unusable covers add nothing", () => {
    const [relative] = withBlogPostingImage([posting()], "/images/a.webp") as Record<string, unknown>[];
    assert.deepEqual(relative.image, { "@type": "ImageObject", url: "https://www.fostiima.org/images/a.webp" });

    for (const bad of [null, undefined, "", "   ", "http://insecure.example/a.webp", "javascript:alert(1)", "//cdn.example/a.webp", 'https://a.example/x"y']) {
      const [post] = withBlogPostingImage([posting()], bad) as Record<string, unknown>[];
      assert.equal("image" in post, false, String(bad));
    }
  });

  test("works inside @graph and does not modify its input", () => {
    const input = { "@context": "https://schema.org", "@graph": [posting()] };
    const out = withBlogPostingImage(input, COVER) as { "@graph": Record<string, unknown>[] };

    assert.deepEqual(out["@graph"][0].image, { "@type": "ImageObject", url: COVER });
    assert.equal("image" in input["@graph"][0], false);
  });

  test("blog posts whose config names an image keep exactly that image", () => {
    for (const [path, entry] of Object.entries(PAGE_STRUCTURED_DATA)) {
      if (!path.startsWith("/blog/")) continue;
      const before = (entry as Record<string, unknown>[]).find((node) => node["@type"] === "BlogPosting");
      if (!before || before.image == null) continue;

      const after = (withBlogPostingImage(entry, COVER) as Record<string, unknown>[]).find(
        (node) => node["@type"] === "BlogPosting",
      );
      assert.deepEqual(after?.image, before.image, path);
    }
  });
});

describe("getBlogBySlug cache key", () => {
  const queries = readFileSync("src/lib/queries.ts", "utf8");

  test("is versioned past the entries cached without updatedAt", () => {
    assert.match(queries, /\["blog-by-slug", "v2"\]/);
    assert.doesNotMatch(queries, /\["blog-by-slug"\]/);
  });

  test("the cached post is mapped with updatedAt", () => {
    const mapper = readFileSync("src/lib/mapper.ts", "utf8");

    assert.match(mapper, /updatedAt: post\.updatedAt\.toISOString\(\)/);
    // The full row is loaded (include, not a select that could drop updatedAt).
    assert.match(queries, /findFirst\(\{\s*where: \{\s*slug,\s*status: "published",\s*\},\s*include: blogInclude,/);
  });

  test("the post page fills BlogPosting dates and image from the database", () => {
    const page = readFileSync("src/app/(site)/blog/[slug]/page.tsx", "utf8");

    assert.match(
      page,
      /withBlogPostingImage\(\s*withBlogPostingDates\(\s*PAGE_STRUCTURED_DATA\[`\/blog\/\$\{blog\.slug\}`\],\s*blog\.publishedAt,\s*blog\.updatedAt,\s*\),\s*blog\.coverImage,\s*\)/,
    );
  });
});
