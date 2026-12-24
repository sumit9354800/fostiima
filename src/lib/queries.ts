import { unstable_cache } from "next/cache";
import { cache } from "react";

import {
  CONTENT_REVALIDATE_SECONDS,
  CONTENT_TAGS,
} from "@/lib/content-cache";
import { REDIRECTED_BLOG_SLUGS } from "@/config/blog-consolidation-redirects";
import { prisma } from "@/lib/prisma";
import type { BlogPost } from "@/types/blog";

// Published posts that 301 to a consolidated article (SEO checklist A-2 to
// A-5) stay in the CMS but are left out of the blog listing and both
// sitemaps, so nothing on the site links to a redirecting URL.
const LISTED_POST = {
  status: "published" as const,
  slug: { notIn: [...REDIRECTED_BLOG_SLUGS] },
};
import { mapDbBlogPost } from "./mapper";

const blogInclude = {
  blocks: {
    orderBy: {
      position: "asc" as const,
    },
  },
  blogKeywords: {
    orderBy: {
      keyword: "asc" as const,
    },
  },
};

// Listing (/blog): only the fields a blog card shows. Article blocks and
// keywords aren't loaded here, so `content` and `seo.keywords` are empty on
// these objects; the article page loads the full post with getBlogBySlug().
// Public blog reads are cached (see src/lib/content-cache.ts); the mapped
// BlogPost values are plain JSON, so they survive the cache unchanged.
export const getPublishedBlogs = unstable_cache(
  loadPublishedBlogs,
  ["published-blogs"],
  { tags: [CONTENT_TAGS.blog], revalidate: CONTENT_REVALIDATE_SECONDS },
);

// Sitemap (/sitemap.xml): slug and last-modified date of every published post.
// Dates are ISO strings because cached results are stored as JSON.
export const getPublishedBlogSitemapEntries = unstable_cache(
  async (): Promise<{ slug: string; lastModified: string }[]> => {
    const posts = await prisma.blogPost.findMany({
      where: LISTED_POST,
      select: { slug: true, updatedAt: true },
      orderBy: [{ publishedAt: "desc" }, { createdAt: "desc" }],
    });

    return posts.map((post) => ({
      slug: post.slug,
      lastModified: post.updatedAt.toISOString(),
    }));
  },
  ["published-blog-sitemap"],
  { tags: [CONTENT_TAGS.blog], revalidate: CONTENT_REVALIDATE_SECONDS },
);

async function loadPublishedBlogs(): Promise<BlogPost[]> {
  const posts = await prisma.blogPost.findMany({
    where: LISTED_POST,
    select: {
      id: true,
      slug: true,
      title: true,
      excerpt: true,
      category: true,
      coverImage: true,
      coverImageAlt: true,
      author: true,
      publishedAt: true,
      status: true,
      metaTitle: true,
      metaDescription: true,
    },
    orderBy: [
      {
        publishedAt: "desc",
      },
      {
        createdAt: "desc",
      },
    ],
  });

  return posts.map((post) =>
    mapDbBlogPost({ ...post, blocks: [], blogKeywords: [] }),
  );
}

// cache() lasts for one server request, so generateMetadata() and the page share
// a single lookup; unstable_cache keeps it across requests until an admin edit
// or the revalidate period expires it.
export const getBlogBySlug = cache(
  unstable_cache(
    async (slug: string): Promise<BlogPost | null> => {
      const post = await prisma.blogPost.findFirst({
        where: {
          slug,
          status: "published",
        },
        include: blogInclude,
      });

      if (!post) {
        return null;
      }

      return mapDbBlogPost(post);
    },
    // Bump the version whenever the shape of the cached post changes. The key
    // is built from this callback's source and these parts only, so mapper
    // changes alone do not change it, and on Vercel cached entries outlive a
    // deployment. v2 (2026-12-24): posts include updatedAt (BlogPosting
    // dateModified); v1 entries were cached without it.
    ["blog-by-slug", "v2"],
    { tags: [CONTENT_TAGS.blog], revalidate: CONTENT_REVALIDATE_SECONDS },
  ),
);

export async function getAllAdminBlogs() {
  return prisma.blogPost.findMany({
    include: {
      blocks: {
        orderBy: {
          position: "asc",
        },
      },
      blogKeywords: {
        orderBy: {
          keyword: "asc",
        },
      },
    },
    orderBy: {
      updatedAt: "desc",
    },
  });
}

export async function getAdminBlogById(id: string) {
  return prisma.blogPost.findUnique({
    where: {
      id,
    },
    include: {
      blocks: {
        orderBy: {
          position: "asc",
        },
      },
      blogKeywords: {
        orderBy: {
          keyword: "asc",
        },
      },
    },
  });
}