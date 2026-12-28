import WebClientTestimonial from "@/components/WebClientTestimonial";
import ServiceSearch from "@/components/ServiceSearch";
import { Cta, PageHero } from "@/components/ui";
import { getServices } from "@/lib/content";
import { meta } from "@/lib/seo";

export const generateMetadata = () => meta("/services", "Services", "Web, frontend, backend, mobile, game, cloud, WordPress, design, automation, AI, SEO and enterprise software services.");

export default async function Services() {
  const cats = await getServices();
  return (
    <>
      <PageHero title="Services" intro="Everything needed to build, launch, manage and scale a digital product." crumbs={[["Services", "/services"]]} />
      <ServiceSearch cats={cats} />
      <WebClientTestimonial contactHref="/contact"/>
      <Cta />
    </>
  );
}
