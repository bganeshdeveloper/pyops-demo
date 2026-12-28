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
  ["OpenAI","openai","generative-ai-integration"],["Claude","claude","generative-ai-integration"],["Gemini","gemini","generative-ai-integration"],["Meta Llama","llama","generative-ai-integration"],["Microsoft Azure AI","azure","api-based-ai-solutions"],["AWS AI","aws","api-based-ai-solutions"],["TensorFlow","tensorflow","ai-powered-web-applications"],["PyTorch","pytorch","ai-powered-web-applications"],["Python","python","api-based-ai-solutions"],["LangChain","langchain","intelligent-workflow-systems"],["n8n","n8n","intelligent-workflow-systems"],["Zapier","zapier","intelligent-workflow-systems"],
] as const;
const benefits = [["bolt","Workflow Automation"],["chart","Higher Productivity"],["target","Smarter Decisions"],["stack","Cost Optimization"],["shield","Secure & Scalable"]];
const services = [
  {icon:"robot",title:"AI Chatbots & Virtual Assistants",description:"Automate customer support, lead capture and bookings.",slug:"ai-chatbot-integration"},
  {icon:"settings",title:"Business Process Automation (BPA)",description:"Streamline operations and eliminate manual work.",slug:"business-process-automation"},
  {icon:"news",title:"Intelligent Document Processing (IDP)",description:"Extract, classify and manage data using AI."},
  {icon:"chart",title:"Data Analysis & Predictive Insights",description:"Turn your business data into actionable insights."},
  {icon:"sparkles",title:"Content & Media Automation",description:"Auto-generate content, images and reports with AI.",slug:"ai-content-automation"},
  {icon:"network",title:"AI Integration & Workflow Setup",description:"Integrate AI tools with your existing systems.",slug:"intelligent-workflow-systems"},
  {icon:"code",title:"Custom AI Solutions",description:"Build tailored AI models and automation for your use case.",slug:"ai-powered-web-applications"},
  {icon:"shield",title:"AI Monitoring & Optimization",description:"Track performance, improve accuracy and help ensure reliability."},
];
const processSteps = [
  ["search","Discover","Understand your goals, processes and challenges."],
  ["clipboard","Plan","Define the right AI tools, workflows and integrations."],
  ["stack","Design","Create the automation architecture & solution."],
  ["code","Develop","Build, integrate and configure the AI automation."],
  ["shield","Test","Validate accuracy, security and performance."],
  ["rocket","Deploy & Scale","Go live, monitor and continuously optimize."],
];
const types = [["headset","Customer Support Automation","ai-chatbot-integration"],["news","Invoice & Data Extraction",""],["mail","Email & Marketing Automation","ai-content-automation"],["calendar","Scheduling & Booking","intelligent-workflow-systems"],["chart","Sales & Lead Automation","business-process-automation"],["database","Report Generation","api-based-ai-solutions"]];
const industries = [["store","Retail & E-commerce"],["heart","Healthcare"],["graduation","Education"],["bank","Finance"],["factory","Manufacturing"],["building","Corporate"]];
const faqs = [
  ["What is AI automation and how can it help my business?","AI automation combines artificial intelligence with automated workflows to help handle repeatable tasks, extract information and support decisions. We assess your needs to identify suitable applications."],
  ["Which AI tools do you use for automation?","We evaluate tools such as OpenAI, Claude, Gemini, open models, cloud AI services and workflow automation platforms based on requirements, cost, privacy and performance."],
  ["Can you integrate AI with our existing systems?","Yes, where supported interfaces and appropriate permissions are available. We can integrate AI into existing applications, APIs and business workflows."],
  ["Is my business data safe and secure?","We plan access controls, data minimization, secure configuration and provider settings according to your data requirements. The appropriate safeguards depend on the chosen services and deployment model."],
];
const paths:Record<string,string> = {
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
function AiIcon({name}:{name:string}) {return paths[name]?<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]}/></svg>:<Icon name={name}/>;}
function AiLogo({name}:{name:string}) {
  if(["openai","claude","gemini","llama","langchain","n8n","zapier"].includes(name)) return <span className={`technology-logo aia-logo-sprite aia-logo-${name}`} aria-hidden="true"/>;
  return <img className="technology-logo" src={`/technology-icons/ai/${name}.svg`} width={36} height={36} alt="" aria-hidden="true" decoding="async"/>;
}
function Heading({label,title,id}:{label:string;title:string;id:string}) {return <header className="fd-heading"><p className="fd-label">{label}</p><h2 id={id}>{title}</h2></header>;}
export function getStackGroups(category:Category) {
  const quote=(name:string)=>`/quote?service=${encodeURIComponent(name)}`;
  const existing=new Set(category.services.map(s=>s.slug));
  const destination=(slug:string|undefined,name:string)=>slug&&existing.has(slug)?`/services/${category.slug}/${slug}`:quote(name);
  return groupServiceTools(technologies.map(([name,icon,slug])=>({name,href:destination(slug,`${name} AI Automation`),visual:<AiLogo name={icon}/>})),[{"title":"AI Models & Platforms","icon":"spark","tone":"purple","start":0,"end":4},{"title":"Cloud AI Services","icon":"cloud","tone":"blue","start":4,"end":6},{"title":"ML Frameworks & Languages","icon":"code","tone":"teal","start":6,"end":9},{"title":"Workflow & Integrations","icon":"link","tone":"orange","start":9,"end":12}]);
}
export function getProcessSteps() {return serviceProcess(processSteps,name=><AiIcon name={name}/>);}

export function getUseCasePanels(category:Category):UseCasePanel[] {
  const quote=(name:string)=>`/quote?service=${encodeURIComponent(name)}`;
  const existing=new Set(category.services.map(s=>s.slug));
  const destination=(slug:string|undefined,name:string)=>slug&&existing.has(slug)?`/services/${category.slug}/${slug}`:quote(name);
  return [{title:"Popular",accent:"Use Cases",description:"Simplify repetitive tasks with intelligent, connected automation.",icon:<PanelIcon name="spark"/>,tiles:types.map(([icon,label,slug])=>({label,href:destination(slug,label),icon:<AiIcon name={icon}/>}))},
    industryPanel(industries.map(([icon,label])=>({label,href:"/industries",icon:<AiIcon name={icon}/>})))];
}

export default function AiAutomation({category}:{category:Category}) {
  const path=`/services/${category.slug}`;
  const quote=(name:string)=>`/quote?service=${encodeURIComponent(name)}`;
  const existing=new Set(category.services.map(s=>s.slug));
  const destination=(slug:string|undefined,name:string)=>slug&&existing.has(slug)?`${path}/${slug}`:quote(name);
  const visible=new Set<string>([...services.flatMap(s=>s.slug?[s.slug]:[]),...types.map(([, ,slug])=>slug),...technologies.map(([, ,slug])=>slug)]);
  const extraServices=category.services.filter(s=>!visible.has(s.slug));
  return <>
    <JsonLd data={{"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[["Home","/"],["Services","/services"],[category.name,path]].map(([name,url],i)=>({"@type":"ListItem",position:i+1,name,item:site.url+url}))}}/>
    <div className="fd-page bd-page aia-page">
      <section className="fd-hero" aria-labelledby="aia-title"><div className="wrap fd-wrap">
        <nav className="fd-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">›</span><Link href="/services">Services</Link><span aria-hidden="true">›</span><span aria-current="page">{category.name}</span></nav>
        <div className="fd-hero-grid"><div className="fd-hero-copy"><p className="fd-label">Service</p><h1 id="aia-title">AI <span>Automation</span></h1><p>Automate business processes and boost productivity with AI-powered solutions tailored to your business needs.</p><div className="fd-actions"><Link href={quote(category.name)} className="fd-primary">Get Started <span aria-hidden="true">→</span></Link><Link className="fd-secondary" href={`/contact?service=${encodeURIComponent(category.name)}`}><AiIcon name="message"/>Talk to Our Experts</Link></div></div><div className="aia-art aia-hero-art" aria-hidden="true"/></div>
        <ul className="fd-benefits" aria-label="AI automation benefits">{benefits.map(([icon,label])=><li key={label}><AiIcon name={icon}/><span>{label}</span></li>)}</ul>
      </div></section>
      <section className="fd-overview" aria-labelledby="aia-overview-title"><div className="wrap fd-wrap fd-overview-grid"><div className="aia-art aia-overview-art" aria-hidden="true"/><div className="fd-overview-copy"><p className="fd-label">Overview</p><h2 id="aia-overview-title">Intelligent Automation for <span className="aia-gradient">Modern Businesses</span></h2><p>We design and implement AI-driven automation solutions that streamline operations, reduce manual work and unlock new growth opportunities across your business.</p><ul>{["Automate repetitive & time-consuming tasks","Leverage AI for smarter workflows & insights","Integrate seamlessly with your existing tools & systems"].map(item=><li key={item}><span aria-hidden="true">✓</span>{item}</li>)}</ul></div></div></section>
      <ServiceCards category={category} cards={[
        ...services.map((s, index)=>({title:s.title, description:s.description, href:destination(s.slug,s.title), icon:<AiIcon name={s.icon}/>, tone:serviceCardTone(s.icon,index)})),
        ...categoryServiceCards(category,extraServices),
      ]}/>
      <WebTechStack service={category.name} groups={getStackGroups(category)}/>
      <WebDevelopmentProcess service={category.name} steps={getProcessSteps()}/>
      <ServiceUseCasePanels panels={getUseCasePanels(category)}/>
      <ServiceIndustryShowcase category={category} panels={getUseCasePanels(category)}/>
    </div>
    <WhyPyOps/>
    <div className="fd-page bd-page bd-lower aia-page">
      <WebClientTestimonial/>
      <WebContact service={category.name}/>
      <section className="bd-questions" aria-labelledby="aia-faq-title"><div className="wrap fd-wrap bd-faq-layout">
        <div className="bd-faq-copy"><p className="fd-label">Frequently Asked Questions</p><h2 id="aia-faq-title">FAQs</h2><p>Find quick answers to common questions about our AI automation services.</p></div>
        <div className="bd-faq-list">{faqs.map(([q,a])=><details key={q} name="ai-faq"><summary><span>{q}</span><span className="bd-plus" aria-hidden="true"/></summary><p>{a}</p></details>)}</div>
        <aside className="bd-consult"><div><AiIcon name="chip"/><h2>Let’s Automate Your Business with AI</h2></div><p>Share your requirements and get a custom AI automation solution today.</p><Link href={quote(category.name)}>Get a Free Consultation <span aria-hidden="true">→</span></Link></aside>
      </div></section>
    </div>
  </>;
}
