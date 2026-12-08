// SEO checklist items A-2 to A-5 (December 2026): duplicate or malformed blog
// posts consolidated into one article each with a 301. Exact paths, no
// trailing slash; next.config.ts redirects each with and without the slash,
// in one hop. The source posts stay in the CMS (not deleted or unpublished),
// so they are filtered out of the blog listing and both sitemaps by slug
// (src/lib/queries.ts).
//
// Pure data, imported by next.config.ts and src/lib/queries.ts.

export const BLOG_CONSOLIDATION_REDIRECTS: Readonly<Record<string, string>> = {
  // A-2: duplicate PGDM article.
  "/blog/best-pgdm-colleges-in-delhi-ncr": "/blog/top-pgdm-colleges-in-delhi",
  // A-3: duplicate CMAT article.
  "/blog/top-mba-colleges-through-cmat-delhi":
    "/blog/best-mba-colleges-accepting-cmat-score-in-delhi",
  // A-4: duplicate Collaborative Mastery MDP article. The separate
  // "/blog/management-development-program-at-fostiima-business-school"
  // article is unrelated and is not redirected.
  "/blog/fostiima-business-school-organises-a-2-day-mdp-on-collaborative-mastery-unleashing-the-potential-of-interpersonal-skills-for-high-team-performance-from-19th-20th-march-2024":
    "/blog/collaborative-mastery-interpersonal-skills-team-performance",
  // A-5: malformed slug (trailing hyphen), matched exactly.
  "/blog/what-is-the-full-form-of-mba-and-benefits-of-mba-":
    "/blog/full-form-of-mba-and-benefits-of-mba",
};

// Slugs of the redirected source posts, kept out of every published-post list.
export const REDIRECTED_BLOG_SLUGS: readonly string[] = Object.keys(
  BLOG_CONSOLIDATION_REDIRECTS,
).map((path) => path.slice("/blog/".length));
