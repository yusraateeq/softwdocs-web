import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectDetail } from "@/components/projects/ProjectDetail";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  fetchProjectLive,
  getProject,
  getProjectSlugs,
} from "@/sanity/lib/projects";
import { BRAND, DEFAULT_SOCIAL_IMAGE, SITE_URL } from "@/lib/constants";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const slugs = await getProjectSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);

  if (!project) {
    return {
      title: "Project not found",
      robots: { index: false, follow: true },
    };
  }

  const title = `${project.name} — ${project.industry} Case Study`;
  const description =
    project.summary ||
    project.description.slice(0, 155) ||
    `${project.name} engineering case study by ${BRAND.name}.`;
  const image = project.image?.src ?? DEFAULT_SOCIAL_IMAGE;

  return {
    title,
    description,
    alternates: { canonical: `/projects/${project.id}/` },
    openGraph: {
      type: "article",
      url: `/projects/${project.id}/`,
      title,
      description,
      siteName: BRAND.name,
      images: [{ url: image, width: 1600, height: 900, alt: project.image?.alt ?? project.name }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = await fetchProjectLive(slug);

  if (!project) notFound();

  const canonical = `${SITE_URL}/projects/${project.id}/`;

  const projectSchema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${canonical}#project`,
    url: canonical,
    name: project.name,
    headline: `${project.name} — ${project.industry} case study`,
    description: project.description || project.summary,
    ...(project.industry ? { about: project.industry } : {}),
    ...(project.image ? { image: [project.image.src] } : {}),
    ...(project.verifiedTechnologies.length > 0
      ? { keywords: project.verifiedTechnologies.join(", ") }
      : {}),
    creator: { "@type": "Organization", name: BRAND.name, url: SITE_URL },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Projects", item: `${SITE_URL}/projects/` },
      { "@type": "ListItem", position: 3, name: project.name, item: canonical },
    ],
  };

  return (
    <>
      <JsonLd schemas={[projectSchema, breadcrumbSchema]} />
      <ProjectDetail project={project} />
    </>
  );
}
