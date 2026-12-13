import { LocationsPage } from "@/components/locations/LocationsPage";
import { routeMetadata } from "@/components/content/RoutePage";
import { JsonLd } from "@/components/seo/JsonLd";
import { requirePublishedPage } from "@/lib/content/registry";
import { pageSchemas } from "@/lib/seo/schema";

export const generateMetadata = () => routeMetadata("/locations/");

export default function Page() {
  const page = requirePublishedPage("/locations/");
  return (
    <>
      <JsonLd schemas={pageSchemas(page)} />
      <LocationsPage page={page} />
    </>
  );
}
