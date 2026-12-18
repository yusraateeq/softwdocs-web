import { LocationsPage } from "@/components/locations/LocationsPage";
import { routeMetadata } from "@/components/content/RoutePage";
import { JsonLd } from "@/components/seo/JsonLd";
import { pagesByCategory, requirePublishedPage } from "@/lib/content/registry";
import { SITE_URL } from "@/lib/constants";
import { pageSchemas } from "@/lib/seo/schema";

export const generateMetadata = () => routeMetadata("/locations/");

export default function Page() {
  const page = requirePublishedPage("/locations/");
  const locations = [
    ...pagesByCategory("country"),
    ...pagesByCategory("country-service"),
    ...pagesByCategory("city-service"),
  ];
  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: page.h1,
    itemListElement: locations.map((location, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: location.h1,
      url: `${SITE_URL}${location.path}`,
    })),
  };

  return (
    <>
      <JsonLd schemas={[...pageSchemas(page), itemListSchema]} />
      <LocationsPage page={page} />
    </>
  );
}
