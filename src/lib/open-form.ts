// Lets in-page buttons open the site's floating Apply / Call Back / Brochure
// forms (src/components/floating/FloatingActions.tsx), so every button opens
// the same ExtraaEdge widget in the same popup.

export type SiteFormKey = "apply" | "callback" | "brochure";

export const OPEN_FORM_EVENT = "fostiima:open-form";

export function openSiteForm(form: SiteFormKey) {
  window.dispatchEvent(new CustomEvent<SiteFormKey>(OPEN_FORM_EVENT, { detail: form }));
}
