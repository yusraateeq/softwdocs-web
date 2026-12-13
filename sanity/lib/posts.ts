import { cacheLife, cacheTag } from "next/cache";
import { client } from "@/sanity/lib/client";
import { POST_QUERY, POST_SITEMAP_QUERY, POSTS_QUERY } from "@/sanity/lib/queries";

/** Cached public blog listing; refreshed hourly so publishing changes appear promptly. */
export async function getPublishedPosts() {
  "use cache";
  cacheLife("hours");
  cacheTag("posts");
  return client.fetch(POSTS_QUERY);
}

/** Shared cached post read for both page rendering and generateMetadata. */
export async function getPublishedPost(slug: string) {
  "use cache";
  cacheLife("hours");
  cacheTag("posts");
  return client.fetch(POST_QUERY, { slug });
}

/** Keep sitemap data lean while retaining truthful Sanity timestamps. */
export async function getPublishedPostSitemapEntries() {
  "use cache";
  cacheLife("hours");
  cacheTag("posts");
  return client.fetch(POST_SITEMAP_QUERY);
}
