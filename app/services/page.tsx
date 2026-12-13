import { ServicesPage } from "@/components/services/ServicesPage";
import { routeMetadata } from "@/components/content/RoutePage";
import { JsonLd } from "@/components/seo/JsonLd";
import { requirePublishedPage } from "@/lib/content/registry";
import { pageSchemas } from "@/lib/seo/schema";

export const generateMetadata = () => routeMetadata("/services/");

export default function Page() {
  const page = requirePublishedPage("/services/");
  return (
    <>
      <JsonLd schemas={pageSchemas(page)} />
      <ServicesPage page={page} />
    </>
  );
}
