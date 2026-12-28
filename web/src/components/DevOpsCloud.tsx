import Link from "next/link";
import { Icon } from "./Icon";
import { JsonLd } from "./ui";
import WhyPyOps from "./WhyPyOps";
import ServiceUseCasePanels, { industryPanel, commonIndustryPanel, PanelIcon, type UseCasePanel } from "./ServiceUseCasePanels";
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
  ["AWS","aws","aws-cloud-solutions"],["Azure","azure","cloud-infrastructure-setup"],["GCP","gcp","cloud-infrastructure-setup"],["Docker","docker","docker-and-containerization"],["Kubernetes","kubernetes","docker-and-containerization"],["Terraform","terraform","cloud-infrastructure-setup"],["Jenkins","jenkins","ci-cd-pipeline-automation"],["GitLab","gitlab","ci-cd-pipeline-automation"],["GitHub","github","ci-cd-pipeline-automation"],["Ansible","ansible","server-configuration"],["Prometheus","prometheus","server-monitoring"],["Grafana","grafana","server-monitoring"],
] as const;
const benefits = [["rocket","Faster Releases"],["settings","Automated Workflows"],["cloud","Scalable Infrastructure"],["shield","Secure & Reliable"],["database","Cost Optimized"]];
const services = [
  {icon:"infinity",title:"DevOps Implementation",description:"Set up end-to-end DevOps practices, tools and pipelines.",slug:"application-deployment"},
  {icon:"cloud",title:"Cloud Consulting & Migration",description:"Move, modernize and optimize your applications on cloud.",slug:"cloud-migration"},
  {icon:"network",title:"CI/CD Pipeline Setup",description:"Automate build, test and deployment processes.",slug:"ci-cd-pipeline-automation"},
  {icon:"cube",title:"Containerization & Orchestration",description:"Docker containerization and Kubernetes management.",slug:"docker-and-containerization"},
  {icon:"monitor",title:"Infrastructure as Code (IaC)",description:"Provision and manage infrastructure with code (Terraform).",slug:"cloud-infrastructure-setup"},
  {icon:"shield",title:"Cloud Security & Compliance",description:"Implement security, access control and compliance best practices.",slug:"cloud-security-and-optimization"},
  {icon:"chart",title:"Monitoring & Observability",description:"Real-time insight into application and infrastructure performance.",slug:"server-monitoring"},
  {icon:"headset",title:"Managed DevOps & Cloud Support",description:"Ongoing monitoring, optimization and agreed support.",slug:"hosting-management"},
];
const processSteps = [
  ["search","Assess","Understand your current setup & goals."],
  ["clipboard","Plan","Define DevOps strategy, tools & architecture."],
  ["code","Implement","Set up CI/CD, IaC and cloud environment."],
  ["settings","Integrate","Integrate, automate and optimize workflows."],
  ["shield","Monitor","Ensure security, performance & stability."],
  ["rocket","Support","Ongoing management and continuous improvement."],
];
const platforms = [["aws","AWS","aws-cloud-solutions"],["azure","Azure","cloud-infrastructure-setup"],["gcp","Google Cloud","cloud-infrastructure-setup"],["hybrid","Hybrid Cloud",""],["cloud","Multi-Cloud",""]];
const solutions = [["rocket","App Modernization","application-deployment"],["chart","Auto Scaling","cloud-infrastructure-setup"],["database","High Availability","cloud-infrastructure-setup"],["refresh","Disaster Recovery",""],["shield","Cost Optimization","cloud-security-and-optimization"]];
const faqs = [
  ["What is the benefit of using DevOps for my business?","DevOps practices help teams automate repeatable work, deliver changes more consistently and improve visibility into reliability and performance."],
  ["Which cloud platforms do you support?","We work with AWS, Microsoft Azure and Google Cloud, as well as hybrid and multi-cloud setups based on the project requirements."],
  ["Can you help migrate my existing application to the cloud?","We can assess your infrastructure and dependencies, then plan and execute a staged migration with testing and rollback considerations."],
  ["Do you provide ongoing monitoring and support?","We can arrange ongoing support for monitoring, incident handling, security updates and infrastructure optimization according to an agreed service plan."],
];
const paths:Record<string,string> = {
  settings:"M11 2h2l1 3 3 1 3-1 2 2-1 3 1 2-1 2 1 3-2 2-3-1-3 1-1 3h-2l-1-3-3-1-3 1-2-2 1-3-1-2 1-2-1-3 2-2 3 1 3-1zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z",
  database:"M3 6c0-5 18-5 18 0s-18 5-18 0zM3 6v12c0 5 18 5 18 0V6M3 12c0 5 18 5 18 0",
  infinity:"M12 12C8 5 2 5 2 12s6 7 10 0 10-7 10 0-6 7-10 0z",
  network:"M12 3v5M5 15h-3v6h6v-6H5zm14 0h-3v6h6v-6h-3zm-7-7h-3v6h6V8h-3zM5 15v-3h4m6 0h4v3",
  monitor:"M3 4h18v13H3zM8 21h8m-4-4v4M7 13l4-3 3 2 3-4",
  clipboard:"M8 4H5v17h14V4h-3M9 2h6v5H9zM8 11h8m-8 4h8m-8 3h5",
  message:"M21 11a9 9 0 01-9 9 9 9 0 01-4-.9L3 21l1.5-5A9 9 0 1121 11zM8 11h.01m4 0h.01m4 0h.01",
  hybrid:"M6 18a4 4 0 010-8 6 6 0 0111-1 5 5 0 010 9zM12 10l-2 4h4l-2 4",
  refresh:"M20 11a8 8 0 00-14-5L3 9m0-5v5h5m-4 4a8 8 0 0014 5l3-3m0 5v-5h-5",
};
function CloudIcon({name}:{name:string}) {return paths[name]?<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]}/></svg>:<Icon name={name}/>;}
function CloudLogo({name}:{name:string}) {return <img className="technology-logo" src={`/technology-icons/devops/${name}.svg`} width={36} height={36} alt="" aria-hidden="true" decoding="async"/>;}
function Heading({label,title,id}:{label:string;title:string;id:string}) {return <header className="fd-heading"><p className="fd-label">{label}</p><h2 id={id}>{title}</h2></header>;}
export function getStackGroups(category:Category) {
  const quote=(name:string)=>`/quote?service=${encodeURIComponent(name)}`;
  const existing=new Set(category.services.map(s=>s.slug));
  const destination=(slug:string|undefined,name:string)=>slug&&existing.has(slug)?`/services/${category.slug}/${slug}`:quote(name);
  return groupServiceTools(technologies.map(([name,icon,slug])=>({name,href:destination(slug,`${name} DevOps & Cloud Services`),visual:<CloudLogo name={icon}/>})),[{"title":"Cloud Platforms","icon":"cloud","tone":"purple","start":0,"end":3},{"title":"Containers & Infrastructure","icon":"cube","tone":"blue","start":3,"end":6},{"title":"CI/CD & Automation","icon":"infinity","tone":"teal","start":6,"end":10},{"title":"Monitoring & Observability","icon":"chart","tone":"orange","start":10,"end":12}]);
}
export function getProcessSteps() {return serviceProcess(processSteps,name=><CloudIcon name={name}/>);}

export function getUseCasePanels(category:Category):UseCasePanel[] {
  const quote=(name:string)=>`/quote?service=${encodeURIComponent(name)}`;
  const existing=new Set(category.services.map(s=>s.slug));
  const destination=(slug:string|undefined,name:string)=>slug&&existing.has(slug)?`/services/${category.slug}/${slug}`:quote(name);
  return [{title:"Cloud Platforms",accent:"We Work With",description:"Work with leading cloud platforms and flexible deployment environments.",icon:<PanelIcon name="cloud"/>,tiles:platforms.map(([icon,label,slug])=>({label,href:destination(slug,`${label} Cloud Solutions`),icon:["aws","azure","gcp"].includes(icon)?<CloudLogo name={icon}/>:<CloudIcon name={icon}/>}))},
    {title:"Use Cases &",accent:"Solutions",description:"Build reliable, efficient cloud infrastructure for everyday operations.",icon:<PanelIcon name="stack"/>,tiles:solutions.map(([icon,label,slug])=>({label,href:destination(slug,`${label} DevOps & Cloud`),icon:<CloudIcon name={icon}/>}))},
    commonIndustryPanel()];
}

export default function DevOpsCloud({category}:{category:Category}) {
  const path=`/services/${category.slug}`;
  const quote=(name:string)=>`/quote?service=${encodeURIComponent(name)}`;
  const existing=new Set(category.services.map(s=>s.slug));
  const destination=(slug:string|undefined,name:string)=>slug&&existing.has(slug)?`${path}/${slug}`:quote(name);
  const visible=new Set<string>([...services.flatMap(s=>s.slug?[s.slug]:[]),...platforms.map(([, ,slug])=>slug),...solutions.map(([, ,slug])=>slug),...technologies.map(([, ,slug])=>slug)]);
  const extraServices=category.services.filter(s=>!visible.has(s.slug));
  return <>
    <JsonLd data={{"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[["Home","/"],["Services","/services"],[category.name,path]].map(([name,url],i)=>({"@type":"ListItem",position:i+1,name,item:site.url+url}))}}/>
    <div className="fd-page bd-page dc-page">
      <section className="fd-hero" aria-labelledby="dc-title"><div className="wrap fd-wrap">
        <nav className="fd-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">›</span><Link href="/services">Services</Link><span aria-hidden="true">›</span><span aria-current="page">{category.name}</span></nav>
        <div className="fd-hero-grid"><div className="fd-hero-copy"><p className="fd-label">Service</p><h1 id="dc-title">DevOps &amp; <span>Cloud Services</span></h1><p>Build, deploy and scale your applications faster with secure, automated and cost-efficient DevOps and Cloud solutions.</p><div className="fd-actions"><Link href={quote(category.name)} className="fd-primary">Get Started <span aria-hidden="true">→</span></Link><Link className="fd-secondary" href={`/contact?service=${encodeURIComponent(category.name)}`}><CloudIcon name="message"/>Talk to Our Experts</Link></div></div><div className="dc-art dc-hero-art" aria-hidden="true"/></div>
        <ul className="fd-benefits" aria-label="DevOps and Cloud benefits">{benefits.map(([icon,label])=><li key={label}><CloudIcon name={icon}/><span>{label}</span></li>)}</ul>
      </div></section>
      <section className="fd-overview" aria-labelledby="dc-overview-title"><div className="wrap fd-wrap fd-overview-grid"><div className="dc-art dc-overview-art" aria-hidden="true"/><div className="fd-overview-copy"><p className="fd-label">Overview</p><h2 id="dc-overview-title">Modern <span className="dc-gradient">DevOps &amp; Cloud</span> Solutions for Agile <span className="dc-gradient">Businesses</span></h2><p>We help businesses build a strong, automated and resilient technology foundation. Our DevOps and cloud services streamline development, speed up deployments and help ensure high availability, security and scalability.</p><ul>{["Automate, deploy and scale with confidence","Reliable and secure cloud infrastructure","Improved performance and reduced operational cost"].map(item=><li key={item}><span aria-hidden="true">✓</span>{item}</li>)}</ul></div></div></section>
      <ServiceCards category={category} cards={[
        ...services.map((s, index)=>({title:s.title, description:s.description, href:destination(s.slug,s.title), icon:<CloudIcon name={s.icon}/>, tone:serviceCardTone(s.icon,index)})),
        ...categoryServiceCards(category,extraServices),
      ]}/>
      <WebTechStack service={category.name} groups={getStackGroups(category)}/>
      <WebDevelopmentProcess service={category.name} steps={getProcessSteps()}/>
      <ServiceUseCasePanels panels={getUseCasePanels(category)}/>
      <ServiceIndustryShowcase category={category} panels={getUseCasePanels(category)}/>
    </div>
    <WhyPyOps/>
    <div className="fd-page bd-page bd-lower dc-page">
      <WebClientTestimonial/>
      <WebContact service={category.name}/>
      <section className="bd-questions" aria-labelledby="dc-faq-title"><div className="wrap fd-wrap bd-faq-layout">
        <div className="bd-faq-copy"><p className="fd-label">Frequently Asked Questions</p><h2 id="dc-faq-title">FAQs</h2><p>Find quick answers to common questions about our DevOps and Cloud services.</p></div>
        <div className="bd-faq-list">{faqs.map(([q,a])=><details key={q} name="devops-faq"><summary><span>{q}</span><span className="bd-plus" aria-hidden="true"/></summary><p>{a}</p></details>)}</div>
        <aside className="bd-consult"><div><CloudIcon name="hybrid"/><h2>Let’s Build a Scalable &amp; Reliable Setup</h2></div><p>Plan your DevOps and Cloud journey with our experts today.</p><Link href={quote(category.name)}>Get a Free Consultation <span aria-hidden="true">→</span></Link></aside>
      </div></section>
    </div>
  </>;
}
