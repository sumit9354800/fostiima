// SEO regression tests (checklist A-1 to A-5, A-8). Run: npm test
//
// No database and no network: next.config.ts redirects() is evaluated with
// Next.js's own path matcher, blog metadata comes from the real
// generateMetadata() with an in-memory post lookup, and the published-post
// queries run against an in-memory Prisma stand-in. What these tests cannot
// prove (the real CMS content, real HTTP responses on a deployment) is listed
// in the remediation report as Preview checks.

import { before, describe, mock, test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import path from "node:path";
import { pathToFileURL } from "node:url";

delete process.env.DATABASE_URL;

const SITE = "https://www.fostiima.org";
const TRACKING_PARAMS = [
  "gad_source", "gclid", "gbraid", "wbraid", "gad_campaignid", "utm_source",
  "utm_medium", "utm_campaign", "utm_term", "utm_content", "fbclid", "msclkid",
];

const CONSOLIDATED: Record<string, string> = {
  "/blog/best-pgdm-colleges-in-delhi-ncr": "/blog/top-pgdm-colleges-in-delhi",
  "/blog/top-mba-colleges-through-cmat-delhi":
    "/blog/best-mba-colleges-accepting-cmat-score-in-delhi",
  "/blog/fostiima-business-school-organises-a-2-day-mdp-on-collaborative-mastery-unleashing-the-potential-of-interpersonal-skills-for-high-team-performance-from-19th-20th-march-2024":
    "/blog/collaborative-mastery-interpersonal-skills-team-performance",
  "/blog/what-is-the-full-form-of-mba-and-benefits-of-mba-":
    "/blog/full-form-of-mba-and-benefits-of-mba",
};
// Older redirects that pointed at a consolidated source; each must now reach
// the final article in one hop.
const REPOINTED: Record<string, string> = {
  "/blog/what-is-the-full-form-of-mba-and-benefits-of-mba":
    "/blog/full-form-of-mba-and-benefits-of-mba",
  "/blog/best-pgdm-colleges-in-delhi-ncr-2": "/blog/top-pgdm-colleges-in-delhi",
  "/blog/tag/best-pgdm-college-in-delhi-ncr": "/blog/top-pgdm-colleges-in-delhi",
};
const NOT_REDIRECTED = [
  "/blog/management-development-program-at-fostiima-business-school",
  "/blog/top-pgdm-institutes-in-delhi-ncr-courses-fees-admissions-career-opportunities",
  "/blog/best-mba-colleges-in-delhi-ncr-comparing-roi-placement-packages-and-fees",
  "/pgdm-admission",
];

// ---------------------------------------------------------------------------
// In-memory CMS: every post the tests need, including the redirected sources
// (they stay published in the real CMS too).
type Post = { slug: string; status: string; updatedAt: Date };
const slugs = [
  ...Object.keys(CONSOLIDATED).map((p) => p.slice(6)),
  ...Object.values(CONSOLIDATED).map((p) => p.slice(6)),
  "management-development-program-at-fostiima-business-school",
  "top-pgdm-institutes-in-delhi-ncr-courses-fees-admissions-career-opportunities",
  "best-mba-colleges-in-delhi-ncr-comparing-roi-placement-packages-and-fees",
];
const posts: Post[] = slugs.map((slug) => ({ slug, status: "published", updatedAt: new Date("2026-11-01T00:00:00Z") }));
posts.push({ slug: "a-draft-post", status: "draft", updatedAt: new Date() });

function matchesWhere(post: Post, where: Record<string, unknown> = {}): boolean {
  if (where.status !== undefined && post.status !== where.status) return false;
  const slug = where.slug as { notIn?: string[] } | undefined;
  if (slug?.notIn && slug.notIn.includes(post.slug)) return false;
  return true;
}

(globalThis as unknown as { prisma: unknown }).prisma = {
  blogPost: {
    async findMany(args: { where?: Record<string, unknown>; select?: Record<string, boolean> }) {
      return posts.filter((p) => matchesWhere(p, args.where)).map((p) => ({
        id: p.slug, slug: p.slug, title: `Title ${p.slug}`, excerpt: "", category: "",
        coverImage: "", coverImageAlt: "", author: "", publishedAt: p.updatedAt,
        status: p.status, metaTitle: "", metaDescription: "", updatedAt: p.updatedAt,
        blocks: [], blogKeywords: [],
      }));
    },
  },
};

// unstable_cache needs a Next.js server; outside one it is the plain function.
mock.module("next/cache", {
  namedExports: { unstable_cache: (fn: unknown) => fn, revalidateTag: () => {} },
});
// The article page's post lookup, resolved from the in-memory CMS.
const queriesUrl = pathToFileURL(path.resolve("src/lib/queries.ts")).href;

const require = createRequire(path.resolve("package.json"));
const { getPathMatch } = require("next/dist/shared/lib/router/utils/path-match.js");

type Rule = { source: string; destination: string; statusCode?: number; permanent?: boolean; has?: unknown; missing?: unknown };
let rules: { rule: Rule; match: (p: string) => unknown }[] = [];

// First rule that matches, as Next.js applies redirects (in order).
function firstRedirect(p: string): Rule | null {
  for (const r of rules) if (r.match(p) !== false) return r.rule;
  return null;
}

before(async () => {
  const cfgModule = await import(pathToFileURL(path.resolve("next.config.ts")).href);
  const cfg = cfgModule.default.default ?? cfgModule.default;
  const all: Rule[] = await cfg.redirects();
  rules = all
    .filter((r) => !r.has && !r.missing)
    .map((rule) => ({ rule, match: getPathMatch(rule.source, { strict: true, sensitive: false, delimiter: "/" }) }));
});

// ---------------------------------------------------------------------------
describe("A-2 to A-5: consolidated blog redirects", () => {
  for (const [source, destination] of Object.entries(CONSOLIDATED)) {
    for (const form of [source, `${source}/`]) {
      test(`${form} -> 301 ${destination}`, () => {
        const rule = firstRedirect(form);
        assert.ok(rule, "no redirect rule matched");
        assert.equal(rule.destination, destination);
        assert.equal(rule.statusCode, 301);
      });
    }
    test(`${destination} is final (no chain, no loop)`, () => {
      assert.equal(firstRedirect(destination), null);
      assert.notEqual(destination, source);
    });
  }

  for (const [source, destination] of Object.entries(REPOINTED)) {
    test(`older redirect ${source} reaches ${destination} in one hop`, () => {
      const rule = firstRedirect(source);
      assert.ok(rule);
      assert.equal(rule.destination, destination);
      assert.equal(rule.statusCode, 301);
      assert.equal(firstRedirect(rule.destination), null);
    });
  }

  test("no redirect rule points at a consolidated source", () => {
    const sources = new Set(Object.keys(CONSOLIDATED));
    const offenders = rules.map((r) => r.rule).filter((r) => sources.has(r.destination));
    assert.deepEqual(offenders.map((r) => r.source), []);
  });

  test("only the exact malformed slug redirects (A-5)", () => {
    assert.equal(firstRedirect("/blog/what-is-the-full-form-of-mba-and-benefits-of-mba--"), null);
    assert.equal(firstRedirect("/blog/what-is-the-full-form-of-mba-and-benefits-of-mba-x"), null);
  });

  for (const p of NOT_REDIRECTED) {
    test(`${p} is not redirected`, () => assert.equal(firstRedirect(p), null));
  }
});

// ---------------------------------------------------------------------------
describe("A-2 to A-5: redirected posts are not listed", () => {
  test("sitemap entries exclude the 4 sources and keep the 4 destinations", async () => {
    const { getPublishedBlogSitemapEntries } = await import(queriesUrl);
    const listed = (await getPublishedBlogSitemapEntries()).map((e: { slug: string }) => `/blog/${e.slug}`);
    for (const s of Object.keys(CONSOLIDATED)) assert.ok(!listed.includes(s), `${s} listed`);
    for (const d of Object.values(CONSOLIDATED)) assert.ok(listed.includes(d), `${d} missing`);
    assert.ok(listed.includes("/blog/management-development-program-at-fostiima-business-school"));
    assert.ok(!listed.includes("/blog/a-draft-post"));
  });

  test("blog listing excludes the 4 sources and keeps the 4 destinations", async () => {
    const { getPublishedBlogs } = await import(queriesUrl);
    const listed = (await getPublishedBlogs()).map((b: { slug: string }) => `/blog/${b.slug}`);
    for (const s of Object.keys(CONSOLIDATED)) assert.ok(!listed.includes(s), `${s} listed`);
    for (const d of Object.values(CONSOLIDATED)) assert.ok(listed.includes(d), `${d} missing`);
  });
});

// ---------------------------------------------------------------------------
function assertCleanCanonical(canonical: unknown, expected: string) {
  assert.equal(typeof canonical, "string", "exactly one canonical (a single string)");
  const value = canonical as string;
  assert.equal(value, expected);
  const url = new URL(value);
  assert.equal(url.protocol, "https:");
  assert.equal(url.hostname, "www.fostiima.org");
  assert.equal(url.search, "");
  assert.equal(url.hash, "");
  for (const p of TRACKING_PARAMS) assert.ok(!value.includes(p), `contains ${p}`);
  assert.ok(!/utm_/i.test(value));
}

describe("A-1: /pgdm-admission canonical", () => {
  test("layout sets one clean, query-free canonical", async () => {
    const layout = await import(pathToFileURL(path.resolve("src/app/pgdm-admission/layout.tsx")).href);
    assertCleanCanonical(layout.metadata?.alternates?.canonical, `${SITE}/pgdm-admission`);
    // Only the canonical is set here; title/description stay inherited.
    assert.deepEqual(Object.keys(layout.metadata), ["alternates"]);
  });
});

describe("A-8: blog pages are self-canonical", () => {
  // Article lookup for generateMetadata(): every in-memory post, full shape.
  const article = (slug: string) => ({
    id: slug, slug, title: `Title ${slug}`, excerpt: "Excerpt", category: "", content: "",
    coverImage: "", coverImageAlt: "", author: "", publishedAt: "2026-11-01", status: "published",
    seo: { metaTitle: `Meta ${slug}`, metaDescription: "Description", keywords: [] },
  });

  type PageMetadata = { alternates?: { canonical?: unknown }; openGraph?: { url?: unknown } };
  let generateMetadata: (a: { params: Promise<{ slug: string }> }) => Promise<PageMetadata>;
  before(async () => {
    mock.module(queriesUrl, { namedExports: { getBlogBySlug: async (s: string) => (slugs.includes(s) ? article(s) : null), getPublishedBlogs: async () => [], getPublishedBlogSitemapEntries: async () => [] } });
    ({ generateMetadata } = await import(pathToFileURL(path.resolve("src/app/(site)/blog/[slug]/page.tsx")).href + "?canonical"));
  });

  const selfCanonicalSlugs = [
    "top-pgdm-institutes-in-delhi-ncr-courses-fees-admissions-career-opportunities",
    "best-mba-colleges-in-delhi-ncr-comparing-roi-placement-packages-and-fees",
    "management-development-program-at-fostiima-business-school",
    ...Object.values(CONSOLIDATED).map((p) => p.slice(6)),
  ];
  for (const slug of selfCanonicalSlugs) {
    test(`/blog/${slug} canonical is itself`, async () => {
      const m = await generateMetadata({ params: Promise.resolve({ slug }) });
      assertCleanCanonical(m.alternates?.canonical, `${SITE}/blog/${slug}`);
      assert.equal(m.openGraph?.url, `${SITE}/blog/${slug}`);
    });
  }

  test("no destination's canonical is a redirected source", async () => {
    for (const [source, destination] of Object.entries(CONSOLIDATED)) {
      const m = await generateMetadata({ params: Promise.resolve({ slug: destination.slice(6) }) });
      assert.notEqual(m.alternates?.canonical, `${SITE}${source}`);
    }
  });
});
