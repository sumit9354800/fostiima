// Navbar and footer links to the state landing pages. All five state pages
// are listed, in this order, in STATE_PAGE_LINKS (src/config/navigation.ts),
// which feeds Admissions Process > Students from Other States and the
// footer's "PGDM Admissions by State". Local-only pages (Haryana and West
// Bengal, src/config/local-only-routes.ts) are shown only under `next dev`;
// production builds leave them out, so no link points to a 404. Bihar,
// Madhya Pradesh and Uttar Pradesh are public.

import { afterEach, describe, test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

import {
  STATE_PAGE_LINKS,
  navigationItems,
  visibleStatePageLinks,
  type NavigationItem,
} from "@/config/navigation";
import { importantLinks, otherLinks, quickLinks, stateAdmissionLinks } from "@/config/footer";
import { LOCAL_ONLY_ROUTES, isRoutePublic } from "@/config/local-only-routes";
import { SITE_ROUTES } from "@/config/site-routes";

const BIHAR = "/pgdm-colleges-in-delhi-ncr-for-bihar-students";
const MP = "/pgdm-colleges-in-delhi-ncr-for-madhya-pradesh-students";
const UP = "/pgdm-colleges-in-delhi-ncr-for-uttar-pradesh-students";
const HARYANA = "/pgdm-colleges-in-delhi-ncr-for-haryana-students";
const WEST_BENGAL = "/pgdm-colleges-in-delhi-ncr-for-west-bengal-students";
const ALL_STATES = [
  { label: "Bihar", href: BIHAR },
  { label: "Madhya Pradesh", href: MP },
  { label: "Uttar Pradesh", href: UP },
  { label: "Haryana", href: HARYANA },
  { label: "West Bengal", href: WEST_BENGAL },
];
const PUBLIC_STATES = ALL_STATES.slice(0, 3);
const STATE_PAGE = /^\/pgdm-colleges-in-delhi-ncr-for-[a-z-]+-students$/;

const flatten = (items: NavigationItem[]): NavigationItem[] =>
  items.flatMap((item) => [item, ...flatten(item.children ?? [])]);

const original = process.env.NODE_ENV;
const setEnv = (value: string | undefined) => {
  Object.assign(process.env, { NODE_ENV: value });
  if (value === undefined) delete (process.env as Record<string, string | undefined>).NODE_ENV;
};

describe("state page links: one list for navbar and footer", () => {
  afterEach(() => setEnv(original));

  test("all five state pages, in order, each once, each an existing page route", () => {
    assert.deepEqual(
      STATE_PAGE_LINKS.map((link) => ({ ...link })),
      ALL_STATES,
    );
    assert.equal(new Set(STATE_PAGE_LINKS.map((link) => link.href)).size, 5);
    assert.equal(new Set(STATE_PAGE_LINKS.map((link) => link.label)).size, 5);
    for (const { href } of STATE_PAGE_LINKS) {
      assert.match(href, STATE_PAGE);
      readFileSync(`src/app/(site)${href}/page.tsx`, "utf8");
    }
  });

  test("every state page is in the HTML sitemap routes and the sitemap.xml route list", () => {
    const sitemapSource = readFileSync("src/app/sitemap.ts", "utf8");
    for (const { href } of STATE_PAGE_LINKS) {
      assert.ok((SITE_ROUTES as readonly string[]).includes(href), href);
      assert.ok(sitemapSource.includes(`"${href}",`), href);
    }
  });

  test("Haryana and West Bengal are the local-only ones", () => {
    assert.deepEqual(
      STATE_PAGE_LINKS.filter((link) => (LOCAL_ONLY_ROUTES as readonly string[]).includes(link.href)).map(
        (link) => link.href,
      ),
      [HARYANA, WEST_BENGAL],
    );
  });

  test("production (and test) builds show only the public pages", () => {
    for (const env of ["production", "test", undefined]) {
      setEnv(env);
      assert.deepEqual(visibleStatePageLinks(), PUBLIC_STATES, String(env));
    }
  });

  test("local development shows all five, in order", () => {
    setEnv("development");
    assert.deepEqual(visibleStatePageLinks(), ALL_STATES);
  });
});

describe("navbar: state pages", () => {
  const all = flatten(navigationItems);

  test("Admissions Process keeps its items; Students from Other States lists the visible state pages", () => {
    const admissions = navigationItems.find((item) => item.label === "Admissions Process");

    assert.deepEqual(
      admissions?.children?.map((child) => child.label),
      ["How to Apply", "Fee Structure", "Students from Other States"],
    );
    assert.deepEqual(admissions?.children?.[0], { label: "How to Apply", href: "/how-to-apply" });
    assert.deepEqual(admissions?.children?.[1], { label: "Fee Structure", href: "/fee-structure" });

    const states = admissions?.children?.[2];

    assert.equal(states?.href, undefined, "no hub page");
    // This test process is not `next dev`, so the local-only pages are left out.
    assert.deepEqual(states?.children, PUBLIC_STATES);
  });

  test("state pages are linked only there, each once", () => {
    const stateLinks = all.filter((item) => item.href && STATE_PAGE.test(item.href));

    assert.deepEqual(stateLinks.map((item) => item.href), [BIHAR, MP, UP]);
  });

  test("outside `next dev`, no local-only page is linked", () => {
    for (const item of all) {
      if (!item.href) continue;
      assert.ok(!(LOCAL_ONLY_ROUTES as readonly string[]).includes(item.href), item.href);
    }
    assert.equal(isRoutePublic(BIHAR), true);
    assert.equal(isRoutePublic(MP), true);
    assert.equal(isRoutePublic(UP), true);
  });
});

describe("footer: PGDM Admissions by State", () => {
  test("the same visible state pages as the navbar, in the same order", () => {
    assert.deepEqual(stateAdmissionLinks, PUBLIC_STATES);
  });

  test("no other footer list links a state page; no local-only page is linked outside `next dev`", () => {
    for (const link of [...quickLinks, ...importantLinks, ...otherLinks]) {
      assert.ok(!STATE_PAGE.test(link.href), link.href);
    }
    for (const link of [...quickLinks, ...importantLinks, ...otherLinks, ...stateAdmissionLinks]) {
      assert.ok(!(LOCAL_ONLY_ROUTES as readonly string[]).includes(link.href), link.href);
    }
  });

  test("the section is rendered under its heading, in the fourth column", () => {
    const footer = readFileSync("src/components/layout/Footer.tsx", "utf8");

    assert.match(footer, /title="PGDM Admissions by State"\s+links=\{stateAdmissionLinks\}/);
    assert.match(footer, /lg:grid-cols-\[1\.25fr_1fr_1fr_1fr\]/, "four-column grid unchanged");
  });
});

describe("desktop navbar: nested menu is keyboard reachable", () => {
  test("the second-level flyout opens on focus as well as hover", () => {
    const navbar = readFileSync("src/components/layout/Navbar.tsx", "utf8");

    assert.match(navbar, /group-focus-within\/sub:visible/);
    assert.match(navbar, /group-hover\/sub:visible/);
    // Hidden flyouts are invisible, so their links cannot be tabbed to.
    assert.match(navbar, /"invisible pointer-events-none absolute left-full/);
  });
});
