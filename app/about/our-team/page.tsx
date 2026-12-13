import { TeamPage } from "@/components/about/TeamPage";
import { routeMetadata } from "@/components/content/RoutePage";
import { JsonLd } from "@/components/seo/JsonLd";
import { requirePublishedPage } from "@/lib/content/registry";
import { pageSchemas } from "@/lib/seo/schema";

export const generateMetadata = () => routeMetadata("/about/our-team/");

export default function Page() {
  const page = requirePublishedPage("/about/our-team/");
  return (
    <>
      <JsonLd schemas={pageSchemas(page)} />
      <TeamPage page={page} />
    </>
  );
}
