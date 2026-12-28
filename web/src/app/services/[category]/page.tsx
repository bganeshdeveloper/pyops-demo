import Link from "next/link";
import { notFound } from "next/navigation";
import WebsiteDevelopment from "@/components/WebsiteDevelopment";
import FrontendDevelopment from "@/components/FrontendDevelopment";
import SoftwareEnterprise from "@/components/SoftwareEnterprise";
import SeoDigitalMarketing from "@/components/SeoDigitalMarketing";
import AiAutomation from "@/components/AiAutomation";
import EcommerceAutomation from "@/components/EcommerceAutomation";
import UiUxDesign from "@/components/UiUxDesign";
import WordPressDevelopment from "@/components/WordPressDevelopment";
import DevOpsCloud from "@/components/DevOpsCloud";
import GameDevelopment from "@/components/GameDevelopment";
import MobileAppDevelopment from "@/components/MobileAppDevelopment";
import BackendDevelopment from "@/components/BackendDevelopment";
import ServiceCards from "@/components/ServiceCards";
import ServiceDetailSections from "@/components/ServiceDetailSections";
import { Cta, PageHero } from "@/components/ui";
import { getServices } from "@/lib/content";
import { meta } from "@/lib/seo";

type P = { params: Promise<{ category: string }> };
const find = async (p: P) => { const { category } = await p.params; return (await getServices()).find((c) => c.slug === category); };
export async function generateMetadata(p: P) {
  const c = await find(p);
  return c ? meta(`/services/${c.slug}`, `${c.name} Services`, c.intro) : {};
}
export default async function Page(p: P) {
  const c = await find(p);
  if (!c) notFound();
  if (c.slug === "software-enterprise") return <SoftwareEnterprise category={c}/>;
  if (c.slug === "seo-digital-marketing") return <SeoDigitalMarketing category={c}/>;
  if (c.slug === "ai-automation") return <AiAutomation category={c}/>;
  if (c.slug === "ecommerce-automation") return <EcommerceAutomation category={c}/>;
  if (c.slug === "ui-ux-design") return <UiUxDesign category={c}/>;
  if (c.slug === "wordpress-development") return <WordPressDevelopment category={c}/>;
  if (c.slug === "devops-cloud") return <DevOpsCloud category={c}/>;
  if (c.slug === "game-development") return <GameDevelopment category={c}/>;
  if (c.slug === "mobile-app-development") return <MobileAppDevelopment category={c}/>;
  if (c.slug === "backend-development") return <BackendDevelopment category={c}/>;
  if (c.slug === "frontend-development") return <FrontendDevelopment category={c}/>;
  if (c.slug === "website-development") return <><WebsiteDevelopment category={c}/><Cta/></>;
  return (
    <>
      <PageHero title={c.name} intro={c.intro} crumbs={[["Services", "/services"], [c.name, `/services/${c.slug}`]]}>
        <Link href={`/quote?service=${encodeURIComponent(c.name)}`} className="btn-primary">Enquire about {c.name}</Link>
      </PageHero>
      <ServiceCards category={c}/>
      <ServiceDetailSections category={c} service={c.name}/>
      <Cta />
    </>
  );
}
