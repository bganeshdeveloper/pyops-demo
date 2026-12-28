import { Cta, PageHero } from "@/components/ui";
import { Cards } from "@/components/Cards";
import { getProjects } from "@/lib/content";
import { meta } from "@/lib/seo";

export const generateMetadata = () => meta("/portfolio", "Our Projects", "Completed work from PyOps Tech Solutions.");

export default async function Page() {
  const items = await getProjects();
  return (
    <>
      <PageHero title="Our Projects" intro="Completed work from PyOps Tech Solutions." crumbs={[["Our Projects", "/portfolio"]]} />
      <div className="wrap section">{items.length ? <Cards base="/portfolio" items={items} cta="View Project" /> : <p className="card text-muted">Nothing has been published yet. Please check back soon.</p>}</div>
      <Cta />
    </>
  );
}
