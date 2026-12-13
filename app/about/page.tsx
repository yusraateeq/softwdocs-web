import { AboutExperience } from "@/components/about/AboutExperience";
import { routeMetadata } from "@/components/content/RoutePage";
import { JsonLd } from "@/components/seo/JsonLd";
import { requirePublishedPage } from "@/lib/content/registry";
import { pageSchemas } from "@/lib/seo/schema";

export const generateMetadata = () => routeMetadata("/about/");

export default function Page() {
  const page = requirePublishedPage("/about/");
  return (
    <>
      <JsonLd schemas={pageSchemas(page)} />
      <AboutExperience page={page} />
    </>
  );
}
