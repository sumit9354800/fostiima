// Published state landing pages: Bihar, Madhya Pradesh (since 28 Dec 2026),
// Uttar Pradesh (since 29 Dec 2026), Haryana and West Bengal (since 31 Dec
// 2026). No state landing page is local-only. Run: npm test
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

describe("All five state landing pages are published", () => {
  const BIHAR = "/pgdm-colleges-in-delhi-ncr-for-bihar-students";
  const MP = "/pgdm-colleges-in-delhi-ncr-for-madhya-pradesh-students";
  const UP = "/pgdm-colleges-in-delhi-ncr-for-uttar-pradesh-students";
  const HARYANA = "/pgdm-colleges-in-delhi-ncr-for-haryana-students";
  const WEST_BENGAL = "/pgdm-colleges-in-delhi-ncr-for-west-bengal-students";
  const PUBLIC = [BIHAR, MP, UP, HARYANA, WEST_BENGAL];
  const original = process.env.NODE_ENV;
  afterEach(() => Object.assign(process.env, { NODE_ENV: original }));

  test("production: all five are public", () => {
    Object.assign(process.env, { NODE_ENV: "production" });
    for (const route of PUBLIC) assert.equal(isRoutePublic(route), true, route);
  });

  test("no state page has a notFound() guard", () => {
    for (const route of PUBLIC) {
      assert.doesNotMatch(read(`src/app/(site)${route}/page.tsx`), /notFound|areLocalOnlyRoutesEnabled/, route);
    }
  });

  test("production sitemap.xml lists all five", async () => {
    Object.assign(process.env, { NODE_ENV: "production" });
    mock.module("next/cache", { namedExports: { unstable_cache: (fn: unknown) => fn, revalidateTag: () => {} } });
    const sitemap = (await import("../src/app/sitemap")).default as () => Promise<{ url: string }[]>;
    const urls = (await sitemap()).map((entry) => entry.url);
    for (const route of PUBLIC) assert.ok(urls.includes(`https://www.fostiima.org${route}`), route);
  });
});
