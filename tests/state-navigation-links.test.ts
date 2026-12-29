// Navbar and footer links to the state landing pages: the public Bihar page
// (2026-12-24), Madhya Pradesh page (2026-12-28) and Uttar Pradesh page
// (2026-12-29) are linked, in that order, under Admissions Process > Students
// from Other States and in the footer's "PGDM Admissions by State". Local-only
// state pages (Haryana) must not be linked anywhere.

import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

import { navigationItems, type NavigationItem } from "@/config/navigation";
import { importantLinks, otherLinks, quickLinks, stateAdmissionLinks } from "@/config/footer";
import { LOCAL_ONLY_ROUTES, isRoutePublic } from "@/config/local-only-routes";

const BIHAR = "/pgdm-colleges-in-delhi-ncr-for-bihar-students";
const MP = "/pgdm-colleges-in-delhi-ncr-for-madhya-pradesh-students";
const UP = "/pgdm-colleges-in-delhi-ncr-for-uttar-pradesh-students";
const STATE_LINKS = [
  { label: "Bihar", href: BIHAR },
  { label: "Madhya Pradesh", href: MP },
  { label: "Uttar Pradesh", href: UP },
];
const STATE_PAGE = /^\/pgdm-colleges-in-delhi-ncr-for-[a-z-]+-students$/;

const flatten = (items: NavigationItem[]): NavigationItem[] =>
  items.flatMap((item) => [item, ...flatten(item.children ?? [])]);

describe("navbar: state pages", () => {
  const all = flatten(navigationItems);

  test("Admissions Process keeps its items; Students from Other States > Bihar, Madhya Pradesh, Uttar Pradesh", () => {
    const admissions = navigationItems.find((item) => item.label === "Admissions Process");

    assert.deepEqual(
      admissions?.children?.map((child) => child.label),
      ["How to Apply", "Fee Structure", "Students from Other States"],
    );
    assert.deepEqual(admissions?.children?.[0], { label: "How to Apply", href: "/how-to-apply" });
    assert.deepEqual(admissions?.children?.[1], { label: "Fee Structure", href: "/fee-structure" });

    const states = admissions?.children?.[2];

    assert.equal(states?.href, undefined, "no hub page");
    assert.deepEqual(states?.children, STATE_LINKS);
  });

  test("Bihar, MP and UP are the only state links, each linked once", () => {
    const stateLinks = all.filter((item) => item.href && STATE_PAGE.test(item.href));

    assert.deepEqual(stateLinks.map((item) => item.href), [BIHAR, MP, UP]);
  });

  test("every linked state page is public; no local-only page is linked", () => {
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
  test("Bihar, Madhya Pradesh and Uttar Pradesh are the only links, in that order", () => {
    assert.deepEqual(stateAdmissionLinks, STATE_LINKS);
  });

  test("no other footer list links a state page or a local-only page", () => {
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
