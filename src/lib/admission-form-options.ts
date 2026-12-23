// Admission enquiry select options, shared by the form
// (src/components/forms/AdmissionEnquiryForm.tsx) and the API allowlist
// (src/app/api/admission-enquiries/route.ts), so the two cannot drift apart.

// "12th Pass / Undergrad" was removed in November 2026. Old records that
// hold it are unchanged and still shown in Admin.
export const GRADUATION_STATUS_OPTIONS = [
  "Graduated",
  "Final Year Student",
] as const;

export const QUALIFYING_EXAM_LABEL = "Have you qualified ?";

export const QUALIFYING_EXAM_OPTIONS = [
  "CAT",
  "CMAT",
  "XAT",
  "NMAT",
  "SNAP",
] as const;

// Where the admission form is embedded, when that is not one of the form's
// usual admission pages. Sent by the form as `origin` and checked against
// this list by the API. No origin = the form's usual admission placements
// (/pgdm-admission and the state landing pages), exactly as before.
export const ENQUIRY_ORIGINS = ["contact-us"] as const;

export type EnquiryOrigin = (typeof ENQUIRY_ORIGINS)[number];

export const ENQUIRY_ORIGIN_LABELS: Record<EnquiryOrigin, string> = {
  "contact-us": "Contact Us page",
};

export function isOneOf<T extends string>(
  options: readonly T[],
  value: string,
): value is T {
  return (options as readonly string[]).includes(value);
}
