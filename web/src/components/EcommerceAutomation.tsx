import Link from "next/link";
import { Icon } from "./Icon";
import { JsonLd } from "./ui";
import WhyPyOps from "./WhyPyOps";
import ServiceUseCasePanels, { industryPanel, PanelIcon, type UseCasePanel } from "./ServiceUseCasePanels";
import ServiceCards, { categoryServiceCards, serviceCardTone } from "./ServiceCards";
import ServiceIndustryShowcase from "./ServiceIndustryShowcase";
import WebClientTestimonial from "./WebClientTestimonial";
import WebContact from "./WebContact";
import WebTechStack from "./WebTechStack";
import WebDevelopmentProcess from "./WebDevelopmentProcess";
import { groupServiceTools, serviceProcess } from "./ServiceSectionHelpers";
import { site } from "@/lib/site";
import type { Category } from "@/lib/content";

const technologies = [
  ["Shopify","shopify","custom-e-commerce-platforms"],["WooCommerce","woocommerce","custom-e-commerce-platforms"],["Magento","magento","custom-e-commerce-platforms"],["BigCommerce","bigcommerce","custom-e-commerce-platforms"],["Amazon","amazon",""],["Flipkart","flipkart",""],["Razorpay","razorpay","payment-gateway-integration"],["PayPal","paypal","payment-gateway-integration"],["HubSpot","hubspot","crm-development"],["Zoho","zoho","crm-development"],["Zapier","zapier","workflow-automation"],
] as const;
const benefits = [["bolt","Business Automation"],["chart","Higher Conversions"],["clock","Save Time & Cost"],["stack","Multi-Channel Integration"],["shield","Scalable & Reliable"]];
const services = [
  {icon:"cart",title:"E-commerce Store Setup",description:"Build and configure online stores for your business.",slug:"custom-e-commerce-platforms"},
  {icon:"settings",title:"Workflow Automation",description:"Automate orders, inventory, shipping, invoices and reports.",slug:"workflow-automation"},
  {icon:"puzzle",title:"Marketplace Integration",description:"Connect with Amazon, Flipkart and other marketplaces."},
  {icon:"network",title:"API Integration & Sync",description:"Seamless integration with ERP, CRM, payment and logistics systems.",slug:"erp-solutions"},
  {icon:"clipboard",title:"Order & Inventory Management",description:"Real-time tracking, stock sync and low-stock alerts.",slug:"order-management-systems"},
  {icon:"megaphone",title:"Marketing Automation",description:"Automated emails, campaigns, abandoned cart and customer engagement."},
  {icon:"people",title:"Customer Automation (CRM)",description:"Manage customers, leads and post-purchase workflows.",slug:"crm-development"},
  {icon:"chart",title:"Analytics & Reporting",description:"Track sales, performance and business insights automatically."},
];
const processSteps = [
  ["search","Analyze","Understand your business model & requirements."],
  ["clipboard","Plan","Define automation workflows & integrations."],
  ["settings","Configure","Set up store, tools and integrations."],
  ["code","Automate","Implement workflows and business rules."],
  ["shield","Test","Validate, track & optimize performance."],
  ["rocket","Launch & Support","Go live and provide agreed automation support."],
];
const types = [["cart","Auto Order Processing","order-management-systems"],["cube","Inventory Sync","inventory-management-systems"],["truck","Shipping Automation","workflow-automation"],["mail","Abandoned Cart Recovery",""],["gift","Loyalty & Rewards","customer-management-systems"],["news","Auto Invoicing","invoice-and-billing-systems"]];
const industries = [["store","Retail"],["shirt","Fashion"],["monitor","Electronics"],["basket","Grocery"],["beauty","Health & Beauty"],["sofa","Home & Furniture"]];
const faqs = [
  ["What e-commerce platforms do you support?","We work with platforms including Shopify, WooCommerce, Magento and BigCommerce depending on your requirements, integrations and available APIs."],
  ["Can you automate my existing online store?","Yes. We can assess your existing store and automate suitable processes such as order handling, stock synchronization, billing and customer workflows."],
  ["Do you integrate with marketplaces like Amazon or Flipkart?","We can plan marketplace integrations where the relevant seller accounts, API permissions and platform capabilities allow them."],
  ["Will you provide ongoing support and maintenance?","We can arrange ongoing support for automation monitoring, issue resolution, integration changes and improvements under an agreed plan."],
];
const paths:Record<string,string> = {
  clock:"M12 3a9 9 0 100 18 9 9 0 000-18zM12 6v6l5 3",
  puzzle:"M4 4h5a3 3 0 116 0h5v5a3 3 0 110 6v5h-5a3 3 0 11-6 0H4v-5a3 3 0 100-6z",
  network:"M6 12l12-6M6 12l12 6M6 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM18 3a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM18 15a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
  megaphone:"M3 9h4l12-5v16L7 15H3zM7 15l2 6h3l-2-5M22 9v6",
  mail:"M3 5h18v14H3zM3 6l9 7 9-7",
  gift:"M3 8h18v4H3zm2 4h14v9H5zM12 8v13M12 8C6 8 5 2 9 3c2 0 3 5 3 5s1-5 3-5c4-1 3 5-3 5z",
  shirt:"M3 6l5-3c1 3 7 3 8 0l5 3-3 6-2-1v10H8V11l-2 1z",
  basket:"M3 9h18l-3 12H6zM7 9l4-6m6 6-4-6M9 12v5m6-5v5",
  beauty:"M3 11h7v10H3zM5 7h3v4m-2-4V4h4M14 9h7v12h-7zM16 5h3v4",
  sofa:"M4 13V8a3 3 0 013-3h10a3 3 0 013 3v5M4 13a2 2 0 00-2 2v5h20v-5a2 2 0 00-2-2h-2v3H6v-3zM5 20v2m14-2v2",

  person:"M12 3a4 4 0 100 8 4 4 0 000-8zM4 21v-3a8 8 0 0116 0v3z",
  target:"M12 3a9 9 0 109 9M12 7a5 5 0 105 5m-5 0 8-8m-4 0h4v4",
  wireframe:"M3 4h18v16H3zM3 4l18 16M21 4L3 20",
  bulb:"M9 19h6m-5 3h4M8 15c0-2-3-3-3-7a7 7 0 0114 0c0 4-3 5-3 7l-1 2H9z",
  play:"M12 2a10 10 0 100 20 10 10 0 000-20zM10 7l7 5-7 5z",
  grid:"M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z",
  crown:"M3 6l5 5 4-7 4 7 5-5-2 13H5z",
  bank:"M2 8l10-6 10 6zM4 21h16M6 10v8m6-8v8m6-8v8",
  bezier:"M3 19c0-10 18-10 18 0M6 4h12M3 17h4v4H3zm14 0h4v4h-4zM4 2h4v4H4zm12 0h4v4h-4zM10 2h4v4h-4z",

  settings:"M11 2h2l1 3 3 1 3-1 2 2-1 3 1 2-1 2 1 3-2 2-3-1-3 1-1 3h-2l-1-3-3-1-3 1-2-2 1-3-1-2 1-2-1-3 2-2 3 1 3-1zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z",
  monitor:"M3 4h18v13H3zM8 21h8m-4-4v4",
  responsive:"M2 4h17v12H2zM6 20h8m-4-4v4M16 10h6v12h-6zM18 19h2",
  brush:"M4 17c-3 1-2 5-2 5s5 0 6-3l12-12-3-3L5 16zM15 6l3 3",
  plug:"M6 7h12v5a6 6 0 01-12 0zm3 0V2m6 5V2m-3 16v4",
  gauge:"M3 19a9 9 0 1118 0M12 15l5-5M5 13l2 1m5-7v2m5-1-1 2",
  refresh:"M20 11a8 8 0 00-14-5L3 9m0-5v5h5m-4 4a8 8 0 0014 5l3-3m0 5v-5h-5",
  clipboard:"M8 4H5v17h14V4h-3M9 2h6v5H9zM8 11h8m-8 4h8m-8 3h5",
  message:"M21 11a9 9 0 01-9 9 9 9 0 01-4-.9L3 21l1.5-5A9 9 0 1121 11zM8 11h.01m4 0h.01m4 0h.01",
  palette:"M12 3a9 9 0 100 18h2a2 2 0 001-4 2 2 0 011-4h2a3 3 0 003-3c0-4-4-7-9-7zM7 9h.01m5-2h.01m5 3h.01M7 14h.01",
  news:"M4 4h16v16H4zM7 7h4v4H7zM14 7h3m-3 4h3M7 14h10m-10 3h10",
  folder:"M3 6h7l2 3h9v11H3z",
  store:"M3 9l2-5h14l2 5M3 9a3 3 0 006 0 3 3 0 006 0 3 3 0 006 0M5 12v9h14v-9M9 21v-6h6v6",
  "heart-hand":"M12 21C8 18 3 13 3 8a5 5 0 019-2 5 5 0 019 2c0 5-5 10-9 13zM8 15l4 4 4-4",
};
function CommerceIcon({name}:{name:string}) {return paths[name]?<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]}/></svg>:<Icon name={name}/>;}
function CommerceLogo({name}:{name:string}) {
  if(["amazon","flipkart","hubspot","zoho","zapier"].includes(name)) return <span className={`technology-logo eca-logo-sprite eca-logo-${name}`} aria-hidden="true"/>;
  return <img className="technology-logo" src={`/technology-icons/ecommerce/${name}.svg`} width={36} height={36} alt="" aria-hidden="true" decoding="async"/>;
}
function Heading({label,title,id}:{label:string;title:string;id:string}) {return <header className="fd-heading"><p className="fd-label">{label}</p><h2 id={id}>{title}</h2></header>;}
export function getStackGroups(category:Category) {
  const quote=(name:string)=>`/quote?service=${encodeURIComponent(name)}`;
  const existing=new Set(category.services.map(s=>s.slug));
  const destination=(slug:string|undefined,name:string)=>slug&&existing.has(slug)?`/services/${category.slug}/${slug}`:quote(name);
  return groupServiceTools(technologies.map(([name,icon,slug])=>({name,href:destination(slug,`${name} E-commerce Automation`),visual:<CommerceLogo name={icon}/>})),[{"title":"Stores & Marketplaces","icon":"cart","tone":"purple","start":0,"end":6},{"title":"Payment Platforms","icon":"shield","tone":"blue","start":6,"end":8},{"title":"CRM & Automation","icon":"infinity","tone":"teal","start":8,"end":11}]);
}
export function getProcessSteps() {return serviceProcess(processSteps,name=><CommerceIcon name={name}/>);}

export function getUseCasePanels(category:Category):UseCasePanel[] {
  const quote=(name:string)=>`/quote?service=${encodeURIComponent(name)}`;
  const existing=new Set(category.services.map(s=>s.slug));
  const destination=(slug:string|undefined,name:string)=>slug&&existing.has(slug)?`/services/${category.slug}/${slug}`:quote(name);
  return [{title:"E-commerce",accent:"Use Cases",description:"Automate store operations and connect your business workflows.",icon:<PanelIcon name="cart"/>,tiles:types.map(([icon,label,slug])=>({label,href:destination(slug,label),icon:<CommerceIcon name={icon}/>}))},
    industryPanel(industries.map(([icon,label])=>({label,href:"/industries",icon:<CommerceIcon name={icon}/>})))];
}

export default function EcommerceAutomation({category}:{category:Category}) {
  const path=`/services/${category.slug}`;
  const quote=(name:string)=>`/quote?service=${encodeURIComponent(name)}`;
  const existing=new Set(category.services.map(s=>s.slug));
  const destination=(slug:string|undefined,name:string)=>slug&&existing.has(slug)?`${path}/${slug}`:quote(name);
  const visible=new Set<string>([...services.flatMap(s=>s.slug?[s.slug]:[]),...types.map(([, ,slug])=>slug),...technologies.map(([, ,slug])=>slug)]);
  const extraServices=category.services.filter(s=>!visible.has(s.slug));
  return <>
    <JsonLd data={{"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[["Home","/"],["Services","/services"],[category.name,path]].map(([name,url],i)=>({"@type":"ListItem",position:i+1,name,item:site.url+url}))}}/>
    <div className="fd-page bd-page eca-page">
      <section className="fd-hero" aria-labelledby="eca-title"><div className="wrap fd-wrap">
        <nav className="fd-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">›</span><Link href="/services">Services</Link><span aria-hidden="true">›</span><span aria-current="page">{category.name}</span></nav>
        <div className="fd-hero-grid"><div className="fd-hero-copy"><p className="fd-label">Service</p><h1 id="eca-title">E-commerce <span>Automation</span></h1><p>Automate and scale your online business with smart e-commerce solutions that save time, reduce costs and boost revenue.</p><div className="fd-actions"><Link href={quote(category.name)} className="fd-primary">Get Started <span aria-hidden="true">→</span></Link><Link className="fd-secondary" href={`/contact?service=${encodeURIComponent(category.name)}`}><CommerceIcon name="message"/>Talk to Our Experts</Link></div></div><div className="eca-art eca-hero-art" aria-hidden="true"/></div>
        <ul className="fd-benefits" aria-label="E-commerce automation benefits">{benefits.map(([icon,label])=><li key={label}><CommerceIcon name={icon}/><span>{label}</span></li>)}</ul>
      </div></section>
      <section className="fd-overview" aria-labelledby="eca-overview-title"><div className="wrap fd-wrap fd-overview-grid"><div className="eca-art eca-overview-art" aria-hidden="true"/><div className="fd-overview-copy"><p className="fd-label">Overview</p><h2 id="eca-overview-title">Smart Automation for <span className="eca-gradient">Modern E-commerce</span></h2><p>We build and integrate automation solutions for e-commerce businesses to streamline operations, manage sales, inventory, orders and customer journeys across multiple platforms.</p><ul>{["Automate end-to-end e-commerce workflows","Integrate with popular stores, marketplaces and business tools","Improve efficiency, accuracy and customer experience"].map(item=><li key={item}><span aria-hidden="true">✓</span>{item}</li>)}</ul></div></div></section>
      <ServiceCards category={category} cards={[
        ...services.map((s, index)=>({title:s.title, description:s.description, href:destination(s.slug,s.title), icon:<CommerceIcon name={s.icon}/>, tone:serviceCardTone(s.icon,index)})),
        ...categoryServiceCards(category,extraServices),
      ]}/>
      <WebTechStack service={category.name} groups={getStackGroups(category)}/>
      <WebDevelopmentProcess service={category.name} steps={getProcessSteps()}/>
      <ServiceUseCasePanels panels={getUseCasePanels(category)}/>
      <ServiceIndustryShowcase category={category} panels={getUseCasePanels(category)}/>
    </div>
    <WhyPyOps/>
    <div className="fd-page bd-page bd-lower eca-page">
      <WebClientTestimonial/>
      <WebContact service={category.name}/>
      <section className="bd-questions" aria-labelledby="eca-faq-title"><div className="wrap fd-wrap bd-faq-layout">
        <div className="bd-faq-copy"><p className="fd-label">Frequently Asked Questions</p><h2 id="eca-faq-title">FAQs</h2><p>Find quick answers to common questions about our e-commerce automation services.</p></div>
        <div className="bd-faq-list">{faqs.map(([q,a])=><details key={q} name="ecommerce-faq"><summary><span>{q}</span><span className="bd-plus" aria-hidden="true"/></summary><p>{a}</p></details>)}</div>
        <aside className="bd-consult"><div><CommerceIcon name="cart"/><h2>Let’s Automate Your E-commerce Business</h2></div><p>Share your requirements and get a custom automation solution today.</p><Link href={quote(category.name)}>Get a Free Consultation <span aria-hidden="true">→</span></Link></aside>
      </div></section>
    </div>
  </>;
}
