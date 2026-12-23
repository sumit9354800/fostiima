import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

import { formatBlogDate, resolvePublishedAt } from "@/lib/blog-date";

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

  test("Admin blog list: 'Updated' column with updatedAt", () => {
    const source = read("src/app/admin/(protected)/blog/page.tsx");

    assert.match(source, /<th[^>]*>Updated<\/th>/);
    assert.match(source, /formatBlogDate\(blog\.updatedAt\)/);
    assert.doesNotMatch(source, /blog\.publishedAt/);
  });

  test("public blog card and detail page: publishedAt only", () => {
    for (const path of [
      "src/components/blog/BlogCard.tsx",
      "src/app/(site)/blog/[slug]/page.tsx",
    ]) {
      const source = read(path);

      assert.match(source, /formatBlogDate\(blog\.publishedAt\)/, path);
      assert.doesNotMatch(source, /updatedAt/, path);
    }
  });
});
