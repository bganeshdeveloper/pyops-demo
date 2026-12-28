import type { Category } from "@/lib/content";
import ServiceUseCasePanels, { defaultUseCasePanels } from "./ServiceUseCasePanels";
import ServiceIndustryShowcase from "./ServiceIndustryShowcase";
import WebClientTestimonial from "./WebClientTestimonial";
import WebContact from "./WebContact";
import WebTechStack from "./WebTechStack";
import WebDevelopmentProcess from "./WebDevelopmentProcess";
import { groupServiceTools } from "./ServiceSectionHelpers";
import { TechnologyLogo } from "./TechnologyLogo";
import * as FrontendDevelopment from "./FrontendDevelopment";
import * as BackendDevelopment from "./BackendDevelopment";
import * as MobileAppDevelopment from "./MobileAppDevelopment";
import * as GameDevelopment from "./GameDevelopment";
import * as DevOpsCloud from "./DevOpsCloud";
import * as WordPressDevelopment from "./WordPressDevelopment";
import * as UiUxDesign from "./UiUxDesign";
import * as EcommerceAutomation from "./EcommerceAutomation";
import * as AiAutomation from "./AiAutomation";
import * as SeoDigitalMarketing from "./SeoDigitalMarketing";
import * as SoftwareEnterprise from "./SoftwareEnterprise";

const registry = {
  "frontend-development": FrontendDevelopment,
  "backend-development": BackendDevelopment,
  "mobile-app-development": MobileAppDevelopment,
  "game-development": GameDevelopment,
  "devops-cloud": DevOpsCloud,
  "wordpress-development": WordPressDevelopment,
  "ui-ux-design": UiUxDesign,
  "ecommerce-automation": EcommerceAutomation,
  "ai-automation": AiAutomation,
  "seo-digital-marketing": SeoDigitalMarketing,
  "software-enterprise": SoftwareEnterprise,
};
type ModuleSlug = keyof typeof registry;

export default function ServiceDetailSections({category,service}:{category:Category;service:string}) {
  const module = registry[category.slug as ModuleSlug];
  const groups = module?.getStackGroups(category) ?? (category.slug === "website-development" ? undefined : groupServiceTools(category.stack.map(name=>({name,visual:<TechnologyLogo name={name}/>})),[{title:"Technologies",icon:"code",tone:"purple",start:0,end:category.stack.length}]));
  const steps = module?.getProcessSteps();
  const panels = module?.getUseCasePanels(category) ?? defaultUseCasePanels(category);
  const scope = category.slug === "ai-automation" ? "aia-page" : category.slug === "ecommerce-automation" ? "eca-page" : category.slug === "seo-digital-marketing" ? "sdm-page" : "";
  return <div className={scope}><WebTechStack service={service} groups={groups}/><WebDevelopmentProcess service={service} steps={steps}/><ServiceUseCasePanels panels={panels}/><ServiceIndustryShowcase category={category} service={service} panels={panels}/><WebClientTestimonial/><WebContact service={service}/></div>;
}
