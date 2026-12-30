import Image from "next/image";
import { notFound } from "next/navigation";
import { Cta, JsonLd, PageHero } from "@/components/ui";
import { getPortfolioEntries } from "@/lib/content";
import { meta } from "@/lib/seo";
import { site } from "@/lib/site";

type P = { params: Promise<{ slug: string }> };
const find = async (p: P) => { const { slug } = await p.params; return (await getPortfolioEntries()).find((x) => x.slug === slug); };
export async function generateMetadata(p: P) {
  const e = await find(p);
  return e ? meta(`/portfolio/${e.slug}`, e.seo_title || e.title, e.seo_description || e.summary) : {};
}
export default async function Page(p: P) {
  const e = await find(p);
  if (!e) notFound();
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "CreativeWork", headline: e.title, name: e.title, description: e.summary, datePublished: e.created_at, dateModified: e.updated_at, url: `${site.url}/portfolio/${e.slug}`, author: { "@type": e.author ? "Person" : "Organization", name: e.author || site.name }, ...(e.image && { image: site.url + e.image }) }} />
      <PageHero title={e.title} intro={e.summary} crumbs={[["Our Projects", "/portfolio"], [e.title, `/portfolio/${e.slug}`]]} />
      <article className="wrap section max-w-3xl">
        {e.image && <Image src={e.image} alt={`Screenshot or cover for ${e.title}`} width={960} height={600} className="mb-8 w-full rounded-xl" priority />}
        {e.tags && <p className="text-sm font-semibold text-cobalt">{e.tags}</p>}
        <div className="mt-4 whitespace-pre-line leading-relaxed">{e.body}</div>
        {e.url && /^https?:\/\//.test(e.url) && <a className="btn-primary mt-8" href={e.url} target="_blank" rel="noopener noreferrer">Visit live project</a>}
      </article>
      <Cta />
    </>
  );
}
