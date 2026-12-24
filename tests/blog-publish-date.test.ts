import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

import { execFileSync } from "node:child_process";

import { formatBlogDate, resolvePublishedAt, toIstIsoString, withBlogPostingDates } from "@/lib/blog-date";
import { mapDbBlogPost } from "@/lib/mapper";
import { PAGE_STRUCTURED_DATA } from "@/config/structured-data";


// Publication date rules (approved 2026-12-23): the first publication date is
// permanent, and every visible blog date is a date only, in IST.

const FIRST_PUBLISH = new Date("2026-11-12T06:30:00.000Z");
const LATER = new Date("2026-12-23T10:00:00.000Z");

describe("resolvePublishedAt", () => {
  test("first publication sets the date when none is stored", () => {
    assert.equal(resolvePublishedAt(null, "published", FIRST_PUBLISH), FIRST_PUBLISH);
  });

  test("a draft with no stored date stays without a date", () => {
    assert.equal(resolvePublishedAt(null, "draft", LATER), null);
  });

  test("multiple edits after publication keep the stored date", () => {
    let stored: Date | null = resolvePublishedAt(null, "published", FIRST_PUBLISH);

    for (let i = 1; i <= 5; i++) {
      stored = resolvePublishedAt(stored, "published", new Date(LATER.getTime() + i * 60_000));
    }

    assert.equal(stored?.toISOString(), FIRST_PUBLISH.toISOString());
  });

  test("Publish -> Draft -> Publish keeps the first date", () => {
    const published = resolvePublishedAt(null, "published", FIRST_PUBLISH);
    const drafted = resolvePublishedAt(published, "draft", LATER);
    const republished = resolvePublishedAt(drafted, "published", LATER);

    assert.equal(drafted?.toISOString(), FIRST_PUBLISH.toISOString());
    assert.equal(republished?.toISOString(), FIRST_PUBLISH.toISOString());
  });

  test("an existing stored date is returned unchanged in every status", () => {
    const existing = new Date("2026-12-21T04:12:33.000Z");

    assert.equal(resolvePublishedAt(existing, "published", LATER), existing);
    assert.equal(resolvePublishedAt(existing, "draft", LATER), existing);
  });
});

describe("formatBlogDate", () => {
  test("shows a date only, with no time", () => {
    const text = formatBlogDate("2026-11-12T06:30:00.000Z");

    assert.equal(text, "12 November 2026");
    assert.doesNotMatch(text, /\d{1,2}:\d{2}|am|pm|T/i);
  });

  test("uses IST for dates near midnight", () => {
    // 19:00 UTC on 15 Dec is 00:30 IST on 16 Dec.
    assert.equal(formatBlogDate("2026-12-15T19:00:00.000Z"), "16 December 2026");
    // 18:29 UTC on 15 Dec is still 23:59 IST on 15 Dec.
    assert.equal(formatBlogDate("2026-12-15T18:29:00.000Z"), "15 December 2026");
  });

  test("gives the same text for a Date and its ISO string", () => {
    const date = new Date("2026-12-15T19:00:00.000Z");

    assert.equal(formatBlogDate(date), formatBlogDate(date.toISOString()));
  });

  test("returns an empty string for a missing or invalid date", () => {
    assert.equal(formatBlogDate(null), "");
    assert.equal(formatBlogDate(undefined), "");
    assert.equal(formatBlogDate(""), "");
    assert.equal(formatBlogDate("not a date"), "");
  });
});

// Admin shows the last edit (updatedAt); the public site shows the first
// publication (publishedAt) and never updatedAt (2026-12-23).
describe("which date each page shows", () => {
  const read = (path: string) => readFileSync(path, "utf8");

  // Policy of 2026-12-24: the list shows both dates (rendered output is
  // checked in tests/blog-date-display.test.ts).
  test("Admin blog list: 'Published On' publishedAt, 'Last Updated On' updatedAt", () => {
    const source = read("src/app/admin/(protected)/blog/page.tsx");

    assert.match(source, /<th[^>]*>Published On<\/th>\s*<th[^>]*>Last Updated On<\/th>/);
    assert.match(source, /formatBlogDate\(blog\.publishedAt\)/);
    assert.match(source, /formatBlogDate\(blog\.updatedAt\)/);
    assert.doesNotMatch(source, /<th[^>]*>Updated<\/th>/);
  });

  test("public blog card and detail page: publishedAt only", () => {
    for (const path of [
      "src/components/blog/BlogCard.tsx",
      "src/app/(site)/blog/[slug]/page.tsx",
    ]) {
      const source = read(path);

      assert.match(source, /formatBlogDate\(blog\.publishedAt\)/, path);
      // updatedAt is never shown: not formatted and not used as <time dateTime>.
      assert.doesNotMatch(source, /formatBlogDate\(blog\.updatedAt\)|dateTime=\{blog\.updatedAt\}/, path);
    }

    assert.doesNotMatch(read("src/components/blog/BlogCard.tsx"), /updatedAt/);
    assert.match(read("src/app/(site)/blog/[slug]/page.tsx"), /dateTime=\{blog\.publishedAt\}/);
  });

  test("detail page: BlogPosting dates come from publishedAt and updatedAt", () => {
    const source = read("src/app/(site)/blog/[slug]/page.tsx");

    assert.match(source, /withBlogPostingDates\(\s*PAGE_STRUCTURED_DATA\[[^\]]+\],\s*blog\.publishedAt,\s*blog\.updatedAt,?\s*\)/);
  });

  // Rendered output is checked in tests/blog-date-display.test.ts.
  test("Admin editor: 'Published On' publishedAt, 'Last Updated On' updatedAt", () => {
    const editor = read("src/components/admin/blog/BlogEditor.tsx");
    const editPage = read("src/app/admin/(protected)/blog/[id]/edit/page.tsx");

    assert.match(editor, /Published On:\{" "\}\s*\{formatBlogDate\(initialData\.publishedAt\)/);
    assert.match(editor, /Last Updated On:\{" "\}\s*\{formatBlogDate\(initialData\.updatedAt\)/);
    assert.doesNotMatch(editor, /Published On:\{" "\}\s*\{formatBlogDate\(initialData\.updatedAt\)/);
    assert.match(editPage, /publishedAt: blog\.publishedAt\?\.toISOString\(\) \?\? null/);
    assert.match(editPage, /updatedAt: blog\.updatedAt\.toISOString\(\)/);
  });
});

// Every write path uses the one rule, and Prisma alone sets updatedAt.
describe("save routes", () => {
  const read = (path: string) => readFileSync(path, "utf8");
  const createRoute = read("src/app/api/admin/blog/route.ts");
  const updateRoute = read("src/app/api/admin/blog/[id]/route.ts");

  test("create: first publication date from the shared rule; client value ignored", () => {
    assert.match(createRoute, /publishedAt: resolvePublishedAt\(\s*null,/);
    assert.doesNotMatch(createRoute, /new Date\(publishedAt\)/);
    assert.doesNotMatch(createRoute, /^\s*publishedAt,\s*$/m);
  });

  test("update: stored date passed to the shared rule (kept on edit, Draft and republish)", () => {
    assert.match(updateRoute, /select: \{ id: true, publishedAt: true \}/);
    assert.match(updateRoute, /publishedAt: resolvePublishedAt\(\s*existingBlog\.publishedAt,/);
  });

  test("updatedAt is set by Prisma on every successful save, never by hand", () => {
    const schema = read("prisma/schema.prisma");
    const blogPostModel = schema.slice(schema.indexOf("model BlogPost {"), schema.indexOf("}", schema.indexOf("model BlogPost {")));

    assert.match(blogPostModel, /updatedAt\s+DateTime\s+@updatedAt/);
    assert.match(blogPostModel, /publishedAt\s+DateTime\?/);
    // No hand-set updatedAt (the only mention allowed is the list's sort order).
    assert.doesNotMatch(createRoute + updateRoute, /updatedAt:(?!\s*"desc")/);
    // The update writes the post row in the same transaction as its blocks.
    assert.match(updateRoute, /tx\.blogPost\.update\(/);
  });

  test("only these two routes write blog posts", () => {
    const hits = execFileSync("git", ["grep", "-l", "-E", "blogPost\\.(create|update|upsert|updateMany|createMany)\\(", "--", "src", ":!src/generated"], { encoding: "utf8" })
      .trim().split("\n").sort();

    assert.deepEqual(hits, ["src/app/api/admin/blog/[id]/route.ts", "src/app/api/admin/blog/route.ts"]);
  });
});

describe("toIstIsoString", () => {
  test("writes the same instant with the IST offset", () => {
    assert.equal(toIstIsoString("2026-12-16T06:14:12.000Z"), "2026-12-16T11:44:12+05:30");
    // 19:00 UTC on 15 Dec is 00:30 IST on 16 Dec.
    assert.equal(toIstIsoString(new Date("2026-12-15T19:00:00.000Z")), "2026-12-16T00:30:00+05:30");
    assert.equal(new Date(toIstIsoString("2026-12-16T06:14:12.000Z")!).toISOString(), "2026-12-16T06:14:12.000Z");
  });

  test("returns null for a missing or invalid date", () => {
    assert.equal(toIstIsoString(null), null);
    assert.equal(toIstIsoString(""), null);
    assert.equal(toIstIsoString("not a date"), null);
  });
});

describe("withBlogPostingDates (BlogPosting JSON-LD)", () => {
  const schema = [
    { "@context": "https://schema.org", "@type": "BlogPosting", headline: "H", datePublished: "2026-11-12", dateModified: "2026-12-19" },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [] },
  ];

  test("datePublished = publishedAt, dateModified = updatedAt, replacing hard-coded values", () => {
    const [posting, faq] = withBlogPostingDates(schema, "2026-12-21T11:39:16.000Z", "2026-12-23T11:57:04.000Z") as Record<string, unknown>[];

    assert.equal(posting.datePublished, "2026-12-21T17:09:16+05:30");
    assert.equal(posting.dateModified, "2026-12-23T17:27:04+05:30");
    assert.equal(posting.headline, "H");
    assert.deepEqual(faq, schema[1]);
  });

  test("never reversed: dateModified is not earlier than datePublished", () => {
    const [posting] = withBlogPostingDates(schema, "2026-12-21T11:39:16.000Z", "2026-12-01T00:00:00.000Z") as Record<string, unknown>[];

    assert.equal(posting.dateModified, posting.datePublished);
  });

  test("a missing date is left out, not invented or kept from the hard-coded value", () => {
    const [noDates] = withBlogPostingDates(schema, "", undefined) as Record<string, unknown>[];
    const [onlyUpdated] = withBlogPostingDates(schema, null, "2026-12-23T11:57:04.000Z") as Record<string, unknown>[];

    assert.equal("datePublished" in noDates, false);
    assert.equal("dateModified" in noDates, false);
    assert.equal("datePublished" in onlyUpdated, false);
    assert.equal(onlyUpdated.dateModified, "2026-12-23T17:27:04+05:30");
  });

  test("handles @graph and undefined schemas, and does not change its input", () => {
    const graph = { "@context": "https://schema.org", "@graph": [{ "@type": ["BlogPosting"], datePublished: "x" }] };
    const out = withBlogPostingDates(graph, "2026-12-09T13:05:29.000Z", "2026-12-09T13:05:29.000Z") as { "@graph": Record<string, unknown>[] };

    assert.equal(out["@graph"][0].datePublished, "2026-12-09T18:35:29+05:30");
    assert.equal(graph["@graph"][0].datePublished, "x");
    assert.equal(schema[0].datePublished, "2026-11-12");
    assert.equal(withBlogPostingDates(undefined, "2026-12-09T13:05:29.000Z", null), undefined);
  });

  test("no blog BlogPosting in structured-data.ts hard-codes a date", () => {
    for (const [path, value] of Object.entries(PAGE_STRUCTURED_DATA)) {
      if (!path.startsWith("/blog/")) continue;

      for (const node of ([] as Record<string, unknown>[]).concat(value as Record<string, unknown>[])) {
        assert.equal("datePublished" in node, false, path);
        assert.equal("dateModified" in node, false, path);
      }
    }
  });

  test("every CMS post's BlogPosting in structured-data.ts takes the database dates", () => {
    for (const [path, value] of Object.entries(PAGE_STRUCTURED_DATA)) {
      if (!path.startsWith("/blog/")) continue;

      const nodes = ([] as Record<string, unknown>[]).concat(
        withBlogPostingDates(value, "2026-12-09T13:05:29.000Z", "2026-12-23T07:00:00.000Z") as Record<string, unknown>[],
      );

      for (const node of nodes.filter((n) => n["@type"] === "BlogPosting")) {
        assert.equal(node.datePublished, "2026-12-09T18:35:29+05:30", path);
        assert.equal(node.dateModified, "2026-12-23T12:30:00+05:30", path);
      }
    }
  });
});

describe("mapDbBlogPost dates", () => {
  const base = {
    id: "1", slug: "s", title: "t", excerpt: "e", category: "c", coverImage: "", coverImageAlt: "a", author: "x",
    status: "published" as const, metaTitle: null, metaDescription: null, blocks: [], blogKeywords: [],
  };

  test("passes publishedAt and updatedAt through separately", () => {
    const post = mapDbBlogPost({ ...base, publishedAt: new Date("2026-11-12T06:30:00.000Z"), updatedAt: new Date("2026-12-23T10:00:00.000Z") });

    assert.equal(post.publishedAt, "2026-11-12T06:30:00.000Z");
    assert.equal(post.updatedAt, "2026-12-23T10:00:00.000Z");
  });

  test("a post with no publishedAt gets '' (no date shown), never updatedAt", () => {
    const post = mapDbBlogPost({ ...base, publishedAt: null, updatedAt: new Date("2026-12-23T10:00:00.000Z") });

    assert.equal(post.publishedAt, "");
    assert.equal(formatBlogDate(post.publishedAt), "");
  });
});

describe("formatBlogDate does not depend on the machine's time zone", () => {
  test("same text under UTC, IST and US Pacific time zones", () => {
    const script = `import("./src/lib/blog-date.ts").then((m) => { const f = m.formatBlogDate ?? m.default.formatBlogDate; process.stdout.write(f("2026-12-15T19:00:00.000Z") + "|" + f("2026-12-15T18:29:00.000Z")); });`;

    for (const TZ of ["UTC", "Asia/Kolkata", "America/Los_Angeles"]) {
      const out = execFileSync(process.execPath, ["--import", "tsx", "-e", script], { encoding: "utf8", env: { ...process.env, TZ } });

      assert.equal(out, "16 December 2026|15 December 2026", TZ);
    }
  });
});
