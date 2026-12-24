export type BlogHeadingBlock = {
  type: "heading";
  level: 2 | 3 | 4;
  content: string;
};

export type BlogParagraphBlock = {
  type: "paragraph";
  content: string;
};

export type BlogImageBlock = {
  type: "image";
  src: string;
  alt: string;
  caption?: string;
};

export type BlogListBlock = {
  type: "list";
  items: string[];
  // true renders a numbered list (<ol>); lists saved without it are bullets.
  ordered?: boolean;
};

export type BlogCtaBlock = {
  type: "cta";
  // Optional lead-in text (inline HTML, sanitized like paragraphs).
  text: string;
  buttonLabel: string;
  // Site-relative path or https URL (see isSafeCtaHref).
  buttonHref: string;
};

export type BlogTableBlock = {
  type: "table";
  headers: string[];
  rows: string[][];
};

export type BlogContentBlock =
  | BlogHeadingBlock
  | BlogParagraphBlock
  | BlogImageBlock
  | BlogListBlock
  | BlogTableBlock
  | BlogCtaBlock;

export type BlogPost = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  coverImage: string;
  coverImageAlt: string;
  author: string;
  /** First publication date (ISO), "" if never published. Shown on the public site. */
  publishedAt: string;
  /** Last successful save (ISO). Used only for JSON-LD dateModified, never shown as the publication date. */
  updatedAt?: string;
  status: "draft" | "published";

  content: BlogContentBlock[];

  seo: {
    metaTitle: string;
    metaDescription: string;
    keywords: string[];
  };
};