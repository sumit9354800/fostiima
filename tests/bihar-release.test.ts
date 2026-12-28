// Published state landing pages: Bihar and (since 28 Dec 2026) Madhya
// Pradesh. Haryana and Uttar Pradesh stay local-only. Run: npm test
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

describe("Bihar and Madhya Pradesh are the published state landing pages", () => {
  const BIHAR = "/pgdm-colleges-in-delhi-ncr-for-bihar-students";
  const MP = "/pgdm-colleges-in-delhi-ncr-for-madhya-pradesh-students";
  const PUBLIC = [BIHAR, MP];
  const HIDDEN = [
    "/pgdm-colleges-in-delhi-ncr-for-haryana-students",
    "/pgdm-colleges-in-delhi-ncr-for-uttar-pradesh-students",
  ];
  const original = process.env.NODE_ENV;
  afterEach(() => Object.assign(process.env, { NODE_ENV: original }));

  test("production: Bihar and MP public; Haryana and UP local-only", () => {
    Object.assign(process.env, { NODE_ENV: "production" });
    for (const route of PUBLIC) assert.equal(isRoutePublic(route), true, route);
    for (const route of HIDDEN) assert.equal(isRoutePublic(route), false, route);
  });

  test("Bihar and MP pages have no notFound() guard; the other two still do", () => {
    for (const route of PUBLIC) {
      assert.doesNotMatch(read(`src/app/(site)${route}/page.tsx`), /notFound|areLocalOnlyRoutesEnabled/, route);
    }
    for (const route of HIDDEN) {
      assert.match(read(`src/app/(site)${route}/page.tsx`), /if \(!areLocalOnlyRoutesEnabled\(\)\) notFound\(\);/, route);
    }
  });

  test("production sitemap.xml lists Bihar and MP, and neither of the other two", async () => {
    Object.assign(process.env, { NODE_ENV: "production" });
    mock.module("next/cache", { namedExports: { unstable_cache: (fn: unknown) => fn, revalidateTag: () => {} } });
    const sitemap = (await import("../src/app/sitemap")).default as () => Promise<{ url: string }[]>;
    const urls = (await sitemap()).map((entry) => entry.url);
    for (const route of PUBLIC) assert.ok(urls.includes(`https://www.fostiima.org${route}`), route);
    for (const route of HIDDEN) assert.ok(!urls.includes(`https://www.fostiima.org${route}`), route);
  });
});
