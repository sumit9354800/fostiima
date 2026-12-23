import type { Metadata } from "next";
import ContactHero from "@/components/contact/ContactHero";
import ContactInfo from "@/components/contact/ContactInfo";
import ContactMap from "@/components/contact/ContactMap";
import AdmissionEnquiryForm from "@/components/forms/AdmissionEnquiryForm";
import { buildPageMetadata, withPageSeo } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import { PAGE_STRUCTURED_DATA } from "@/config/structured-data";

const pageMetadata: Metadata = buildPageMetadata({
  title: "Contact Us",
  description:
    "Contact FOSTIIMA Business School in Delhi for PGDM admissions, programme details and campus visits. Find our phone, email and address.",
  path: "/contact-us",
});
export default function ContactUsPage() {
  return (
    <>
      <JsonLd data={PAGE_STRUCTURED_DATA["/contact-us"]} />

      <ContactHero />

      {/* A <div>, not <main>: the (site) layout already renders <main>. */}
      <div className="bg-[#f8fafc] px-6 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <ContactInfo />
          {/* The PGDM admission enquiry form (same component as /pgdm-admission).
              origin="contact-us" keeps these leads labelled as Contact Us
              submissions in the email and GTM (see the component). */}
          <AdmissionEnquiryForm origin="contact-us" />
        </div>
      </div>

      <section className="border-t border-[#dbe3ee] bg-white px-6 py-10 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="border-l-4 border-[#e5b83f] bg-[#f8fafc] px-5 py-4">
            <p className="text-sm leading-6 text-slate-600">
              For official admission confirmation and Program-specific
              information, please contact FOSTIIMA Admissions directly.
            </p>
          </div>
        </div>
      </section>
      <section className="bg-[#f8fafc] px-6 pb-16 sm:px-8 lg:px-12 lg:pb-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#c31e3b]">
              Find Us
            </p>

            <h2 className="mt-2 text-2xl font-bold tracking-[-0.02em] text-[#061a3a] sm:text-3xl">
              Visit FOSTIIMA Business School
            </h2>
          </div>

          <div className="overflow-hidden border border-[#dbe3ee] bg-white shadow-[0_16px_50px_rgba(6,26,58,0.08)]">
            {/* Mounted only near the viewport; see ContactMap. */}
            <ContactMap />
          </div>
        </div>
      </section>
    </>
  );
}

export const metadata: Metadata = withPageSeo("/contact-us", pageMetadata);
