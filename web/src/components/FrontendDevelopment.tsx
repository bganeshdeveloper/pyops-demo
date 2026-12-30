import Link from "next/link";
import ServicePageContent from "./ServicePageContent";
import ServicePageFaq from "./ServicePageFaq";
import { Icon } from "./Icon";
import { TechnologyLogo } from "./TechnologyLogo";
import { JsonLd } from "./ui";
import { defaultUseCasePanels } from "./ServiceUseCasePanels";
import ServiceCards, { categoryServiceCards, serviceCardTone } from "./ServiceCards";
import { groupServiceTools, serviceProcess } from "./ServiceSectionHelpers";
import { site } from "@/lib/site";
import type { Category } from "@/lib/content";

const tech = [
  ["React","reactjs-development"],["Next.js","nextjs-development"],["Angular","angular-development"],["Vue.js","vuejs-development"],
  ["TypeScript","typescript-development"],["JavaScript","javascript-development"],["HTML5","html5-and-css3"],["CSS3","html5-and-css3"],["Tailwind CSS","tailwind-css"],["Bootstrap","bootstrap"],
] as const;
const benefits = [
  ["rocket","High Performance & Fast"],["phone","Fully Responsive"],["stack","Modern Tech Stack"],["layout","Pixel-Perfect UI/UX"],["cube","Scalable & Maintainable"],
];
const solutions = [
  {icon:"monitor",title:"Custom UI Development",description:"Pixel-precise, brand-focused interfaces designed around your business.",slug:"responsive-ui-ux-implementation"},
  {icon:"design",title:"SPA & Web App Development",description:"Dynamic, fast and scalable single-page applications.",slug:"reactjs-development"},
  {icon:"chart",title:"Frontend Modernization",description:"Upgrade legacy interfaces to modern, maintainable frameworks."},
  {icon:"phone",title:"Responsive Web Design",description:"Consistent experiences across desktops, tablets and mobile devices.",slug:"responsive-ui-ux-implementation"},
  {icon:"settings",title:"UI Integration & API Binding",description:"Smooth integration with RESTful and third-party APIs."},
  {icon:"bolt",title:"Performance Optimization",description:"Faster loading, efficient rendering and a smoother user experience."},
];
const steps = [
  ["search","Discover","Understand your goals and requirements."],
  ["clipboard","Plan","Define architecture, stack and delivery milestones."],
  ["pen","Design","Create intuitive, modern UI/UX."],
  ["code","Develop","Build responsive and scalable frontend components."],
  ["shield","Test","Check quality, performance and cross-device compatibility."],
  ["rocket","Deploy & Support","Launch with agreed handover and ongoing support."],
];

const customPaths: Record<string,string> = {
  monitor:"M3 4h18v13H3zM8 21h8m-4-4v4M7 8h10",
  settings:"M11 2h2l1 3 3 1 3-1 2 2-1 3 1 2-1 2 1 3-2 2-3-1-3 1-1 3h-2l-1-3-3-1-3 1-2-2 1-3-1-2 1-2-1-3 2-2 3 1 3-1z M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z",
  clipboard:"M8 4H5v17h14V4h-3M9 2h6v5H9zM8 11h8m-8 4h8m-8 3h5",
  message:"M21 11a9 9 0 0 1-9 9 9 9 0 0 1-4-.9L3 21l1.5-5A9 9 0 1 1 21 11zM8 11h.01m4 0h.01m4 0h.01",
};
function FrontendIcon({name}:{name:string}) {
  return customPaths[name] ? <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={customPaths[name]}/></svg> : <Icon name={name}/>;
}
function FrontendLogo({name}:{name:string}) {
  if(name==="CSS3"||name==="Bootstrap") return <img className="technology-logo" src={`/technology-icons/${name==="CSS3"?"css3":"bootstrap"}.svg`} width={32} height={32} alt="" aria-hidden="true" decoding="async"/>;
  return <TechnologyLogo name={name}/>;
}

function BrowserWindow({className=""}:{className?:string}) {
  return <span className={`fd-browser ${className}`}><span className="fd-browser-top"><i/><i/><i/></span><span className="fd-browser-content"><span className="fd-browser-image"/><span className="fd-browser-copy"><i/><i/><i/></span><span className="fd-browser-bottom"><i/><i/><i/><i/></span></span></span>;
}
function HeroArt() {
  return <div className="fd-hero-art" aria-hidden="true">
    <div className="fd-art-halo"/>
    <div className="fd-laptop"><div className="fd-laptop-screen"><span className="fd-laptop-top"><i/><i/><i/></span><div className="fd-editor"><span className="fd-editor-code">{Array.from({length:9},(_,i)=><i key={i}/>)}</span><BrowserWindow/></div></div><div className="fd-laptop-base"><i/></div></div>
    {["React","Next.js","Angular","Vue.js","TypeScript","CSS3","HTML5"].map((name,i)=><span key={name} className={`fd-float fd-float-${i}`}><FrontendLogo name={name}/></span>)}
  </div>;
}

function OverviewArt() {
  return <div className="fd-overview-art" aria-hidden="true"><span className="fd-overview-halo"/><BrowserWindow className="fd-window-back"/><BrowserWindow className="fd-window-middle"/><BrowserWindow className="fd-window-front"/><span className="fd-pointer"/></div>;
}


export function getStackGroups(category:Category) {
  const quote=(name:string)=>`/quote?service=${encodeURIComponent(name)}`;
  const existing=new Set(category.services.map(s=>s.slug));
  const destination=(slug:string|undefined,name:string)=>slug&&existing.has(slug)?`/services/${category.slug}/${slug}`:quote(name);
  return groupServiceTools(tech.map(([name,slug])=>({name,href:destination(slug,`${name} Development`),visual:<FrontendLogo name={name}/>})),[{"title":"Frontend Frameworks","icon":"code","tone":"purple","start":0,"end":4},{"title":"Programming Languages","icon":"code","tone":"blue","start":4,"end":6},{"title":"Styling & UI","icon":"layout","tone":"teal","start":6,"end":10}]);
}
export function getProcessSteps() {return serviceProcess(steps,name=><FrontendIcon name={name}/>);}

export const getUseCasePanels = defaultUseCasePanels;

export const faqs = [
  ["Which frontend technologies do you work with?", "We choose the appropriate frontend technology for the project, with options such as React, Next.js, Angular, Vue.js, TypeScript and Tailwind CSS."],
  ["Will my interface support mobile and desktop devices?", "We design responsive interfaces and agree the browsers, screen sizes and usability checks to be included in testing."],
  ["Can you connect a new frontend to an existing backend?", "We review your existing endpoints, authentication and data requirements, then plan and test the integrations."],
  ["Can you improve an existing frontend?", "We assess the current UI, performance and maintainability, then agree the scope of modernization or incremental improvements."],
];

export default function FrontendDevelopment({category}:{category:Category}) {
  const path=`/services/${category.slug}`;
  const quote=(name:string)=>`/quote?service=${encodeURIComponent(name)}`;
  const existing=new Set(category.services.map(s=>s.slug));
  const destination=(slug:string|undefined,name:string)=>slug&&existing.has(slug)?`${path}/${slug}`:quote(name);
  const featured=new Set<string>([...tech.map(([,slug])=>slug),...solutions.flatMap(s=>s.slug?[s.slug]:[])]);
  const extraServices=category.services.filter(s=>!featured.has(s.slug));
  return <>
    <JsonLd data={{"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[["Home","/"],["Services","/services"],[category.name,path]].map(([name,url],i)=>({"@type":"ListItem",position:i+1,name,item:site.url+url}))}}/>
    <div className="fd-page">
      <section className="fd-hero" aria-labelledby="fd-title">
        <div className="wrap fd-wrap">
          <nav className="fd-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">›</span><Link href="/services">Services</Link><span aria-hidden="true">›</span><span aria-current="page">{category.name}</span></nav>
          <div className="fd-hero-grid">
            <div className="fd-hero-copy"><p className="fd-label">Service</p><h1 id="fd-title">Frontend <span>Development</span></h1><p>Build fast, responsive and user-friendly web applications with modern frontend technologies that deliver exceptional user experiences.</p><div className="fd-actions"><Link href={quote(category.name)} className="fd-primary">Get Started <span aria-hidden="true">→</span></Link><Link href={`/contact?service=${encodeURIComponent(category.name)}`} className="fd-secondary"><FrontendIcon name="message"/>Talk to Our Experts</Link></div></div>
            <HeroArt/>
          </div>
          <ul className="fd-benefits" aria-label="Frontend development benefits">{benefits.map(([icon,label])=><li key={label}><FrontendIcon name={icon}/><span>{label}</span></li>)}</ul>
        </div>
      </section>
      <section className="fd-overview" aria-labelledby="fd-overview-title"><div className="wrap fd-wrap fd-overview-grid">
        <OverviewArt/>
        <div className="fd-overview-copy"><p className="fd-label">Overview</p><h2 id="fd-overview-title">Modern Frontend Solutions for Scalable Web Apps</h2><p>We create engaging, accessible and high-performing interfaces using modern frontend frameworks. From dynamic web apps to enterprise dashboards, we focus on clean code, thoughtful design and seamless user experiences.</p><ul>{["User-centric, intuitive interfaces","Optimized for performance and speed","Seamless integration with backend systems"].map(item=><li key={item}><span aria-hidden="true">✓</span>{item}</li>)}</ul></div>
      </div></section>
    </div>
    <ServicePageContent
      category={category}
      cards={<ServiceCards category={category} cards={[
        ...solutions.map((s, index)=>({title:s.title, description:s.description, href:destination(s.slug,s.title), icon:<FrontendIcon name={s.icon}/>, tone:serviceCardTone(s.icon,index)})),
        ...categoryServiceCards(category,extraServices),
      ]}/>}
      panels={getUseCasePanels(category)}
      steps={getProcessSteps()}
      groups={getStackGroups(category)}
      upperClassName="fd-page"
      lowerClassName="fd-page"
      faq={<ServicePageFaq service={category.name} categoryName={category.name} categoryQuestions={faqs}/>}
    />
  </>;
}
