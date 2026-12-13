import type { Metadata } from "next";
import { Suspense } from "react";
import { BlogList } from "@/components/blog/BlogList";
import { JsonLd } from "@/components/seo/JsonLd";
import { BRAND, DEFAULT_SOCIAL_IMAGE, SITE_URL } from "@/lib/constants";
import { getPublishedPosts } from "@/sanity/lib/posts";

export const metadata: Metadata = {
  title: "Engineering Blog & Insights",
  description:
    "Practical notes on software architecture, agentic AI, cloud engineering, automation, and building dependable digital products.",
  alternates: { canonical: "/blog/" },
  openGraph: {
    type: "website",
    url: "/blog/",
    title: "Engineering Blog & Insights | SoftwDocs",
    description:
      "Practical notes on software architecture, agentic AI, cloud engineering, automation, and building dependable digital products.",
    images: [{ url: DEFAULT_SOCIAL_IMAGE, width: 1365, height: 768, alt: "SoftwDocs obsidian and crimson engineering landscape" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Engineering Blog & Insights | SoftwDocs",
    description:
      "Practical notes on software architecture, agentic AI, cloud engineering, automation, and building dependable digital products.",
    images: [DEFAULT_SOCIAL_IMAGE],
  },
};

async function PublishedBlogContent() {
  const posts = await getPublishedPosts();
  const publishedPosts = posts ?? [];
  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "SoftwDocs Engineering Blog",
    url: `${SITE_URL}/blog/`,
    description: "Practical notes on software architecture, agentic AI, cloud engineering, automation, and building dependable digital products.",
    publisher: { "@type": "Organization", name: BRAND.name, url: SITE_URL },
    blogPost: publishedPosts.map((post: { title: string; slug: string; publishedAt?: string }) => ({
      "@type": "BlogPosting",
      headline: post.title,
      url: `${SITE_URL}/blog/${post.slug}/`,
      ...(post.publishedAt ? { datePublished: post.publishedAt } : {}),
    })),
  };

  return (
    <>
      <JsonLd schemas={[blogSchema]} />
      <BlogList posts={publishedPosts} />
    </>
  );
}

function BlogLoadingState() {
  return (
    <main id="main-content" className="mx-auto min-h-[45vh] w-full max-w-7xl px-5 py-16 sm:px-8 lg:px-10" aria-busy="true">
      <p className="text-sm text-muted">Loading engineering insights…</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3" aria-hidden="true">
        {Array.from({ length: 3 }, (_, index) => (
          <div key={index} className="h-64 animate-pulse rounded-2xl border border-white/10 bg-white/[0.025]" />
        ))}
      </div>
    </main>
  );
}

export default function BlogPage() {
  return (
    <Suspense fallback={<BlogLoadingState />}>
      <PublishedBlogContent />
    </Suspense>
  );
}