import { isRoutePublic } from "@/config/local-only-routes";

export type NavigationItem = {
  label: string;
  href?: string;
  children?: NavigationItem[];
};

/**
 * The state landing pages, in menu order. Used by the navbar (Admissions
 * Process > Students from Other States) and the footer ("PGDM Admissions by
 * State"). A local-only page (src/config/local-only-routes.ts) is listed here
 * but shown only under `next dev`; production builds leave it out until it is
 * published, so no link ever points to a 404.
 */
export const STATE_PAGE_LINKS = [
  { label: "Bihar", href: "/pgdm-colleges-in-delhi-ncr-for-bihar-students" },
  { label: "Madhya Pradesh", href: "/pgdm-colleges-in-delhi-ncr-for-madhya-pradesh-students" },
  { label: "Uttar Pradesh", href: "/pgdm-colleges-in-delhi-ncr-for-uttar-pradesh-students" },
  { label: "Haryana", href: "/pgdm-colleges-in-delhi-ncr-for-haryana-students" },
  { label: "West Bengal", href: "/pgdm-colleges-in-delhi-ncr-for-west-bengal-students" },
] as const satisfies readonly { label: string; href: string }[];

/** The state links shown in this build: local-only pages only under `next dev`. */
export const visibleStatePageLinks = (): { label: string; href: string }[] =>
  STATE_PAGE_LINKS.filter((link) => isRoutePublic(link.href)).map((link) => ({ ...link }));

export const navigationItems: NavigationItem[] = [
  {
    label: "Home",
    href: "/",
  },

  //   {
  //   label: "About Us",
  //   href: "/about-us",
  // },

  {
    label: "About Us",
    children: [
      {
        label: "About Us",
        href: "/about-us",
      },
      {
        label: "About FOSTIIMA",
        href: "/about-us#about-fostiima",
      },
      {
        label: "Our Vision",
        href: "/about-us#our-vision",
      },
      {
        label: "Message From Chairman",
        href: "/about-us#message-from-chairman",
      },
      {
        label: "Trustees Founder",
        href: "/about-us#trustees-founder",
      },
      {
        label: "Our Objectives",
        href: "/about-us#our-objectives",
      },
      {
        label: "Infrastructures",
        href: "/about-us#infrastructures",
      },
    ],
  },

  {
    label: "FOSTIIMA Strength",
    href: "/fostiima-strength",
  },

  {
    label: "Academics",
    children: [
      {
        label: "Academics",
        href: "/academics",
      },
      // {
      //   label: "PGDM / MBA",
      //   href: "/programs/pgdm-mba",
      //   children: [
      //     {
      //       label: "Course Eligibility",
      //       href: "/programs/pgdm-mba/course-eligibility",
      //     },
      //     {
      //       label: "Course Module",
      //       href: "/programs/pgdm-mba/course-module",
      //     },
      //   ],
      // },
      {
        label: "Faculty",
        href: "/faculties",
      },
    ],
  },

  {
    label: "Admissions Process",
    children: [
      {
        label: "How to Apply",
        href: "/how-to-apply",
      },
      {
        label: "Fee Structure",
        href: "/fee-structure",
      },
      // State landing pages (STATE_PAGE_LINKS); local-only pages are left
      // out of production builds.
      {
        label: "Students from Other States",
        children: visibleStatePageLinks(),
      },
      // {
      //   label: "Testimonials",
      //   href: "/testimonials",
      // },
    ],
  },

  {
    label: "Placement",
    children: [
      {
        label: "Summer Internship",
        href: "/placement/summer-internship",
      },
      {
        label: "Final Placements",
        href: "/placement/final-placements",
      },
      // {
      //   label: "Industry Interface",
      //   href: "/placement/industry-interface",
      // },

      // {
      //   label: "Recruiters",
      //   href: "/placement/recruiters",
      // },
    ],
  },

  {
    label: "Life at FOSTIIMA",
    href: "/life-at-fostiima",
  },

  {
    label: "CONCLAVES/CONFERENCES",
    children: [
      {
        label: "CONCLAVE/CONFERENCE",
        href: "/conclave-conference",
      },
     {
      label: "MARGDARSHAK",
      href: "/margdarshak",
    },
    ],
  },

  {
    label: "Blog",
    href: "/blog",
  },

  {
    label: "Contact Us",
    href: "/contact-us",
  },
];

export const paymentUrl =
  "https://payments.cashfree.com/forms/FOSTIIMABUSINESSSCHOOL";
