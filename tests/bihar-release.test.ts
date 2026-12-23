// The Bihar landing page is the only published state landing page; Haryana,
// Uttar Pradesh and Madhya Pradesh stay local-only. Run: npm test
//
// No network or database: sitemap.ts's blog lookup has no Prisma client here
// and is skipped (it logs "Sitemap blog posts unavailable").

import { afterEach, describe, mock, test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";

import { isRoutePublic } from "@/config/local-only-routes";

delete process.env.DATABASE_URL;

const read = (file: string) => readFileSync(path.resolve(file), "utf8");

describe("Bihar is the only published state landing page", () => {
  const BIHAR = "/pgdm-colleges-in-delhi-ncr-for-bihar-students";
  const HIDDEN = [
    "/pgdm-colleges-in-delhi-ncr-for-haryana-students",
    "/pgdm-colleges-in-delhi-ncr-for-uttar-pradesh-students",
    "/pgdm-colleges-in-delhi-ncr-for-madhya-pradesh-students",
  ];
  const original = process.env.NODE_ENV;
  afterEach(() => Object.assign(process.env, { NODE_ENV: original }));

  test("production: Bihar public; Haryana, UP and MP local-only", () => {
    Object.assign(process.env, { NODE_ENV: "production" });
    assert.equal(isRoutePublic(BIHAR), true);
    for (const route of HIDDEN) assert.equal(isRoutePublic(route), false, route);
  });

  test("Bihar page has no notFound() guard; the other three still do", () => {
    const bihar = read(`src/app/(site)${BIHAR}/page.tsx`);
    assert.doesNotMatch(bihar, /notFound|areLocalOnlyRoutesEnabled/);
    for (const route of HIDDEN) {
      assert.match(read(`src/app/(site)${route}/page.tsx`), /if \(!areLocalOnlyRoutesEnabled\(\)\) notFound\(\);/, route);
    }
  });

  test("production sitemap.xml lists Bihar and none of the other three", async () => {
    Object.assign(process.env, { NODE_ENV: "production" });
    mock.module("next/cache", { namedExports: { unstable_cache: (fn: unknown) => fn, revalidateTag: () => {} } });
    const sitemap = (await import("../src/app/sitemap")).default as () => Promise<{ url: string }[]>;
    const urls = (await sitemap()).map((entry) => entry.url);
    assert.ok(urls.includes(`https://www.fostiima.org${BIHAR}`));
    for (const route of HIDDEN) assert.ok(!urls.includes(`https://www.fostiima.org${route}`), route);
  });
});
