// BlogPosting image from the database: a post's JSON-LD config may leave the
// image out, and it is then taken from the post's stored cover image, so the
// schema always names the same image the page shows. Dates are filled the same
// way by withBlogPostingDates (src/lib/blog-date.ts).

const SITE_URL = "https://www.fostiima.org";

/** An absolute https URL for a stored cover image, or null if unusable. */
function absoluteImageUrl(value: string | null | undefined): string | null {
  const url = value?.trim();

  if (!url) return null;
  if (url.startsWith("/") && !url.startsWith("//")) return `${SITE_URL}${url}`;

  return /^https:\/\/[^\s"<>]+$/.test(url) ? url : null;
}

/**
 * Sets `image` on every BlogPosting that has none, from the stored cover image.
 * A BlogPosting that already names an image keeps it. With no usable cover
 * image nothing is added. Other nodes are returned unchanged.
 */
export function withBlogPostingImage<T>(
  schema: T,
  coverImage: string | null | undefined,
): T {
  const url = absoluteImageUrl(coverImage);

  if (!url) return schema;

  const visit = (node: unknown): unknown => {
    if (Array.isArray(node)) return node.map(visit);
    if (!node || typeof node !== "object") return node;

    const record = node as Record<string, unknown>;
    const types = ([] as unknown[]).concat(record["@type"]);
    const next: Record<string, unknown> = { ...record };

    if ("@graph" in record) next["@graph"] = visit(record["@graph"]);

    if (types.includes("BlogPosting") && next.image == null) {
      next.image = { "@type": "ImageObject", url };
    }

    return next;
  };

  return visit(schema) as T;
}
