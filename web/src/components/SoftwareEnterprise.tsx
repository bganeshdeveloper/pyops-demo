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
  ["React","react","custom-software-development"],["Next.js","nextjs","custom-software-development"],["Node.js","nodejs","custom-api-development"],["Express.js","express","custom-api-development"],["Laravel","laravel","enterprise-application-development"],["Python","python","custom-software-development"],["Java","java","enterprise-application-development"],[".NET","dotnet","enterprise-application-development"],["MySQL","mysql","business-management-software"],["PostgreSQL","postgresql","business-management-software"],["MongoDB","mongodb","business-management-software"],["AWS","aws","saas-application-development"],["Azure","azure","saas-application-development"],["Docker","docker","saas-application-development"],["Kubernetes","kubernetes","saas-application-development"],
] as const;
const benefits = [["settings","Business Process Automation"],["stack","Scalable & Flexible Systems"],["shield","Secure & Compliant"],["link","Seamless Integrations"],["chart","Higher Operational Efficiency"]];
const services = [
  {icon:"stack",title:"Custom Software Development",description:"Build business-specific, scalable and secure software.",slug:"custom-software-development"},
  {icon:"people",title:"Enterprise Application Development",description:"End-to-end enterprise systems for large and growing businesses.",slug:"enterprise-application-development"},
  {icon:"settings",title:"Business Process Automation (BPA)",description:"Automate and optimize core business operations.",slug:"business-management-software"},
  {icon:"network",title:"System Integration & API Development",description:"Connect and unify multiple systems and applications.",slug:"custom-api-development"},
  {icon:"chart",title:"ERP & CRM Solutions",description:"Manage finance, sales, customers and operations in one platform.",slug:"business-management-software"},
  {icon:"database",title:"Legacy System Modernization",description:"Upgrade and transform existing applications to modern solutions."},
  {icon:"cloud",title:"Cloud-Based Enterprise Solutions",description:"Scalable, reliable and cost-effective cloud applications.",slug:"saas-application-development"},
  {icon:"headset",title:"Product Maintenance & Support",description:"Ongoing updates, monitoring and technical support."},
];
const processSteps = [
  ["search","Discover","Understand business goals, processes and requirements."],
  ["clipboard","Plan","Define solution architecture, features and roadmap."],
  ["design","Design","Create intuitive UI/UX and system design."],
  ["code","Develop","Build, integrate and configure the solution."],
  ["shield","Test","Ensure quality, security and performance."],
  ["rocket","Deploy & Support","Launch the solution and provide agreed maintenance."],
];
const types = [["building","ERP Systems","business-management-software"],["people","CRM Systems","business-management-software"],["id-card","HRMS Solutions","enterprise-application-development"],["cube","Inventory & Supply Chain","business-management-software"],["clipboard","Project Management","admin-dashboard-development"],["folder","Document Management","enterprise-application-development"]];
const industries = [["graduation","Education"],["heart","Healthcare"],["store","Retail & E-commerce"],["factory","Manufacturing"],["building","Real Estate"],["briefcase","Corporate"]];
const faqs = [
  ["What types of enterprise software do you develop?","We develop bespoke business software, enterprise applications, SaaS platforms, dashboards and management systems based on your needs."],
  ["Can you integrate with our existing systems?","Yes. We assess your existing systems, data flows and available interfaces to plan API integrations and suitable migration or compatibility work."],
  ["How do you ensure data security and compliance?","We plan security controls, access management, testing and data handling around project requirements. Specific compliance obligations and verification are agreed according to your organization and applicable standards."],
  ["Do you provide long-term maintenance and support?","We can agree on ongoing support for updates, issue resolution, monitoring and performance improvements after deployment."],
];
const paths:Record<string,string> = {
  link:"M10 13l4-4M8 15l-2 2a4 4 0 01-6-6l5-5a4 4 0 016 0m5 3 2-2a4 4 0 016 6l-5 5a4 4 0 01-6 0",
  "id-card":"M3 5h18v15H3zM8 10a2 2 0 104 0 2 2 0 00-4 0zM6 17a4 4 0 018 0m2-7h3m-3 4h3",
  design:"M3 4l16 16m1-17L4 19M3 3h3v3H3zm15 0h3v3h-3zM3 18h3v3H3zm15 0h3v3h-3z",

  cursor:"M3 2l17 12-8 1-3 7z",
  edit:"M4 3h12v7M4 3v18h16v-8M8 8h4m-4 5h3m-3 4 4-1 9-9-3-3-9 9z",

  robot:"M5 7h14a3 3 0 013 3v7a3 3 0 01-3 3H5a3 3 0 01-3-3v-7a3 3 0 013-3zM12 7V4m0 0a1.5 1.5 0 100-3 1.5 1.5 0 000 3zM7 12h.01m10 0h.01M9 16h6",
  sparkles:"M12 3l2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5zM20 2v5m-2.5-2.5h5",
  database:"M3 6c0-5 18-5 18 0s-18 5-18 0zM3 6v12c0 5 18 5 18 0V6M3 12c0 5 18 5 18 0",
  chip:"M6 6h12v12H6zM9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4M9 14l3-5 3 5m-5-2h4",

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
function EnterpriseIcon({name}:{name:string}) {return paths[name]?<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]}/></svg>:<Icon name={name}/>;}
function EnterpriseLogo({name}:{name:string}) {return <img className="technology-logo" src={`/technology-icons/enterprise/${name}.svg`} width={36} height={36} alt="" aria-hidden="true" decoding="async"/>;}
function Heading({label,title,id}:{label:string;title:string;id:string}) {return <header className="fd-heading"><p className="fd-label">{label}</p><h2 id={id}>{title}</h2></header>;}
export function getStackGroups(category:Category) {
  const quote=(name:string)=>`/quote?service=${encodeURIComponent(name)}`;
  const existing=new Set(category.services.map(s=>s.slug));
  const destination=(slug:string|undefined,name:string)=>slug&&existing.has(slug)?`/services/${category.slug}/${slug}`:quote(name);
  return groupServiceTools(technologies.map(([name,icon,slug])=>({name,href:destination(slug,`${name} Enterprise Software`),visual:<EnterpriseLogo name={icon}/>})),[{"title":"Application Frameworks","icon":"code","tone":"purple","start":0,"end":5},{"title":"Languages & Platforms","icon":"server","tone":"blue","start":5,"end":8},{"title":"Database & Storage","icon":"database","tone":"teal","start":8,"end":11},{"title":"Cloud & Infrastructure","icon":"cloud","tone":"orange","start":11,"end":15}]);
}
export function getProcessSteps() {return serviceProcess(processSteps,name=><EnterpriseIcon name={name}/>);}

export function getUseCasePanels(category:Category):UseCasePanel[] {
  const quote=(name:string)=>`/quote?service=${encodeURIComponent(name)}`;
  const existing=new Set(category.services.map(s=>s.slug));
  const destination=(slug:string|undefined,name:string)=>slug&&existing.has(slug)?`/services/${category.slug}/${slug}`:quote(name);
  return [{title:"Types of Enterprise",accent:"Solutions",description:"Connect business teams, systems and operations with tailored software.",icon:<PanelIcon name="stack"/>,tiles:types.map(([icon,label,slug])=>({label,href:destination(slug,label),icon:<EnterpriseIcon name={icon}/>}))},
    industryPanel(industries.map(([icon,label])=>({label,href:"/industries",icon:<EnterpriseIcon name={icon}/>})))];
}

export default function SoftwareEnterprise({category}:{category:Category}) {
  const path=`/services/${category.slug}`;
  const quote=(name:string)=>`/quote?service=${encodeURIComponent(name)}`;
  const existing=new Set(category.services.map(s=>s.slug));
  const destination=(slug:string|undefined,name:string)=>slug&&existing.has(slug)?`${path}/${slug}`:quote(name);
  const visible=new Set<string>([...services.flatMap(s=>s.slug?[s.slug]:[]),...types.map(([, ,slug])=>slug),...technologies.map(([, ,slug])=>slug)]);
  const extraServices=category.services.filter(s=>!visible.has(s.slug));
  return <>
    <JsonLd data={{"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[["Home","/"],["Services","/services"],[category.name,path]].map(([name,url],i)=>({"@type":"ListItem",position:i+1,name,item:site.url+url}))}}/>
    <div className="fd-page bd-page ses-page">
      <section className="fd-hero" aria-labelledby="ses-title"><div className="wrap fd-wrap">
        <nav className="fd-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">›</span><Link href="/services">Services</Link><span aria-hidden="true">›</span><span aria-current="page">{category.name}</span></nav>
        <div className="fd-hero-grid"><div className="fd-hero-copy"><p className="fd-label">Service</p><h1 id="ses-title">Software &amp; <span>Enterprise Solutions</span></h1><p>Build robust, secure and scalable enterprise software that streamlines operations, boosts productivity and drives business growth.</p><div className="fd-actions"><Link href={quote(category.name)} className="fd-primary">Get Started <span aria-hidden="true">→</span></Link><Link className="fd-secondary" href={`/contact?service=${encodeURIComponent(category.name)}`}><EnterpriseIcon name="message"/>Talk to Our Experts</Link></div></div><div className="ses-art ses-hero-art" aria-hidden="true"/></div>
        <ul className="fd-benefits" aria-label="Software and enterprise solutions benefits">{benefits.map(([icon,label])=><li key={label}><EnterpriseIcon name={icon}/><span>{label}</span></li>)}</ul>
      </div></section>
      <section className="fd-overview" aria-labelledby="ses-overview-title"><div className="wrap fd-wrap fd-overview-grid"><div className="ses-art ses-overview-art" aria-hidden="true"/><div className="fd-overview-copy"><p className="fd-label">Overview</p><h2 id="ses-overview-title">Custom Software &amp; Enterprise <span className="ses-gradient">Solutions for Growing Businesses</span></h2><p>We design and develop end-to-end enterprise software solutions tailored to your unique business needs, helping you digitize operations, integrate processes and scale with confidence.</p><ul>{["Tailor-made enterprise systems for complex business workflows","Integrate with existing tools, software and third-party platforms","Improve productivity, visibility and decision-making across your organization"].map(item=><li key={item}><span aria-hidden="true">✓</span>{item}</li>)}</ul></div></div></section>
      <ServiceCards category={category} cards={[
        ...services.map((s, index)=>({title:s.title, description:s.description, href:destination(s.slug,s.title), icon:<EnterpriseIcon name={s.icon}/>, tone:serviceCardTone(s.icon,index)})),
        ...categoryServiceCards(category,extraServices),
      ]}/>
      <WebTechStack service={category.name} groups={getStackGroups(category)}/>
      <WebDevelopmentProcess service={category.name} steps={getProcessSteps()}/>
      <ServiceUseCasePanels panels={getUseCasePanels(category)}/>
      <ServiceIndustryShowcase category={category} panels={getUseCasePanels(category)}/>
    </div>
    <WhyPyOps/>
    <div className="fd-page bd-page bd-lower ses-page">
      <WebClientTestimonial/>
      <WebContact service={category.name}/>
      <section className="bd-questions" aria-labelledby="ses-faq-title"><div className="wrap fd-wrap bd-faq-layout">
        <div className="bd-faq-copy"><p className="fd-label">Frequently Asked Questions</p><h2 id="ses-faq-title">FAQs</h2><p>Find quick answers to common questions about our software & enterprise solutions.</p></div>
        <div className="bd-faq-list">{faqs.map(([q,a])=><details key={q} name="enterprise-faq"><summary><span>{q}</span><span className="bd-plus" aria-hidden="true"/></summary><p>{a}</p></details>)}</div>
        <aside className="bd-consult"><div><EnterpriseIcon name="monitor"/><h2>Let’s Build Your Enterprise Solution</h2></div><p>Share your business requirements and get a tailored software solution today.</p><Link href={quote(category.name)}>Get a Free Consultation <span aria-hidden="true">→</span></Link></aside>
      </div></section>
    </div>
  </>;
}
