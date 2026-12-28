import type { Category } from "@/lib/content";
import type { UseCasePanel } from "./ServiceUseCasePanels";
import WebIndustrySolutions from "./WebIndustrySolutions";

export default function ServiceIndustryShowcase({category,service=category.name,panels}: {category:Category;service?:string;panels:UseCasePanel[]}) {
  const industryNames=panels.find(p=>p.title==="Industries")?.tiles.map(tile=>tile.label) ?? [];
  return <WebIndustrySolutions key={category.slug} service={service} categorySlug={category.slug} industryNames={industryNames}/>;
}
