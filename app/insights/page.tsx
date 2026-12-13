import { InsightsPage } from "@/components/insights/InsightsPage";
import { routeMetadata } from "@/components/content/RoutePage";
import { JsonLd } from "@/components/seo/JsonLd";
import { requirePublishedPage } from "@/lib/content/registry";
import { pageSchemas } from "@/lib/seo/schema";

export const generateMetadata = () => routeMetadata("/insights/");

export default function Page() {
  const page = requirePublishedPage("/insights/");
  return (
    <>
      <JsonLd schemas={pageSchemas(page)} />
      <InsightsPage page={page} />
    </>
  );
}
