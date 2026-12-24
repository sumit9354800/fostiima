// Blog date display (2026-12-24): every visible blog date is a date only, in
// IST ("24 December 2026"), never a time or time zone. The Admin list and the
// Admin edit screen show both Published On (publishedAt) and Last Updated On
// (updatedAt). Run: npm test.
//
// Isolated: the real Admin list page and the real BlogEditor are rendered to
// HTML; the admin check, the blog query and next/navigation are module mocks.
// No database, session or network is touched.

import { describe, mock, test } from "node:test";
import assert from "node:assert/strict";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

delete process.env.DATABASE_URL;

const moduleUrl = (file: string) => pathToFileURL(path.resolve(file)).href;

// One published post edited later, one published post whose time crosses
// midnight IST, one draft that was never published.
const PUBLISHED = {
  id: "p1",
  title: "Published post",
  slug: "published-post",
  category: "MBA",
  status: "published",
  publishedAt: new Date("2026-12-24T05:33:21.886Z"), // 11:03:21 IST
  updatedAt: new Date("2026-12-26T12:40:05.123Z"), // 18:10:05 IST
};
const LATE_NIGHT = {
  id: "p2",
  title: "Late-night post",
  slug: "late-night-post",
  category: "PGDM",
  status: "published",
  publishedAt: new Date("2026-12-09T18:45:00.000Z"), // 10 Dec 00:15 IST
  updatedAt: new Date("2026-12-09T18:45:01.000Z"),
};
const DRAFT = {
  id: "d1",
  title: "Draft post",
  slug: "draft-post",
  category: "MBA",
  status: "draft",
  publishedAt: null,
  updatedAt: new Date("2026-12-23T12:49:55.000Z"),
};

mock.module(moduleUrl("src/lib/admin/require-admin.ts"), {
  namedExports: { requireAdmin: async () => ({ user: { role: "admin" } }) },
});
mock.module(moduleUrl("src/lib/queries.ts"), {
  namedExports: { getAllAdminBlogs: async () => [PUBLISHED, LATE_NIGHT, DRAFT] },
});
mock.module("next/navigation", {
  namedExports: {
    useRouter: () => ({ push() {}, replace() {}, refresh() {}, back() {}, prefetch() {} }),
    usePathname: () => "/admin/blog/p1/edit",
    useSearchParams: () => new URLSearchParams(),
    redirect: (to: string) => {
      throw new Error(`redirect ${to}`);
    },
  },
});


// Anything that looks like a time of day or a time zone.
const TIME_PATTERN =
  /\b\d{1,2}:\d{2}(:\d{2})?\b|\b(a\.?m\.?|p\.?m\.?)\b|\b(IST|UTC|GMT)\b|\+05:?30|T\d{2}:\d{2}|Z\b/i;

const visibleText = (html: string) =>
  html
    .replace(/<script[\s\S]*?<\/script>/g, " ")
    .replace(/<style[\s\S]*?<\/style>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ");

// Loaded after the mocks above are registered.
describe("blog date display", async () => {
const blogDate = await import("../src/lib/blog-date");
const formatBlogDate = blogDate.formatBlogDate ?? (blogDate as unknown as { default: typeof blogDate }).default.formatBlogDate;
const listModule = await import("../src/app/admin/(protected)/blog/page");
const AdminBlogPage = (listModule.default as unknown as { default?: typeof listModule.default }).default ?? listModule.default;
const editorModule = await import("../src/components/admin/blog/BlogEditor");
const BlogEditor = (editorModule.default as unknown as { default?: typeof editorModule.default }).default ?? editorModule.default;

describe("formatBlogDate: date only", () => {
  test("formats as '24 December 2026' with no time or zone, for any time of day", () => {
    for (let hour = 0; hour < 24; hour++) {
      for (const minute of [0, 29, 30, 59]) {
        const value = new Date(Date.UTC(2026, 11, 24, hour, minute, 7, 123));
        const out = formatBlogDate(value);

        assert.match(out, /^\d{1,2} [A-Z][a-z]+ \d{4}$/, `${value.toISOString()} -> ${out}`);
        assert.doesNotMatch(out, TIME_PATTERN, out);
      }
    }
    assert.equal(formatBlogDate("2026-12-24T05:33:21.886Z"), "24 December 2026");
  });

  test("uses the IST calendar date", () => {
    assert.equal(formatBlogDate("2026-12-24T18:29:59.999Z"), "24 December 2026");
    assert.equal(formatBlogDate("2026-12-24T18:30:00.000Z"), "25 December 2026");
  });

  test("missing or invalid dates give an empty string, never 'Invalid Date'", () => {
    for (const bad of [null, undefined, "", "not a date", new Date("x")]) {
      assert.equal(formatBlogDate(bad as never), "");
    }
  });
});

describe("Admin blog list (rendered)", async () => {
  const html = renderToStaticMarkup(await AdminBlogPage());
  const text = visibleText(html);

  test("has Published On and Last Updated On columns, no bare 'Updated' column", () => {
    const headers = [...html.matchAll(/<th[^>]*>([^<]*)<\/th>/g)].map((m) => m[1]);

    assert.deepEqual(headers, ["Title", "Category", "Status", "Published On", "Last Updated On", "Action"]);
  });

  test("Published On is publishedAt and Last Updated On is updatedAt, as dates only", () => {
    const rows = [...html.matchAll(/<tr class="border-t[^>]*>([\s\S]*?)<\/tr>/g)].map((m) =>
      [...m[1].matchAll(/<td[^>]*>([\s\S]*?)<\/td>/g)].map((c) => visibleText(c[1]).trim()),
    );

    assert.deepEqual(rows.map((cells) => [cells[3], cells[4]]), [
      ["24 December 2026", "26 December 2026"],
      ["10 December 2026", "10 December 2026"],
      ["Not published", "23 December 2026"],
    ]);
  });

  test("no time or time zone anywhere in the rendered list", () => {
    assert.doesNotMatch(text, TIME_PATTERN);
  });
});

describe("Admin edit screen (rendered BlogEditor)", () => {
  const render = (publishedAt: string | null, updatedAt?: string) =>
    visibleText(
      renderToStaticMarkup(
        createElement(BlogEditor, {
          mode: "edit",
          blogId: "p1",
          initialData: {
            title: "Published post",
            slug: "published-post",
            excerpt: "",
            category: "MBA",
            coverImage: "",
            coverImageAlt: "",
            author: "FOSTIIMA",
            status: publishedAt ? "published" : "draft",
            publishedAt,
            updatedAt,
            metaTitle: "",
            metaDescription: "",
            keywords: [],
            blocks: [],
          },
        }),
      ),
    );

  test("shows Published On from publishedAt and Last Updated On from updatedAt, dates only", () => {
    const text = render(PUBLISHED.publishedAt.toISOString(), PUBLISHED.updatedAt.toISOString());

    assert.match(text, /Published On: 24 December 2026/);
    assert.match(text, /Last Updated On: 26 December 2026/);
    assert.doesNotMatch(text, /Published On: 26 December 2026/);
  });

  test("a later edit moves Last Updated On only; Published On stays", () => {
    const before = render(PUBLISHED.publishedAt.toISOString(), "2026-12-24T05:38:29.686Z");
    const after = render(PUBLISHED.publishedAt.toISOString(), "2027-01-15T09:00:00.000Z");

    assert.match(before, /Published On: 24 December 2026 Last Updated On: 24 December 2026/);
    assert.match(after, /Published On: 24 December 2026 Last Updated On: 15 January 2027/);
  });

  test("a never-published draft says so instead of showing a date", () => {
    const text = render(null, DRAFT.updatedAt.toISOString());

    assert.match(text, /Published On: Not published yet/);
    assert.match(text, /Last Updated On: 23 December 2026/);
  });

  test("no time or time zone in the date lines", () => {
    const text = render(PUBLISHED.publishedAt.toISOString(), PUBLISHED.updatedAt.toISOString());
    const dateLines = text.match(/Published On:[^]*?Last Updated On: [^ ]+ [^ ]+ \d{4}/)?.[0] ?? "";

    assert.ok(dateLines, "date lines rendered");
    assert.doesNotMatch(dateLines, TIME_PATTERN);
  });

  test("the create screen shows no dates", () => {
    const text = visibleText(renderToStaticMarkup(createElement(BlogEditor, { mode: "create" })));

    assert.doesNotMatch(text, /Published On|Last Updated On/);
  });
});
});
