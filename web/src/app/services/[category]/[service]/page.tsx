import Link from "next/link";
import { notFound } from "next/navigation";
import ServiceCards, { categoryServiceCards } from "@/components/ServiceCards";
import ServiceDetailSections from "@/components/ServiceDetailSections";
import ServiceEngagement from "@/components/ServiceEngagement";
import WebsiteSubServiceHero, { hasDesignedSubServiceHero } from "@/components/WebsiteSubServiceHero";
import ReferenceSubServiceHero, { getReferenceSubServiceHero } from "@/components/ReferenceSubServiceHero";
import { JsonLd, PageHero } from "@/components/ui";
import { getServices } from "@/lib/content";
import { meta } from "@/lib/seo";
import { site } from "@/lib/site";

type P = { params: Promise<{ category: string; service: string }> };
async function find(p: P) {
  const { category, service } = await p.params;
  const c = (await getServices()).find((x) => x.slug === category);
  const s = c?.services.find((x) => x.slug === service);
  return c && s ? { c, s, path: `/services/${category}/${service}` } : null;
}
export async function generateMetadata(p: P) {
  const f = await find(p);
  return f ? meta(f.path, f.s.seo_title || f.s.name, f.s.seo_description || f.s.summary) : {};
}
export default async function Page(p: P) {
  const f = await find(p);
  if (!f) notFound();
  const { c, s, path } = f;
  const referenceHero = getReferenceSubServiceHero(path);
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", name: s.name, description: s.summary, url: site.url + path, serviceType: c.name, provider: { "@type": "Organization", name: site.name, url: site.url } }} />
      {referenceHero ? <ReferenceSubServiceHero category={c} service={s} path={path} design={referenceHero}/> : hasDesignedSubServiceHero(c.slug,s.slug) ? <WebsiteSubServiceHero category={c} service={s} path={path}/> : <PageHero title={s.name} intro={s.summary} crumbs={[["Services", "/services"], [c.name, `/services/${c.slug}`], [s.name, path]]}>
        <Link href={`/quote?service=${encodeURIComponent(s.name)}`} className="btn-primary">Enquire about this service</Link>
      </PageHero>}
      {s.body && <div className="wrap section">
        <div className="max-w-4xl">
          <div className="whitespace-pre-line leading-relaxed text-muted">{s.body}</div>
        </div>
      </div>}
      <ServiceEngagement category={c}/>
      <ServiceDetailSections category={c} service={s.name} summary={s.summary} cards={<ServiceCards category={c} related cards={categoryServiceCards(c,c.services.filter(x=>x.slug!==s.slug).slice(0,6))}/>}/>
    </>
  );
}
