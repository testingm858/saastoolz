import type { MetadataRoute } from "next";
import { FREE_TOOLS, CATEGORY_META } from "@/lib/tools";
import { BASE_URL } from "@/lib/site";
import prisma from "@/lib/prisma";
import lastmod from "@/lib/lastmod.json";
import { blogModifiedAt } from "@/lib/blog-dates";

// Only free tools/categories are listed — PRO tools and ai-* categories are
// hidden and 404 site-wide, so they have no page worth crawling.
// Revalidate hourly so newly published blog posts show up here without
// needing a redeploy — sitemaps don't need to be real-time, crawlers only
// re-fetch periodically anyway.
export const revalidate = 3600;

// Real "content last changed" times for static, category and tool URLs, taken
// from git history by scripts/generate-lastmod.mjs (`npm run lastmod`). Never
// `new Date()`: a sitemap re-render must not claim a page just changed.
const LASTMOD: Record<string, string> = lastmod;
const modified = (path: string) => (LASTMOD[path] ? new Date(LASTMOD[path]) : undefined);

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPages: MetadataRoute.Sitemap = (
    [
      ["", "daily", 1],
      ["/tools", "daily", 0.9],
      ["/about", "monthly", 0.5],
      ["/blog", "daily", 0.6],
      ["/changelog", "weekly", 0.4],
      ["/api-docs", "monthly", 0.4],
      ["/contact", "yearly", 0.3],
      ["/privacy", "yearly", 0.2],
      ["/terms", "yearly", 0.2],
      ["/pricing", "monthly", 0.6],
      ["/tools/calculators", "weekly", 0.8],
      ["/tools/pdf-tools", "weekly", 0.8],
    ] as const
  ).map(([path, changeFrequency, priority]) => ({
    url: `${BASE_URL}${path}`,
    lastModified: modified(path),
    changeFrequency,
    priority,
  }));

  const categoryPages: MetadataRoute.Sitemap = Object.keys(CATEGORY_META)
    .filter((category) => !category.startsWith("ai-"))
    .map((category) => ({
      url: `${BASE_URL}/category/${category}`,
      lastModified: modified(`/category/${category}`),
      changeFrequency: "weekly",
      priority: 0.8,
    }));

  const toolPages: MetadataRoute.Sitemap = FREE_TOOLS.map((tool) => {
    const recentlyChanged = tool.isNew || tool.isUpdated;
    return {
      url: `${BASE_URL}/tools/${tool.id}`,
      lastModified: modified(`/tools/${tool.id}`),
      changeFrequency: recentlyChanged ? "weekly" : "monthly",
      priority: recentlyChanged ? 0.8 : 0.7,
    };
  });

  // A DB hiccup should drop blog posts from the sitemap, not the whole thing.
  const publishedPosts = await prisma.blogPost
    .findMany({
      where: { published: true },
      select: { slug: true, updatedAt: true, publishedAt: true },
    })
    .catch(() => []);
  const blogPages: MetadataRoute.Sitemap = publishedPosts.map((post) => ({
    url: `${BASE_URL}/blog/${post.slug}`,
    lastModified: blogModifiedAt(post),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  // The blog index changes when its newest post does.
  const newest = blogPages.map((p) => p.lastModified as Date).sort((a, b) => b.getTime() - a.getTime())[0];
  const blogIndex = staticPages.find((p) => p.url === `${BASE_URL}/blog`);
  if (blogIndex) blogIndex.lastModified = newest;

  return [...staticPages, ...categoryPages, ...toolPages, ...blogPages];
}
