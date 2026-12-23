// Pure helpers for the "list" and "cta" blog blocks. The mapper (public site),
// the Admin edit page (loading saved blocks) and the editor (saving) share them,
// so a block saves and reloads with the same shape.
//
// Stored shapes (BlogBlock.data, JSON):
//   list: { items: string[], ordered?: boolean }   (content is empty)
//   cta:  { text?: string, buttonLabel: string, buttonHref: string }
//
// Lists saved before ordered lists existed have no "ordered" key and stay
// bullet lists.

export type ListBlockData = {
  items: string[];
  ordered: boolean;
};

export type CtaBlockData = {
  text: string;
  buttonLabel: string;
  buttonHref: string;
};

function asRecord(value: unknown): Record<string, unknown> | null {
  if (typeof value === "string") {
    try {
      return asRecord(JSON.parse(value));
    } catch {
      return null;
    }
  }

  return typeof value === "object" && value !== null && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;
}

/** Read saved list data (object or JSON string). Unknown input gives an empty bullet list. */
export function parseListData(value: unknown): ListBlockData {
  const data = asRecord(value);

  return {
    items: Array.isArray(data?.items)
      ? data.items.filter((item: unknown): item is string => typeof item === "string")
      : [],
    ordered: data?.ordered === true,
  };
}

/** The data to store for a list block: blank items are dropped. */
export function serializeListData(items: string[], ordered: boolean): ListBlockData {
  return {
    items: items.map((item) => item.trim()).filter(Boolean),
    ordered,
  };
}

/**
 * A CTA button may only point to a site-relative path or an https URL.
 * Protocol-relative ("//host") and every other scheme are refused.
 */
export function isSafeCtaHref(href: string) {
  const value = href.trim();

  if (value.startsWith("/")) {
    return !value.startsWith("//") && !value.startsWith("/\\");
  }

  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
}

/** Read saved CTA data (object or JSON string). Returns null when the button is unusable. */
export function parseCtaData(value: unknown): CtaBlockData | null {
  const data = asRecord(value);
  const text = typeof data?.text === "string" ? data.text : "";
  const buttonLabel = typeof data?.buttonLabel === "string" ? data.buttonLabel.trim() : "";
  const buttonHref = typeof data?.buttonHref === "string" ? data.buttonHref.trim() : "";

  if (!buttonLabel || !isSafeCtaHref(buttonHref)) {
    return null;
  }

  return { text, buttonLabel, buttonHref };
}
