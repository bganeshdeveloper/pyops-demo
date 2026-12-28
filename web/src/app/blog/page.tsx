import { Cta, PageHero } from "@/components/ui";
import { Cards } from "@/components/Cards";
import { getPosts } from "@/lib/content";
import { meta } from "@/lib/seo";

export const generateMetadata = () => meta("/blog", "Insights", "Articles on software, cloud, design and search.");

export default async function Page() {
  const items = await getPosts();
  return (
    <>
      <PageHero title="Insights" intro="Articles on software, cloud, design and search." crumbs={[["Insights", "/blog"]]} />
      <div className="wrap section">{items.length ? <Cards base="/blog" items={items} cta="Read article" /> : <p className="card text-muted">Nothing has been published yet. Please check back soon.</p>}</div>
      <Cta />
    </>
  );
}
