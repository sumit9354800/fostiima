// Published state landing pages: Bihar, Madhya Pradesh (since 28 Dec 2026)
// and Uttar Pradesh (since 29 Dec 2026). Haryana and West Bengal stay
// local-only. Run: npm test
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

describe("Bihar, Madhya Pradesh and Uttar Pradesh are the published state landing pages", () => {
  const BIHAR = "/pgdm-colleges-in-delhi-ncr-for-bihar-students";
  const MP = "/pgdm-colleges-in-delhi-ncr-for-madhya-pradesh-students";
  const UP = "/pgdm-colleges-in-delhi-ncr-for-uttar-pradesh-students";
  const PUBLIC = [BIHAR, MP, UP];
  const HIDDEN = [
    "/pgdm-colleges-in-delhi-ncr-for-haryana-students",
    "/pgdm-colleges-in-delhi-ncr-for-west-bengal-students",
  ];
  const original = process.env.NODE_ENV;
  afterEach(() => Object.assign(process.env, { NODE_ENV: original }));

  test("production: Bihar, MP and UP public; Haryana and West Bengal local-only", () => {
    Object.assign(process.env, { NODE_ENV: "production" });
    for (const route of PUBLIC) assert.equal(isRoutePublic(route), true, route);
    for (const route of HIDDEN) assert.equal(isRoutePublic(route), false, route);
  });

  test("Bihar, MP and UP pages have no notFound() guard; Haryana and West Bengal do", () => {
    for (const route of PUBLIC) {
      assert.doesNotMatch(read(`src/app/(site)${route}/page.tsx`), /notFound|areLocalOnlyRoutesEnabled/, route);
    }
    for (const route of HIDDEN) {
      assert.match(read(`src/app/(site)${route}/page.tsx`), /if \(!areLocalOnlyRoutesEnabled\(\)\) notFound\(\);/, route);
    }
  });

  test("production sitemap.xml lists Bihar, MP and UP, and not Haryana or West Bengal", async () => {
    Object.assign(process.env, { NODE_ENV: "production" });
    mock.module("next/cache", { namedExports: { unstable_cache: (fn: unknown) => fn, revalidateTag: () => {} } });
    const sitemap = (await import("../src/app/sitemap")).default as () => Promise<{ url: string }[]>;
    const urls = (await sitemap()).map((entry) => entry.url);
    for (const route of PUBLIC) assert.ok(urls.includes(`https://www.fostiima.org${route}`), route);
    for (const route of HIDDEN) assert.ok(!urls.includes(`https://www.fostiima.org${route}`), route);
  });
});
