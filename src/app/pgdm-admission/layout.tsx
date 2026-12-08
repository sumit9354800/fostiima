import type { Metadata } from "next";

import JsonLd from "@/components/seo/JsonLd";
import { PAGE_STRUCTURED_DATA } from "@/config/structured-data";
import { getCanonicalUrl } from "@/lib/seo";

// SEO checklist A-1: the landing page had no canonical tag, so ad and UTM
// URLs (?gclid=..., ?utm_source=...) could be indexed as separate pages. The
// canonical is a fixed string, so it never contains the request's query; the
// query itself stays in the URL for attribution (no redirect). Only the
// canonical is set: title, description and Open Graph are still inherited
// from the root layout, as before. The page itself is a Client Component and
// cannot export metadata.
export const metadata: Metadata = {
  alternates: { canonical: getCanonicalUrl("/pgdm-admission") },
};

// The page is a Client Component. Its JSON-LD is rendered here, in a Server
// Component, so src/config/structured-data.ts (every page's schema, plus the
// faculty and careers data it imports) stays out of the browser bundle.
export default function PGDMAdmissionLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      {/* FAQPage, built from src/data/pgdm-admission-faqs.ts. */}
      <JsonLd data={PAGE_STRUCTURED_DATA["/pgdm-admission"]} />

      {children}
    </>
  );
}
