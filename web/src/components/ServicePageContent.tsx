import type { ReactNode } from "react";
import type { Category } from "@/lib/content";
import ServiceUseCasePanels, { type UseCasePanel } from "./ServiceUseCasePanels";
import ServiceIndustryShowcase from "./ServiceIndustryShowcase";
import WebDevelopmentProcess, { type ProcessStep } from "./WebDevelopmentProcess";
import WebTechStack, { type StackGroup } from "./WebTechStack";
import WhyPyOps from "./WhyPyOps";
import WebClientTestimonial from "./WebClientTestimonial";
import WebContact from "./WebContact";
import ServicePageFaq from "./ServicePageFaq";
import { Cta } from "./ui";

type Props = {
  category: Category;
  service?: string;
  cards: ReactNode;
  panels: UseCasePanel[];
  groups?: StackGroup[];
  steps?: ProcessStep[];
  faq?: ReactNode;
  upperClassName?: string;
  lowerClassName?: string;
  websiteReference?: boolean;
};

function Scoped({className,children}: {className?:string;children:ReactNode}) {
  return className ? <div className={className}>{children}</div> : <>{children}</>;
}

// Website Development is the master sequence for every service and sub-service.
// Each caller supplies its own cards, use cases, stack, process and FAQ content.
// Hero, existing overview and sub-service engagement remain before this flow.
export default function ServicePageContent({
  category, service = category.name, cards, panels, groups, steps, faq,
  upperClassName, lowerClassName, websiteReference = false,
}: Props) {
  return <>
    <Scoped className={upperClassName}>
      {cards}
      <ServiceUseCasePanels panels={panels}/>
      <ServiceIndustryShowcase category={category} service={service} panels={panels}/>
      <WebDevelopmentProcess service={websiteReference ? undefined : service} steps={steps}/>
      <WebTechStack service={websiteReference ? undefined : service} groups={groups}/>
    </Scoped>
    <WhyPyOps/>
    <Scoped className={lowerClassName}>
      <WebClientTestimonial/>
      <WebContact service={service}/>
      {faq ?? <ServicePageFaq service={service} categoryName={category.name}/>}
    </Scoped>
    <Cta/>
  </>;
}
