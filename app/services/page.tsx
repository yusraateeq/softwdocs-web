import { ServicesPage } from "@/components/services/ServicesPage";
import { routeMetadata } from "@/components/content/RoutePage";
import { JsonLd } from "@/components/seo/JsonLd";
import { pagesByCategory, requirePublishedPage } from "@/lib/content/registry";
import { SITE_URL } from "@/lib/constants";
import { pageSchemas } from "@/lib/seo/schema";

export const generateMetadata = () => routeMetadata("/services/");

export default function Page() {
  const page = requirePublishedPage("/services/");
  const services = pagesByCategory("service");
  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: page.h1,
    itemListElement: services.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: service.h1,
      url: `${SITE_URL}${service.path}`,
    })),
  };

  return (
    <>
      <JsonLd schemas={[...pageSchemas(page), itemListSchema]} />
      <ServicesPage page={page} />
    </>
  );
}
