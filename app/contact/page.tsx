import { ContactPage } from "@/components/contact/ContactPage";
import { routeMetadata } from "@/components/content/RoutePage";
import { JsonLd } from "@/components/seo/JsonLd";
import { requirePublishedPage } from "@/lib/content/registry";
import { pageSchemas } from "@/lib/seo/schema";

export const generateMetadata = () => routeMetadata("/contact/");

export default function Page() {
  const page = requirePublishedPage("/contact/");
  return (
    <>
      <JsonLd schemas={pageSchemas(page)} />
      <ContactPage page={page} />
    </>
  );
}
