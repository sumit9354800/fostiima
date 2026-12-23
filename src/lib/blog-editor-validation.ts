// Cover image rule for the Admin blog editor
// (src/components/admin/blog/BlogEditor.tsx).
//
// A cover image is required to PUBLISH a post. A draft may be saved without
// one, so a post can be created first and its images added later in the
// editor. The public blog page only shows published posts, so a draft with no
// cover is never visible on the site.

export const COVER_IMAGE_REQUIRED_MESSAGE = "Cover image is required.";

export function getCoverImageError(
  status: "draft" | "published",
  coverImage: string,
): string | null {
  if (status === "published" && !coverImage.trim()) {
    return COVER_IMAGE_REQUIRED_MESSAGE;
  }

  return null;
}
