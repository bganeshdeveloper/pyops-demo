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
  ["Figma","figma","figma-design"],["Adobe XD","adobe-xd","wireframing-and-prototyping"],["Sketch","sketch","website-ui-ux-design"],["Photoshop","photoshop","graphic-design"],["Illustrator","illustrator","brand-identity"],["InVision","invision","wireframing-and-prototyping"],["Balsamiq","balsamiq","wireframing-and-prototyping"],["Maze","maze",""],["Zeplin","zeplin","figma-design"],["Miro","miro",""],
] as const;
const benefits = [["person","User-Centric Approach"],["stack","Modern & Visually Appealing"],["phone","Responsive & Accessible"],["target","Conversion Focused"],["rocket","Product Ready Designs"]];
const services = [
  {icon:"monitor",title:"UI/UX Design Consulting",description:"Strategy, audits and design roadmaps for digital products."},
  {icon:"brush",title:"Product UI/UX Design",description:"End-to-end design for web and mobile applications.",slug:"figma-design"},
  {icon:"wireframe",title:"Wireframing & Prototyping",description:"Interactive wireframes and clickable prototypes.",slug:"wireframing-and-prototyping"},
  {icon:"phone",title:"Mobile App UI/UX Design",description:"Engaging and user-friendly interfaces for iOS and Android.",slug:"mobile-app-ui-ux-design"},
  {icon:"layout",title:"Web Application Design",description:"Modern, responsive and scalable web interfaces.",slug:"website-ui-ux-design"},
  {icon:"stack",title:"Design System & Style Guide",description:"Reusable components and consistent design standards.",slug:"brand-identity"},
  {icon:"people",title:"UX Research & User Testing",description:"User insights, usability testing and experience optimization."},
  {icon:"refresh",title:"UI/UX Redesign & Modernization",description:"Improve existing products with a fresh, modern experience."},
];
const processSteps = [
  ["search","Discover","Understand business goals, users and requirements."],
  ["chart","Research","User research, competitor analysis and insights."],
  ["bulb","Ideate","Define user flows, IA and design concepts."],
  ["pen","Design","Create intuitive & visually appealing UI designs."],
  ["play","Prototype & Test","Build interactive prototypes and validate with users."],
  ["stack","Deliver","Handoff, design assets and ongoing design support."],
];
const types = [["monitor","Website UI/UX","website-ui-ux-design"],["phone","Mobile App Design","mobile-app-ui-ux-design"],["grid","Web App Design","website-ui-ux-design"],["settings","SaaS Product Design",""],["stack","Dashboard & Admin UI","dashboard-design"],["crown","Design Systems","brand-identity"]];
const industries = [["graduation","Education"],["heart","Healthcare"],["cart","E-commerce"],["bank","Finance"],["factory","Manufacturing"],["building","Real Estate"]];
const faqs = [
  ["What’s the difference between UI and UX design?","UI design focuses on the visual and interactive interface, while UX design focuses on the overall experience, including usability, user needs and how easily people complete their goals."],
  ["Do you design for both web and mobile applications?","Yes. We design responsive websites, web applications and mobile experiences tailored to the intended users and platforms."],
  ["Will you conduct user research and testing?","We can include interviews, usability research and prototype testing based on the project scope, target audience and available resources."],
  ["Can you redesign my existing product or website?","Yes. We can review your existing experience, identify usability and visual issues, and design a practical modernization plan aligned with your brand and business goals."],
];
const paths:Record<string,string> = {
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
function DesignIcon({name}:{name:string}) {return paths[name]?<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]}/></svg>:<Icon name={name}/>;}
function DesignLogo({name}:{name:string}) {return <img className="technology-logo" src={`/technology-icons/ui-ux/${name}.svg`} width={36} height={36} alt="" aria-hidden="true" decoding="async"/>;}
function Heading({label,title,id}:{label:string;title:string;id:string}) {return <header className="fd-heading"><p className="fd-label">{label}</p><h2 id={id}>{title}</h2></header>;}
export function getStackGroups(category:Category) {
  const quote=(name:string)=>`/quote?service=${encodeURIComponent(name)}`;
  const existing=new Set(category.services.map(s=>s.slug));
  const destination=(slug:string|undefined,name:string)=>slug&&existing.has(slug)?`/services/${category.slug}/${slug}`:quote(name);
  return groupServiceTools(technologies.map(([name,icon,slug])=>({name,href:destination(slug,`${name} UI/UX Design`),visual:<DesignLogo name={icon}/>})),[{"title":"Interface Design","icon":"layout","tone":"purple","start":0,"end":3},{"title":"Creative & Prototyping Tools","icon":"design","tone":"blue","start":3,"end":6},{"title":"Testing & Collaboration","icon":"people","tone":"teal","start":6,"end":10}]);
}
export function getProcessSteps() {return serviceProcess(processSteps,name=><DesignIcon name={name}/>);}

export function getUseCasePanels(category:Category):UseCasePanel[] {
  const quote=(name:string)=>`/quote?service=${encodeURIComponent(name)}`;
  const existing=new Set(category.services.map(s=>s.slug));
  const destination=(slug:string|undefined,name:string)=>slug&&existing.has(slug)?`/services/${category.slug}/${slug}`:quote(name);
  return [{title:"Types of Design",accent:"We Offer",description:"Design intuitive, accessible experiences across digital touchpoints.",icon:<PanelIcon name="design"/>,tiles:types.map(([icon,label,slug])=>({label,href:destination(slug,label),icon:<DesignIcon name={icon}/>}))},
    industryPanel(industries.map(([icon,label])=>({label,href:"/industries",icon:<DesignIcon name={icon}/>})))];
}

export default function UiUxDesign({category}:{category:Category}) {
  const path=`/services/${category.slug}`;
  const quote=(name:string)=>`/quote?service=${encodeURIComponent(name)}`;
  const existing=new Set(category.services.map(s=>s.slug));
  const destination=(slug:string|undefined,name:string)=>slug&&existing.has(slug)?`${path}/${slug}`:quote(name);
  const visible=new Set<string>([...services.flatMap(s=>s.slug?[s.slug]:[]),...types.map(([, ,slug])=>slug),...technologies.map(([, ,slug])=>slug)]);
  const extraServices=category.services.filter(s=>!visible.has(s.slug));
  return <>
    <JsonLd data={{"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[["Home","/"],["Services","/services"],[category.name,path]].map(([name,url],i)=>({"@type":"ListItem",position:i+1,name,item:site.url+url}))}}/>
    <div className="fd-page bd-page uxd-page">
      <section className="fd-hero" aria-labelledby="uxd-title"><div className="wrap fd-wrap">
        <nav className="fd-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">›</span><Link href="/services">Services</Link><span aria-hidden="true">›</span><span aria-current="page">{category.name}</span></nav>
        <div className="fd-hero-grid"><div className="fd-hero-copy"><p className="fd-label">Service</p><h1 id="uxd-title">UI/UX <span>Design</span></h1><p>Create intuitive, engaging and user-centric digital experiences that drive business results.</p><div className="fd-actions"><Link href={quote(category.name)} className="fd-primary">Get Started <span aria-hidden="true">→</span></Link><Link className="fd-secondary" href={`/contact?service=${encodeURIComponent(category.name)}`}><DesignIcon name="message"/>Talk to Our Experts</Link></div></div><div className="uxd-art uxd-hero-art" aria-hidden="true"/></div>
        <ul className="fd-benefits" aria-label="UI/UX design benefits">{benefits.map(([icon,label])=><li key={label}><DesignIcon name={icon}/><span>{label}</span></li>)}</ul>
      </div></section>
      <section className="fd-overview" aria-labelledby="uxd-overview-title"><div className="wrap fd-wrap fd-overview-grid"><div className="uxd-art uxd-overview-art" aria-hidden="true"/><div className="fd-overview-copy"><p className="fd-label">Overview</p><h2 id="uxd-overview-title">Design Experiences <span className="uxd-gradient">People Love</span></h2><p>We combine user research, creativity and usability best practices to design seamless, accessible and high-impact digital experiences for web, mobile and enterprise applications.</p><ul>{["Intuitive and goal-driven user experiences","Modern, consistent and brand-aligned interfaces","Designs that improve engagement and conversions"].map(item=><li key={item}><span aria-hidden="true">✓</span>{item}</li>)}</ul></div></div></section>
      <ServiceCards category={category} cards={[
        ...services.map((s, index)=>({title:s.title, description:s.description, href:destination(s.slug,s.title), icon:<DesignIcon name={s.icon}/>, tone:serviceCardTone(s.icon,index)})),
        ...categoryServiceCards(category,extraServices),
      ]}/>
      <WebTechStack service={category.name} groups={getStackGroups(category)}/>
      <WebDevelopmentProcess service={category.name} steps={getProcessSteps()}/>
      <ServiceUseCasePanels panels={getUseCasePanels(category)}/>
      <ServiceIndustryShowcase category={category} panels={getUseCasePanels(category)}/>
    </div>
    <WhyPyOps/>
    <div className="fd-page bd-page bd-lower uxd-page">
      <WebClientTestimonial/>
      <WebContact service={category.name}/>
      <section className="bd-questions" aria-labelledby="uxd-faq-title"><div className="wrap fd-wrap bd-faq-layout">
        <div className="bd-faq-copy"><p className="fd-label">Frequently Asked Questions</p><h2 id="uxd-faq-title">FAQs</h2><p>Find quick answers to common questions about our UI/UX design services.</p></div>
        <div className="bd-faq-list">{faqs.map(([q,a])=><details key={q} name="uiux-faq"><summary><span>{q}</span><span className="bd-plus" aria-hidden="true"/></summary><p>{a}</p></details>)}</div>
        <aside className="bd-consult"><div><DesignIcon name="bezier"/><h2>Let’s Design Your Next Product</h2></div><p>Share your idea and let’s create a powerful user experience together.</p><Link href={quote(category.name)}>Get a Free Consultation <span aria-hidden="true">→</span></Link></aside>
      </div></section>
    </div>
  </>;
}
