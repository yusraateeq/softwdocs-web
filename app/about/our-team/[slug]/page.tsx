import { notFound } from "next/navigation";
import { TeamProfilePage } from "@/components/about/TeamProfilePage";
import { JsonLd } from "@/components/seo/JsonLd";
import { PUBLISHED_PATHS, requirePublishedPage } from "@/lib/content/registry";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { pageSchemas } from "@/lib/seo/schema";

export function generateStaticParams() {
  return [
    { slug: "yusra-ateeq" },
    { slug: "syed-mujtaba-abbas" },
  ];
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const path = `/about/our-team/${slug}/`;
  if (!PUBLISHED_PATHS.has(path)) return {};
  return buildPageMetadata(requirePublishedPage(path));
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const path = `/about/our-team/${slug}/`;
  if (!PUBLISHED_PATHS.has(path)) notFound();
  const page = requirePublishedPage(path);
  if (!page.person) notFound();
  return (
    <>
      <JsonLd schemas={pageSchemas(page)} />
      <TeamProfilePage page={page} member={page.person} />
    </>
  );
}

