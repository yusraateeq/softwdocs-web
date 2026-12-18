import type { Metadata } from "next";
import type { SeoPage } from "@/lib/content/types";
import { BRAND, DEFAULT_SOCIAL_IMAGE, SITE_URL } from "@/lib/constants";
import { buildKeywords } from "@/lib/seo/keywords";

export function absoluteUrl(path: string): string {
  return new URL(path, `${SITE_URL}/`).toString();
}

function withBrand(title: string): string {
  return /softwdocs/i.test(title) ? title : `${title} | ${BRAND.name}`;
}

export function buildPageMetadata(page: SeoPage): Metadata {
  const isArticle = page.category === "insight";
  const title = withBrand(page.title);

  return {
    title: { absolute: title },
    description: page.description,
    keywords: buildKeywords(page),
    alternates: { canonical: page.path },
    openGraph: {
      type: isArticle ? "article" : "website",
      url: page.path,
      title,
      description: page.description,
      siteName: BRAND.name,
      locale: "en_US",
      images: [
        page.person
          ? { url: page.person.image, alt: `${page.person.name} — ${page.person.role}` }
          : { url: DEFAULT_SOCIAL_IMAGE, width: 1365, height: 768, alt: `${BRAND.name} technology engineering` },
      ],
      ...(isArticle
        ? {
            ...(page.publishedAt ? { publishedTime: page.publishedAt } : {}),
            ...(page.updatedAt ? { modifiedTime: page.updatedAt } : {}),
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: page.description,
      images: [page.person?.image ?? DEFAULT_SOCIAL_IMAGE],
    },
    robots: {
      index: page.published,
      follow: page.published,
      googleBot: {
        index: page.published,
        follow: page.published,
        "max-image-preview": "large",
      },
    },
  };
}
