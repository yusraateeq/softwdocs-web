import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogPost } from "@/components/blog/BlogPost";
import { JsonLd } from "@/components/seo/JsonLd";
import { getPublishedPost } from "@/sanity/lib/posts";
import { BRAND, DEFAULT_SOCIAL_IMAGE, SITE_URL } from "@/lib/constants";
import { urlFor } from "@/sanity/lib/image";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublishedPost(slug);
  if (!post) return { title: "Article not found", robots: { index: false, follow: true } };

  const canonical = `/blog/${post.slug}/`;
  const description = post.excerpt || `Read ${post.title} on the SoftwDocs engineering blog.`;
  const image = post.mainImage
    ? urlFor(post.mainImage).width(1200).height(630).url()
    : DEFAULT_SOCIAL_IMAGE;
  const imageAlt = post.mainImage?.alt || post.title;

  return {
    title: post.title,
    description,
    alternates: { canonical },
    openGraph: {
      type: "article",
      url: canonical,
      title: post.title,
      description,
      siteName: BRAND.name,
      images: [{ url: image, width: 1200, height: 630, alt: imageAlt }],
      ...(post.publishedAt ? { publishedTime: post.publishedAt } : {}),
      ...(post._updatedAt ? { modifiedTime: post._updatedAt } : {}),
      ...(post.author?.name ? { authors: [post.author.name] } : {}),
      ...(post.categories?.[0]?.title ? { section: post.categories[0].title } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description,
      images: [image],
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPublishedPost(slug);
  if (!post) notFound();

  const canonicalUrl = `${SITE_URL}/blog/${post.slug}/`;
  const image = post.mainImage
    ? urlFor(post.mainImage).width(1200).height(630).url()
    : `${SITE_URL}${DEFAULT_SOCIAL_IMAGE}`;
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${canonicalUrl}#article`,
    mainEntityOfPage: { "@type": "WebPage", "@id": canonicalUrl },
    headline: post.title,
    description: post.excerpt || `Read ${post.title} on the SoftwDocs engineering blog.`,
    datePublished: post.publishedAt,
    ...(post._updatedAt ? { dateModified: post._updatedAt } : {}),
    image: [image],
    author: post.author?.name
      ? { "@type": "Person", name: post.author.name, ...(post.author.image ? { image: urlFor(post.author.image).width(400).height(400).url() } : {}) }
      : { "@type": "Organization", name: BRAND.name, url: SITE_URL },
    publisher: {
      "@type": "Organization",
      name: BRAND.name,
      url: SITE_URL,
      logo: { "@type": "ImageObject", url: `${SITE_URL}${BRAND.logoPath}` },
    },
    ...(post.categories?.length ? { articleSection: post.categories.map((category: { title?: string }) => category.title).filter(Boolean) } : {}),
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog/` },
      { "@type": "ListItem", position: 3, name: post.title, item: canonicalUrl },
    ],
  };

  return (
    <>
      <JsonLd schemas={[articleSchema, breadcrumbSchema]} />
      <BlogPost post={post} />
    </>
  );
}