import { Cta, PageHero } from "@/components/ui";
import { meta } from "@/lib/seo";
import LeadForm from "@/components/LeadForm";
import { getServices } from "@/lib/content";

export const generateMetadata = () => meta("/quote", "Request a Quote", "Request a project quote from PyOps Tech Solutions.");

export default async function Page() {
  const cats = await getServices();
  return (
    <>
      <PageHero title="Request a Quote" intro="Share the essentials and we can scope your project." crumbs={[["Request a Quote", "/quote"]]} />
      <div className="wrap section max-w-3xl"><LeadForm type="quote" services={cats.flatMap((c) => [c.name, ...c.services.map((s) => s.name)]).filter((v, i, a) => a.indexOf(v) === i)} /></div>
    </>
  );
}
