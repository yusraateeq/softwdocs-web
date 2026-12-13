import type { Metadata } from "next";
import { ProjectsPage } from "@/components/projects/ProjectsPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { fetchProjectsLive } from "@/sanity/lib/projects";
import { BRAND, DEFAULT_SOCIAL_IMAGE, SITE_URL } from "@/lib/constants";

const description =
  "Documented SoftwDocs projects: industrial platforms, commercial CRM systems and security operations tooling engineered for real organisations.";

export const metadata: Metadata = {
  title: "Projects",
  description,
  alternates: { canonical: "/projects/" },
  openGraph: {
    type: "website",
    url: "/projects/",
    title: `Projects | ${BRAND.name}`,
    description,
    siteName: BRAND.name,
    images: [{ url: DEFAULT_SOCIAL_IMAGE, width: 1200, height: 630, alt: "SoftwDocs projects" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `Projects | ${BRAND.name}`,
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
