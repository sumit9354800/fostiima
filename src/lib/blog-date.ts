// Blog publication dates: one display format and one rule for when the date
// is set, shared by the admin panel, the API and the public blog.

const BLOG_DATE_FORMAT = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "long",
  year: "numeric",
  // Fixed time zone, so the server, the browser and every page show the same
  // calendar date.
  timeZone: "Asia/Kolkata",
});

/**
 * Formats a publication date as a date only, in IST (e.g. "16 December 2026").
 * Returns "" when there is no valid date.
 */
export function formatBlogDate(value: string | Date | null | undefined): string {
  if (!value) return "";

  const date = value instanceof Date ? value : new Date(value);

  return Number.isNaN(date.getTime()) ? "" : BLOG_DATE_FORMAT.format(date);
}

const IST_OFFSET_MS = (5 * 60 + 30) * 60 * 1000;

/**
 * A timestamp as ISO 8601 in IST, e.g. "2026-12-16T11:44:12+05:30" (the same
 * instant, written with the +05:30 offset). Returns null when there is no
 * valid date.
 */
export function toIstIsoString(value: string | Date | null | undefined): string | null {
  if (!value) return null;

  const date = value instanceof Date ? value : new Date(value);

  if (Number.isNaN(date.getTime())) return null;

  return new Date(date.getTime() + IST_OFFSET_MS)
    .toISOString()
    .replace(/\.\d{3}Z$/, "+05:30");
}

type JsonLdValue = unknown;

/**
 * Sets the dates of every BlogPosting in a post's JSON-LD from the database:
 * datePublished = the first publication date (publishedAt), dateModified = the
 * last save (updatedAt, never earlier than datePublished). A missing date is
 * left out, never invented. Other nodes are returned unchanged.
 */
export function withBlogPostingDates<T extends JsonLdValue>(
  schema: T,
  publishedAt: string | Date | null | undefined,
  updatedAt: string | Date | null | undefined,
): T {
  const published = toIstIsoString(publishedAt);
  const updated = toIstIsoString(updatedAt);
  const modified =
    published && updated && new Date(updated) < new Date(published)
      ? published
      : updated ?? published;

  const visit = (node: JsonLdValue): JsonLdValue => {
    if (Array.isArray(node)) return node.map(visit);
    if (!node || typeof node !== "object") return node;

    const record = node as Record<string, unknown>;
    const types = ([] as unknown[]).concat(record["@type"]);
    const next: Record<string, unknown> = { ...record };

    if ("@graph" in record) next["@graph"] = visit(record["@graph"]);

    if (types.includes("BlogPosting")) {
      delete next.datePublished;
      delete next.dateModified;
      if (published) next.datePublished = published;
      if (modified) next.dateModified = modified;
    }

    return next;
  };

  return visit(schema) as T;
}

/**
 * The publication date to store when an existing post is saved. A stored date
 * is the first publication date and is never changed or cleared, whatever the
 * new status. A post with no date gets one only when it is published.
 */
export function resolvePublishedAt(
  storedPublishedAt: Date | null,
  nextStatus: "draft" | "published",
  now: Date = new Date(),
): Date | null {
  if (storedPublishedAt) return storedPublishedAt;

  return nextStatus === "published" ? now : null;
}
