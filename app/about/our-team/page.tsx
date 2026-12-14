import { TeamPage } from "@/components/about/TeamPage";
import { routeMetadata } from "@/components/content/RoutePage";
import { JsonLd } from "@/components/seo/JsonLd";
import { requirePublishedPage } from "@/lib/content/registry";
import { pageSchemas } from "@/lib/seo/schema";

export const generateMetadata = () => routeMetadata("/about/our-team/");

export default function Page() {
  const page = requirePublishedPage("/about/our-team/");
  // The editorial redesign no longer renders FAQ copy, so FAQPage structured
  // data would describe content that is not visible on the page.
  const schemas = pageSchemas(page).filter(
    (schema) => (schema as { "@type"?: string })["@type"] !== "FAQPage"
  );
  return (
    <>
      <JsonLd schemas={schemas} />
      <TeamPage members={page.team ?? []} />
    </>
  );
}
