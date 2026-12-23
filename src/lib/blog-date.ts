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
