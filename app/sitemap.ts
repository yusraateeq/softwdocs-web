import type { MetadataRoute } from "next";
import { PUBLISHED_PAGES } from "@/lib/content/registry";
import { SITE_URL } from "@/lib/constants";
import { getPublishedPostSitemapEntries } from "@/sanity/lib/posts";
import { getProjectSitemapEntries } from "@/sanity/lib/projects";

const PRIORITY: Record<string, number> = {
  company: 0.6,
  service: 0.8,
  industry: 0.7,
  country: 0.7,
  "country-service": 0.65,
  "city-service": 0.55,
  insight: 0.6,
  "article-index": 0.7,
  taxonomy: 0.6,
};

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const home: MetadataRoute.Sitemap[number] = {
    url: `${SITE_URL}/`,
    changeFrequency: "weekly",
    priority: 1,
  };

  const pages = PUBLISHED_PAGES.map((page) => ({
    url: `${SITE_URL}${page.path}`,
    ...(page.updatedAt ? { lastModified: page.updatedAt } : {}),
    changeFrequency: "monthly" as const,
    priority: PRIORITY[page.category] ?? 0.6,
  }));

  let posts: Array<{ slug: string; publishedAt?: string; _updatedAt?: string }> = [];
  try {
    posts = (await getPublishedPostSitemapEntries()) ?? [];
  } catch (error) {
    console.error("Could not load Sanity posts for sitemap generation.", error);
  }
  const blog: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/blog/`,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    ...posts.map((post) => ({
      url: `${SITE_URL}/blog/${post.slug}/`,
      ...(post._updatedAt || post.publishedAt ? { lastModified: post._updatedAt ?? post.publishedAt } : {}),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];

  let projectEntries: Array<{ slug: string; _updatedAt?: string }> = [];
  try {
    projectEntries = (await getProjectSitemapEntries()) ?? [];
  } catch (error) {
    console.error("Could not load Sanity projects for sitemap generation.", error);
  }
  const projects: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/projects/`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...projectEntries.map((project) => ({
      url: `${SITE_URL}/projects/${project.slug}/`,
      ...(project._updatedAt ? { lastModified: project._updatedAt } : {}),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];

  return [home, ...pages, ...projects, ...blog].sort((a, b) =>
    a.url.localeCompare(b.url)
  );
}
