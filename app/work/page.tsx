import { WorkPage } from "@/components/work/WorkPage";
import { routeMetadata } from "@/components/content/RoutePage";
import { JsonLd } from "@/components/seo/JsonLd";
import { requirePublishedPage } from "@/lib/content/registry";
import { pageSchemas } from "@/lib/seo/schema";
import { fetchProjectsLive } from "@/sanity/lib/projects";

export const generateMetadata = () => routeMetadata("/work/");

export default async function Page() {
  const page = requirePublishedPage("/work/");
  const projects = await fetchProjectsLive();

  return (
    <>
      <JsonLd schemas={pageSchemas(page)} />
      <WorkPage page={page} projects={projects} />
    </>
  );
}
