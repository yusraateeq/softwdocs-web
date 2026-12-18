import { cacheLife, cacheTag } from "next/cache";
import { createClient } from "next-sanity";
import type { SanityImageSource } from "@sanity/image-url";
import { apiVersion, dataset, projectId } from "@/sanity/env";
import { urlFor } from "@/sanity/lib/image";
import { sanityFetch } from "@/sanity/lib/live";
import {
  PROJECTS_QUERY,
  PROJECT_QUERY,
  PROJECT_SITEMAP_QUERY,
  PROJECT_SLUGS_QUERY,
} from "@/sanity/lib/queries";
import { SELECTED_PROJECTS, type ProjectItem } from "@/data/projects";

/**
 * Every project read is grouped under one cache tag so a Sanity webhook (or a
 * live event) can invalidate the whole surface with a single call.
 */
export const PROJECTS_CACHE_TAG = "projects";

/** Fresh reads for cached builds; the CDN can serve stale project lists. */
const projectClient = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: false,
});

/**
 * Local project films shipped in /public. Used only when a Sanity project has
 * no uploaded/external video yet, so the real public videos still render.
 */
const LOCAL_PROJECT_VIDEOS: Record<string, string> = {
  fujifenix: "/fujifenix.mp4",
  "karachi-gum": "/karachigum.mp4",
  "edgeway-security": "/edgeway.mp4",
  baghdadi: "/baghdadi.mp4",
  "al-momin-perfumes": "/perfume.mp4",
  "safi-co": "/safico.mp4",
  "vitamins-store-pk": "/vitamin.mp4",
};

interface SanityImageRef {
  asset?: { _ref?: string; _type?: string };
  alt?: string;
}

export interface ProjectDoc {
  _id: string;
  _updatedAt?: string;
  name?: string;
  slug?: string;
  industry?: string;
  summary?: string;
  description?: string;
  scope?: string[];
  technologies?: string[];
  previewVariant?: ProjectItem["previewVariant"];
  liveUrl?: string;
  coverImage?: SanityImageRef | null;
  videoFile?: { asset?: { url?: string } } | null;
  videoUrl?: string;
  videoPoster?: SanityImageRef | null;
  featured?: boolean;
  order?: number;
}

/** Turn a YouTube/Vimeo link into its embeddable player URL. */
function toEmbedUrl(url: string): string | null {
  const youtube = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{6,})/i
  );
  if (youtube) return `https://www.youtube.com/embed/${youtube[1]}`;

  const vimeo = url.match(/vimeo\.com\/(?:video\/)?(\d+)/i);
  if (vimeo) return `https://player.vimeo.com/video/${vimeo[1]}`;

  return null;
}

function mapProject(doc: ProjectDoc, index: number): ProjectItem | null {
  if (!doc.name || !doc.slug) return null;

  // Uploaded files play directly; external links may need an embed player.
  const uploadedVideo = doc.videoFile?.asset?.url ?? null;
  const externalVideo = doc.videoUrl ?? null;
  const embedUrl = externalVideo ? toEmbedUrl(externalVideo) : null;
  const localVideo = LOCAL_PROJECT_VIDEOS[doc.slug] ?? null;
  const videoSrc = uploadedVideo ?? embedUrl ?? externalVideo ?? localVideo;

  return {
    id: doc.slug,
    index: String(index + 1).padStart(2, "0"),
    name: doc.name,
    industry: doc.industry ?? "",
    summary: doc.summary ?? "",
    description: doc.description ?? "",
    scope: doc.scope ?? [],
    verifiedTechnologies: doc.technologies ?? [],
    previewVariant: doc.previewVariant ?? "industrial",
    liveUrl: doc.liveUrl?.trim() || undefined,
    image: doc.coverImage?.asset
      ? {
          src: urlFor(doc.coverImage as SanityImageSource).width(1600).height(900).url(),
          alt: doc.coverImage.alt ?? doc.name,
          width: 1600,
          height: 900,
        }
      : undefined,
    video: videoSrc
      ? {
          src: videoSrc,
          poster: doc.videoPoster?.asset
            ? urlFor(doc.videoPoster as SanityImageSource).width(1600).height(900).url()
            : undefined,
          alt: doc.videoPoster?.alt ?? doc.name,
          embed: Boolean(!uploadedVideo && embedUrl),
        }
      : undefined,
  };
}

function mapProjects(docs: ProjectDoc[] | null | undefined): ProjectItem[] {
  return (docs ?? [])
    .slice()
    .sort((a, b) => (a.order ?? 999) - (b.order ?? 999))
    .map((doc, index) => mapProject(doc, index))
    .filter((item): item is ProjectItem => item !== null);
}

function fallbackProject(slug: string): ProjectItem | null {
  return SELECTED_PROJECTS.find((project) => project.id === slug) ?? null;
}

/**
 * Cached project list from Sanity. Falls back to the bundled data when the
 * dataset is unreachable or has not been seeded yet, so builds never break.
 */
export async function getProjects(): Promise<ProjectItem[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(PROJECTS_CACHE_TAG);

  try {
    const docs = await projectClient.fetch<ProjectDoc[]>(PROJECTS_QUERY);
    const items = mapProjects(docs);
    return items.length > 0 ? items : SELECTED_PROJECTS;
  } catch {
    return SELECTED_PROJECTS;
  }
}

/** Cached single project read, shared by the page and its metadata. */
export async function getProject(slug: string): Promise<ProjectItem | null> {
  "use cache";
  cacheLife("hours");
  cacheTag(PROJECTS_CACHE_TAG);

  try {
    const doc = await projectClient.fetch<ProjectDoc | null>(PROJECT_QUERY, {
      slug,
    });
    return doc ? mapProject(doc, 0) : fallbackProject(slug);
  } catch {
    return fallbackProject(slug);
  }
}

/** Slugs for prerendering and the sitemap; static ids keep fallback routes alive. */
export async function getProjectSlugs(): Promise<string[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(PROJECTS_CACHE_TAG);

  try {
    const slugs = (await projectClient.fetch<string[]>(PROJECT_SLUGS_QUERY)) ?? [];
    return Array.from(
      new Set([...slugs, ...SELECTED_PROJECTS.map((project) => project.id)])
    );
  } catch {
    return SELECTED_PROJECTS.map((project) => project.id);
  }
}

/** Lean sitemap rows with truthful Sanity timestamps. */
export async function getProjectSitemapEntries(): Promise<
  Array<{ slug: string; _updatedAt?: string }>
> {
  "use cache";
  cacheLife("hours");
  cacheTag(PROJECTS_CACHE_TAG);

  try {
    const docs =
      (await projectClient.fetch<Array<{ slug: string; _updatedAt?: string }>>(
        PROJECT_SITEMAP_QUERY
      )) ?? [];
    const bySlug = new Map(docs.map((doc) => [doc.slug, doc]));
    // Always include static fallbacks so public/local projects stay indexable.
    for (const project of SELECTED_PROJECTS) {
      if (!bySlug.has(project.id)) bySlug.set(project.id, { slug: project.id });
    }
    return Array.from(bySlug.values());
  } catch {
    return SELECTED_PROJECTS.map((project) => ({ slug: project.id }));
  }
}

/**
 * Realtime project list.
 *
 * `sanityFetch` registers Sanity sync tags and the cache lifetime itself, but
 * with `cacheComponents` it must run inside a `"use cache"` boundary — this
 * function is that boundary. `<SanityLive />` then refreshes open browsers the
 * moment a document is published, and the webhook expires the tag for everyone
 * else.
 */
export async function fetchProjectsLive(): Promise<ProjectItem[]> {
  "use cache";
  cacheTag(PROJECTS_CACHE_TAG);

  try {
    const { data } = await sanityFetch({ query: PROJECTS_QUERY });
    const items = mapProjects(data as ProjectDoc[] | null);
    return items.length > 0 ? items : SELECTED_PROJECTS;
  } catch {
    return SELECTED_PROJECTS;
  }
}

/** Realtime single project read for `/projects/[slug]`. */
export async function fetchProjectLive(slug: string): Promise<ProjectItem | null> {
  "use cache";
  cacheTag(PROJECTS_CACHE_TAG);

  try {
    const { data } = await sanityFetch({
      query: PROJECT_QUERY,
      params: { slug },
    });
    return data ? mapProject(data as ProjectDoc, 0) : fallbackProject(slug);
  } catch {
    return fallbackProject(slug);
  }
}
