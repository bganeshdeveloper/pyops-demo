import Link from "next/link";
import { Icon } from "./Icon";
import { TechnologyLogo } from "./TechnologyLogo";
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
  ["Node.js","nodejs-development"],["Express.js","nodejs-development"],["Laravel","laravel-development"],["Python","python-development"],["Django","python-development"],["Java",""],["PHP","php-development"],["MySQL","mysql-and-postgresql"],["MongoDB","database-architecture"],["PostgreSQL","mysql-and-postgresql"],["Redis","database-architecture"],["Docker",""],
] as const;
const benefits = [["shield","Secure & Reliable"],["stack","Scalable Architecture"],["bolt","High Performance"],["settings","API-First Development"],["cloud","Cloud & DevOps Ready"]];
const services = [
  {icon:"code",title:"Custom Backend Development",description:"Tailored, robust and business-ready backend solutions.",slug:"custom-backend-systems"},
  {icon:"network",title:"API Development & Integration",description:"Build secure RESTful and GraphQL APIs and integrate third-party services.",slug:"rest-api-development"},
  {icon:"database",title:"Database Design & Optimization",description:"Efficient, scalable and high-performance data solutions.",slug:"database-architecture"},
  {icon:"access",title:"Authentication & Access Control",description:"Secure user management with roles, permissions and tokens.",slug:"authentication-and-authorization"},
  {icon:"cubes",title:"Microservices Architecture",description:"Build flexible, scalable and maintainable microservices."},
  {icon:"rocket",title:"Backend Modernization",description:"Upgrade legacy systems to modern, scalable technologies."},
  {icon:"radio",title:"Real-time Features",description:"Implement chat, notifications and other live updates.",slug:"nodejs-development"},
  {icon:"gauge",title:"Performance & Security Optimization",description:"Improve speed, stability and protection against common threats."},
];
const processSteps = [
  ["search","Discover","Understand requirements and business goals."],
  ["clipboard","Plan","Define architecture and technology stack."],
  ["design","Design","Create database and API structure."],
  ["code","Develop","Build, integrate and implement logic."],
  ["shield","Test","Check security, performance and stability."],
  ["rocket","Deploy & Support","Release to production and provide agreed support."],
];
const apps = [["monitor","Web Applications"],["cloud","SaaS Platforms"],["cart","E-commerce Systems"],["clipboard","Admin Dashboards"],["layout","Business & Enterprise Portals"]];
const industries = [["graduation","Education"],["heart","Healthcare"],["cart","Retail & E-commerce"],["building","Finance"],["truck","Logistics"],["factory","Manufacturing"]];
const faqs = [
  ["What backend technologies do you recommend for my project?","We select technologies based on the project's data needs, expected traffic, integrations, team skills and long-term maintenance. Node.js, Laravel, Python, Java and relational or document databases are among the options we evaluate."],
  ["Can you build and integrate custom APIs?","Yes. We design versioned, documented REST or GraphQL APIs and integrate third-party services where their interfaces and access requirements permit."],
  ["How do you ensure the security of backend applications?","We plan authentication, authorization, input validation, secure configuration, dependency checks and testing around the project's risks and agreed requirements."],
  ["Can you modernize or migrate our existing backend system?","Yes. We assess the existing architecture, data and dependencies, then plan a staged migration or modernization with testing and rollback considerations."],
];

const paths:Record<string,string> = {
  monitor:"M3 4h18v13H3zM8 21h8m-4-4v4",
  database:"M3 6c0-5 18-5 18 0s-18 5-18 0zM3 6v12c0 5 18 5 18 0V6M3 12c0 5 18 5 18 0",
  network:"M6 12l12-6M6 12l12 6M6 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM18 3a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM18 15a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
  settings:"M11 2h2l1 3 3 1 3-1 2 2-1 3 1 2-1 2 1 3-2 2-3-1-3 1-1 3h-2l-1-3-3-1-3 1-2-2 1-3-1-2 1-2-1-3 2-2 3 1 3-1zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z",
  access:"M12 3l8 3v6c0 5-4 8-8 10-4-2-8-5-8-10V6zM12 8a2.5 2.5 0 100 5 2.5 2.5 0 000-5zM8 17a4 4 0 018 0",
  cubes:"M12 2l5 3v6l-5 3-5-3V5zm0 12v6m-5-9-5 3v6l5 3 5-3m5-9 5 3v6l-5 3-5-3M7 5l5 3 5-3M2 14l5 3 5-3m0 0 5 3 5-3M7 17v6m10-6v6",
  radio:"M12 10a2 2 0 100 4 2 2 0 000-4zM8 8a6 6 0 000 8m8-8a6 6 0 010 8M5 5a10 10 0 000 14m14-14a10 10 0 010 14",
  gauge:"M3 19a9 9 0 1118 0H3zm9-4 4-7M6 14l2 1m4-6v2m6 3-2 1",
  clipboard:"M8 4H5v17h14V4h-3M9 2h6v5H9zM8 11h8m-8 4h8m-8 3h5",
  message:"M21 11a9 9 0 01-9 9 9 9 0 01-4-.9L3 21l1.5-5A9 9 0 1121 11zM8 11h.01m4 0h.01m4 0h.01",
  send:"M2 11 22 3l-7 19-4-8-9-3zm9 3 6-6",
  upload:"M7 15h-1a4 4 0 010-8 6 6 0 0111-1 5 5 0 011 9h-1m-5 6V10m-4 4 4-4 4 4",
};
function BackendIcon({name}:{name:string}) {
  return paths[name] ? <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]}/></svg> : <Icon name={name}/>;
}
function BackendLogo({name}:{name:string}) {
  return name==="Java"?<img className="technology-logo" src="/technology-icons/java.svg" width={32} height={32} alt="" aria-hidden="true" decoding="async"/>:<TechnologyLogo name={name}/>;
}
function ServerStack() {
  return <div className="bd-server-stack">{[0,1,2].map(n=><div className="bd-server" key={n}><span/><span/><i/><i/><i/></div>)}</div>;
}
function DatabaseArt() {
  return <div className="bd-cylinder">{[0,1,2].map(i=><span key={i}/>)}</div>;
}
function CodePanel({className=""}:{className?:string}) {
  return <div className={`bd-code-panel ${className}`}><div className="bd-code-bar"><i/><i/><i/></div><div className="bd-code-symbol"><BackendIcon name="code"/></div><div className="bd-code-lines">{Array.from({length:6},(_,i)=><i key={i}/>)}</div></div>;
}
function BackendHeroArt() {
  return <div className="bd-hero-art" aria-hidden="true">
    <div className="bd-art-halo"/>
    <ServerStack/><DatabaseArt/><CodePanel className="bd-hero-code"/>
    <span className="bd-cloud"><BackendIcon name="upload"/></span>
    {["Node.js","Express.js","Node.js","Laravel","MySQL","MongoDB"].map((n,i)=><span className={`bd-float bd-float-${i}`} key={i}><BackendLogo name={n}/>{i!==2&&<small>{n}</small>}</span>)}
  </div>;
}
function BackendOverviewArt() {
  return <div className="bd-overview-art" aria-hidden="true"><div className="bd-overview-halo"/><div className="bd-art-laptop"><CodePanel/><div className="bd-laptop-base"/></div><div className="bd-overview-database"><DatabaseArt/></div><span className="bd-overview-cloud"><BackendIcon name="cloud"/></span><span className="bd-overview-code"><BackendIcon name="code"/></span></div>;
}
function Heading({label,title,description,id}:{label:string;title:string;description?:string;id:string}) {
  return <header className="fd-heading"><p className="fd-label">{label}</p><h2 id={id}>{title}</h2>{description&&<p>{description}</p>}</header>;
}
export function getStackGroups(category:Category) {
  const quote=(name:string)=>`/quote?service=${encodeURIComponent(name)}`;
  const existing=new Set(category.services.map(s=>s.slug));
  const destination=(slug:string|undefined,name:string)=>slug&&existing.has(slug)?`/services/${category.slug}/${slug}`:quote(name);
  return groupServiceTools(technologies.map(([name,slug])=>({name,href:destination(slug,`${name} Backend Development`),visual:<BackendLogo name={name}/>})),[{"title":"Languages & Frameworks","icon":"code","tone":"purple","start":0,"end":7},{"title":"Database & Storage","icon":"database","tone":"blue","start":7,"end":11},{"title":"Containers & Infrastructure","icon":"cloud","tone":"teal","start":11,"end":12}]);
}
export function getProcessSteps() {return serviceProcess(processSteps,name=><BackendIcon name={name}/>);}

export function getUseCasePanels(category:Category):UseCasePanel[] {
  const quote=(name:string)=>`/quote?service=${encodeURIComponent(name)}`;
  const existing=new Set(category.services.map(s=>s.slug));
  const destination=(slug:string|undefined,name:string)=>slug&&existing.has(slug)?`/services/${category.slug}/${slug}`:quote(name);
  return [{title:"Types of Applications",accent:"We Build",description:"Build robust backend systems for a range of modern applications.",icon:<PanelIcon name="monitor"/>,tiles:apps.map(([icon,label])=>({label,href:quote(`Backend Development – ${label}`),icon:<BackendIcon name={icon}/>}))},
    industryPanel(industries.map(([icon,label])=>({label,href:"/industries",icon:<BackendIcon name={icon}/>})))];
}

export default function BackendDevelopment({category}:{category:Category}) {
  const path=`/services/${category.slug}`;
  const quote=(name:string)=>`/quote?service=${encodeURIComponent(name)}`;
  const existing=new Set(category.services.map(s=>s.slug));
  const destination=(slug:string|undefined,name:string)=>slug&&existing.has(slug)?`${path}/${slug}`:quote(name);
  const visible=new Set<string>([...technologies.map(([,slug])=>slug),...services.flatMap(s=>s.slug?[s.slug]:[])]);
  const extraServices=category.services.filter(s=>!visible.has(s.slug));
  return <>
    <JsonLd data={{"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[["Home","/"],["Services","/services"],[category.name,path]].map(([name,url],i)=>({"@type":"ListItem",position:i+1,name,item:site.url+url}))}}/>
    <div className="fd-page bd-page">
      <section className="fd-hero bd-hero" aria-labelledby="bd-title"><div className="wrap fd-wrap">
        <nav className="fd-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">›</span><Link href="/services">Services</Link><span aria-hidden="true">›</span><span aria-current="page">{category.name}</span></nav>
        <div className="fd-hero-grid"><div className="fd-hero-copy"><p className="fd-label">Service</p><h1 id="bd-title">Backend <span>Development</span></h1><p>Build secure, scalable and high-performance backend solutions that power reliable, data-driven and modern web applications.</p><div className="fd-actions"><Link href={quote(category.name)} className="fd-primary">Get Started <span aria-hidden="true">→</span></Link><Link className="fd-secondary" href={`/contact?service=${encodeURIComponent(category.name)}`}><BackendIcon name="message"/>Talk to Our Experts</Link></div></div><BackendHeroArt/></div>
        <ul className="fd-benefits" aria-label="Backend development benefits">{benefits.map(([icon,label])=><li key={label}><BackendIcon name={icon}/><span>{label}</span></li>)}</ul>
      </div></section>
      <section className="fd-overview" aria-labelledby="bd-overview-title"><div className="wrap fd-wrap fd-overview-grid"><BackendOverviewArt/><div className="fd-overview-copy"><p className="fd-label">Overview</p><h2 id="bd-overview-title">Robust Backend Solutions for Modern Applications</h2><p>We design and develop secure, scalable backend systems that handle business logic, data processing, integrations and high-traffic requirements.</p><ul>{["Powerful and scalable architectures","Secure, high-performance and reliable APIs","Seamless integration with frontend and third-party services"].map(item=><li key={item}><span aria-hidden="true">✓</span>{item}</li>)}</ul></div></div></section>
      <ServiceCards category={category} cards={[
        ...services.map((s, index)=>({title:s.title, description:s.description, href:destination(s.slug,s.title), icon:<BackendIcon name={s.icon}/>, tone:serviceCardTone(s.icon,index)})),
        ...categoryServiceCards(category,extraServices),
      ]}/>
      <WebTechStack service={category.name} groups={getStackGroups(category)}/>
      <WebDevelopmentProcess service={category.name} steps={getProcessSteps()}/>
    </div>
    <WhyPyOps/>
    <div className="fd-page bd-page bd-lower">
      <ServiceUseCasePanels panels={getUseCasePanels(category)}/>
      <ServiceIndustryShowcase category={category} panels={getUseCasePanels(category)}/>
      <WebClientTestimonial/>
      <WebContact service={category.name}/>
      <section className="bd-questions" aria-labelledby="bd-faq-title"><div className="wrap fd-wrap bd-faq-layout">
        <div className="bd-faq-copy"><p className="fd-label">Frequently Asked Questions</p><h2 id="bd-faq-title">FAQs</h2><p>Quick answers to common questions about our backend development services.</p></div>
        <div className="bd-faq-list">{faqs.map(([q,a])=><details key={q} name="backend-faq"><summary><span>{q}</span><span className="bd-plus" aria-hidden="true"/></summary><p>{a}</p></details>)}</div>
        <aside className="bd-consult"><div><BackendIcon name="send"/><h2>Let’s Build Your Backend Solution</h2></div><p>Have a project in mind? Discuss your requirements with our experts today.</p><Link href={quote(category.name)}>Get a Free Consultation <span aria-hidden="true">→</span></Link></aside>
      </div></section>
    </div>
  </>;
}
