import { afterEach, describe, test } from "node:test";
import assert from "node:assert/strict";

import {
  LOCAL_ONLY_ROUTES,
  areLocalOnlyRoutesEnabled,
  isRoutePublic,
} from "@/config/local-only-routes";
import { PAGE_STRUCTURED_DATA } from "@/config/structured-data";
import { BIHAR_PATH } from "@/data/bihar-landing-content";
import { HARYANA_PATH } from "@/data/haryana-landing-content";
import { MP_PATH } from "@/data/mp-landing-content";
import { UP_PATH } from "@/data/up-landing-content";
import { WEST_BENGAL_PATH } from "@/data/west-bengal-landing-content";
import * as home from "@/data/home-page-content";
import { HOMEPAGE_FAQS } from "@/data/homepage-faqs";

// Homepage copy from "FOSTIIMA_Home_Page_SEO_Content_final.docx", and the
// local-only Haryana and West Bengal landing pages.

describe("Homepage: DOCX content", () => {
  test("banner alt, programs heading and sub-line", () => {
    assert.equal(home.HOME_BANNER_ALT, "FOSTIIMA Delhi campus – MBA institute in Dwarka, New Delhi");
    assert.equal(
      `${home.HOME_PROGRAMS_HEADING.lead} ${home.HOME_PROGRAMS_HEADING.accent}`,
      "MBA in Delhi NCR: Industry-aligned Programs Built for Your Future",
    );
    assert.equal(
      home.HOME_PROGRAMS_SUBLINE,
      "AICTE-approved, MBA-equivalent PGDM programs designed to build skills, knowledge and leadership for tomorrow’s challenges.",
    );
  });

  test("Why Choose section: heading, six points, closing link and Apply Now", () => {
    const s = home.HOME_WHY_CHOOSE;
    assert.equal(`${s.heading.lead} ${s.heading.accent}`, "Why Choose FOSTIIMA as Your MBA Institute in Delhi?");
    assert.equal(s.points.length, 6);
    assert.equal(
      `${s.closing.before}${s.closing.link.label}${s.closing.after}`,
      "Ready to start your MBA in Delhi NCR? Explore our programs or speak to the admissions team.",
    );
    assert.equal(s.closing.link.href, "/programs");
    assert.deepEqual(s.apply, { label: "Apply Now", href: "/how-to-apply" });
  });

  test("FAQ heading and list: five new FAQs first, the existing six after them", () => {
    assert.equal(`${home.HOME_FAQ_HEADING.lead} ${home.HOME_FAQ_HEADING.accent}`, "FAQs About MBA Colleges in Delhi NCR");
    assert.equal(HOMEPAGE_FAQS.length, 11);
    assert.deepEqual(HOMEPAGE_FAQS.slice(0, 5).map((faq) => faq.question), [
      "How do I choose among MBA colleges in Delhi NCR?",
      "Is the PGDM at FOSTIIMA equal to an MBA?",
      "Which specialisations are available for an MBA in Delhi NCR at FOSTIIMA?",
      "Where is FOSTIIMA Delhi located?",
      "How can I apply to this MBA institute in Delhi?",
    ]);
    assert.deepEqual(HOMEPAGE_FAQS.slice(5).map((faq) => faq.id), [
      "q1-international-placements",
      "q2-scholarship",
      "q3-average-ctc",
      "q4-other-branch",
      "q5-education-loan",
      "q6-dual-specialization",
    ]);
  });

  test("FAQPage JSON-LD matches all eleven visible FAQs", () => {
    const faqPage = PAGE_STRUCTURED_DATA["/"]?.find((node) => node["@type"] === "FAQPage") as
      | { mainEntity: { name: string; acceptedAnswer: { text: string } }[] }
      | undefined;
    assert.ok(faqPage);
    assert.deepEqual(
      faqPage.mainEntity.map((entry) => [entry.name, entry.acceptedAnswer.text]),
      HOMEPAGE_FAQS.map((faq) => [faq.question, faq.answer]),
    );
  });
});

describe("State landing pages (Haryana, West Bengal, Bihar, UP, MP): local development only", () => {
  const original = process.env.NODE_ENV;
  const setEnv = (value: string | undefined) => {
    Object.assign(process.env, { NODE_ENV: value });
    if (value === undefined) delete (process.env as Record<string, string | undefined>).NODE_ENV;
  };
  afterEach(() => setEnv(original));

  test("the list is exactly the unpublished state landing pages, Haryana and West Bengal (Bihar, MP and UP are published)", () => {
    assert.deepEqual([...LOCAL_ONLY_ROUTES], [HARYANA_PATH, WEST_BENGAL_PATH]);
    assert.ok(!(LOCAL_ONLY_ROUTES as readonly string[]).includes(UP_PATH));
    assert.ok(!(LOCAL_ONLY_ROUTES as readonly string[]).includes(BIHAR_PATH));
    assert.ok(!(LOCAL_ONLY_ROUTES as readonly string[]).includes(MP_PATH));
  });

  test("hidden in production (and anything other than development); Bihar, MP and UP are public", () => {
    for (const env of ["production", "test", undefined]) {
      setEnv(env);
      assert.equal(areLocalOnlyRoutesEnabled(), false, String(env));
      assert.equal(isRoutePublic(HARYANA_PATH), false);
      assert.equal(isRoutePublic(WEST_BENGAL_PATH), false);
      assert.equal(isRoutePublic(BIHAR_PATH), true);
      assert.equal(isRoutePublic(UP_PATH), true);
      assert.equal(isRoutePublic(MP_PATH), true);
      assert.equal(isRoutePublic("/"), true);
      assert.equal(isRoutePublic("/placement"), true);
    }
  });

  test("shown in local development", () => {
    setEnv("development");
    assert.equal(areLocalOnlyRoutesEnabled(), true);
    assert.equal(isRoutePublic(HARYANA_PATH), true);
    assert.equal(isRoutePublic(WEST_BENGAL_PATH), true);
    assert.equal(isRoutePublic(BIHAR_PATH), true);
    assert.equal(isRoutePublic(UP_PATH), true);
    assert.equal(isRoutePublic(MP_PATH), true);
  });
});
