import { WHATSAPP_URL } from "@/config/contact";

export type FooterLink = {
  label: string;
  href: string;
  external?: boolean;
};

export const quickLinks: FooterLink[] = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "About",
    href: "/about-us",
  },
  {
    label: "Academics",
    href: "/academics",
  },
  {
    label: "Faculty",
    href: "/faculties",
  },
  {
    label: "FOSTIIMA Strength",
    href: "/fostiima-strength",
  },
  {
    label: "News & Events",
    href: "/conclave-conference",
  },
  {
    label: "How to Apply",
    href: "/how-to-apply",
  },
  {
    label: "Fee Structure",
    href: "/fee-structure",
  },
  {
    label: "Sitemap",
    href: "/sitemap",
  },
];

export const importantLinks: FooterLink[] = [
  {
    label: "Admissions Process",
    href: "/how-to-apply",
  },
  {
    label: "Fee Structure",
    href: "/fee-structure",
  },
  {
    label: "Placement",
    href: "/placement",
  },
  {
    label: "Faculty",
    href: "/faculties",
  },
  {
    label: "Careers",
    href: "/careers",
  },
  {
    label: "NIRF",
    href: "/nirf",
  },
  {
    label: "Grievance & Helpline",
    href: "/grievance-helpline",
  },
  {
    label: "Balance Sheet",
    href: "/balance-sheet",
  },
];
export const otherLinks: FooterLink[] = [
  {
    label: "Life at FOSTIIMA",
    href: "/life-at-fostiima",
  },
  {
    label: "Vision, Mission & PEOs",
    href: "/about-us#our-vision",
  },
  {
    label: "HR Policy 2024-25",
    href: "/hr-policy",
  },
  // {
  //   label: "Faculty Feedback",
  //   href: "/faculty-feedback",
  // },
  // {
  //   label: "Student Feedback",
  //   href: "/student-feedback",
  // },
  {
    label: "Awards & Accreditations",
    href: "/awards-accreditation",
  },
  {
    label: "Refund policy & cancellation policy",
    href: "/refund-policy",
  },
  {
    label: "Privacy Policy",
    href: "/privacy-policy",
  },
  {
    label: "Terms & Conditions",
    href: "/terms-and-conditions",
  },
];

// "PGDM Admissions by State". Add a state only once its page is public (not
// in src/config/local-only-routes.ts).
export const stateAdmissionLinks: FooterLink[] = [
  {
    label: "Bihar",
    href: "/pgdm-colleges-in-delhi-ncr-for-bihar-students",
  },
  {
    label: "Madhya Pradesh",
    href: "/pgdm-colleges-in-delhi-ncr-for-madhya-pradesh-students",
  },
  {
    label: "Uttar Pradesh",
    href: "/pgdm-colleges-in-delhi-ncr-for-uttar-pradesh-students",
  },
];

export const socialLinks = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/fostiima",
  },
  {
    label: "X",
    href: "https://x.com/fostiima",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/fostiima",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/school/fostiima-business-school",
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/channel/UCUxSf6244jQxfPEWWOY628Q",
  },
  // Pinterest removed: it linked to pinterest.com itself, not a FOSTIIMA
  // profile. Add it back with the real profile URL if one exists.
  {
    label: "WhatsApp",
    href: WHATSAPP_URL,
  },
];
