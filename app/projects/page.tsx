import type { Metadata } from "next";
import { ProjectsPage } from "@/components/projects/ProjectsPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { fetchProjectsLive } from "@/sanity/lib/projects";
import { BRAND, DEFAULT_SOCIAL_IMAGE, SITE_URL } from "@/lib/constants";

const title = "Software Engineering Projects & Case Studies";
const description =
  "Explore SoftwDocs projects and case studies across web platforms, business systems, and custom software delivered for real organizations.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/projects/" },
  openGraph: {
    type: "website",
    url: "/projects/",
    title: `${title} | ${BRAND.name}`,
    description,
    siteName: BRAND.name,
    images: [{ url: DEFAULT_SOCIAL_IMAGE, width: 1200, height: 630, alt: "SoftwDocs software engineering projects and case studies" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | ${BRAND.name}`,
    description,
    images: [DEFAULT_SOCIAL_IMAGE],
  },
};

export default async function ProjectsIndexPage() {
  const projects = await fetchProjectsLive();
  const canonical = `${SITE_URL}/projects/`;

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${canonical}#page`,
    url: canonical,
    name: "Projects",
    description,
    isPartOf: { "@type": "WebSite", "@id": `${SITE_URL}/#website` },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: projects.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: project.name,
        url: `${SITE_URL}/projects/${project.id}/`,
      })),
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Projects", item: canonical },
    ],
  };

  return (
    <>
      <JsonLd schemas={[collectionSchema, breadcrumbSchema]} />
      <ProjectsPage projects={projects} />
    </>
  );
}
