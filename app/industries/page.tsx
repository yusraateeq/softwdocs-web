import { IndustriesPage } from "@/components/industries/IndustriesPage";
import { routeMetadata } from "@/components/content/RoutePage";
import { JsonLd } from "@/components/seo/JsonLd";
import { requirePublishedPage } from "@/lib/content/registry";
import { pageSchemas } from "@/lib/seo/schema";

export const generateMetadata = () => routeMetadata("/industries/");

export default function Page() {
  const page = requirePublishedPage("/industries/");
  return (
    <>
      <JsonLd schemas={pageSchemas(page)} />
      <IndustriesPage page={page} />
    </>
  );
}
