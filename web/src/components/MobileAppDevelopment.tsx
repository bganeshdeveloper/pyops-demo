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
  ["Flutter","flutter-app-development"],["React Native",""],["Swift","ios-app-development"],["Kotlin","android-app-development"],["Java","android-app-development"],["Dart","flutter-app-development"],["Android","android-app-development"],["iOS","ios-app-development"],["Firebase","api-integration"],["AWS",""],["GitHub",""],["CI/CD",""],
] as const;
const benefits = [["phone","Native & Cross-Platform"],["bolt","High Performance"],["shield","Secure & Scalable"],["people","User-Centric Design (UX/UI)"],["settings","End-to-End Development"]];
const services = [
  {icon:"phone",title:"Custom Mobile App Development",description:"End-to-end app development tailored to your business goals."},
  {icon:"iOS",title:"iOS App Development",description:"High-quality, secure and performance-driven iOS apps with Swift.",slug:"ios-app-development"},
  {icon:"Android",title:"Android App Development",description:"Robust and scalable Android applications using Kotlin or Java.",slug:"android-app-development"},
  {icon:"Flutter",title:"Cross-Platform App Development",description:"Cost-effective Flutter apps for iOS and Android.",slug:"cross-platform-applications"},
  {icon:"React Native",title:"React Native App Development",description:"Build native-like apps with a shared codebase."},
  {icon:"settings",title:"App Modernization & Maintenance",description:"Upgrade, enhance and maintain existing applications.",slug:"app-maintenance-and-updates"},
  {icon:"network",title:"Third-Party Integration",description:"Payments, maps, chat, analytics and other business integrations.",slug:"api-integration"},
  {icon:"rocket",title:"App Deployment & Support",description:"App Store and Play Store release assistance and ongoing support."},
];
const processSteps = [
  ["search","Discover","Understand goals and requirements."],
  ["clipboard","Plan","Define features, tech stack and timeline."],
  ["pen","Design","Create intuitive UI/UX prototypes."],
  ["code","Develop","Build and integrate the application."],
  ["shield","Test","Check quality, security and performance."],
  ["rocket","Deploy & Support","Publish to app stores and provide agreed support."],
];
const apps = [["phone","Business Apps","business-management-apps"],["cart","E-commerce Apps","e-commerce-mobile-apps"],["people","On-Demand Apps","on-demand-service-apps"],["building","Enterprise Apps",""]];
const industries = [["graduation","Education"],["heart","Healthcare"],["cart","Retail & E-commerce"],["database","Finance"],["truck","Logistics"],["factory","Manufacturing"]];
const faqs = [
  ["Should I choose a native or cross-platform mobile app?","Native development is useful for platform-specific features or demanding performance. Cross-platform frameworks may reduce duplicated effort. We recommend an approach based on your goals, budget and technical requirements."],
  ["How long does it take to develop a mobile app?","Timing depends on the feature set, integrations, design complexity, testing and release requirements. We agree on milestones and a delivery estimate after discovery."],
  ["Can you publish the app to the App Store and Play Store?","We can assist with store setup, release builds and submission under your developer accounts. Approval and review timelines depend on each store."],
  ["Will you provide post-launch support and maintenance?","We can agree on a support plan covering updates, monitoring, bug fixes and improvements after release."],
];
const paths:Record<string,string> = {
  settings:"M11 2h2l1 3 3 1 3-1 2 2-1 3 1 2-1 2 1 3-2 2-3-1-3 1-1 3h-2l-1-3-3-1-3 1-2-2 1-3-1-2 1-2-1-3 2-2 3 1 3-1zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z",
  network:"M6 12l12-6M6 12l12 6M6 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM18 3a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM18 15a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
  database:"M3 6c0-5 18-5 18 0s-18 5-18 0zM3 6v12c0 5 18 5 18 0V6M3 12c0 5 18 5 18 0",
  clipboard:"M8 4H5v17h14V4h-3M9 2h6v5H9zM8 11h8m-8 4h8m-8 3h5",
  message:"M21 11a9 9 0 01-9 9 9 9 0 01-4-.9L3 21l1.5-5A9 9 0 1121 11zM8 11h.01m4 0h.01m4 0h.01",
  send:"M2 11 22 3l-7 19-4-8-9-3zm9 3 6-6",
};
function MobileIcon({name}:{name:string}) {
  return paths[name] ? <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]}/></svg> : <Icon name={name}/>;
}
function MobileLogo({name}:{name:string}) {
  const local:Record<string,string>={Java:"java",Dart:"dart",iOS:"apple","CI/CD":"devops"};
  return local[name]?<img className="technology-logo" src={`/technology-icons/${local[name]}.svg`} width={32} height={32} alt="" aria-hidden="true" decoding="async"/>:<TechnologyLogo name={name}/>;
}
function MobileHeroArt() {
  return <div className="ma-hero-art" aria-hidden="true">
    <div className="ma-art-halo"/><div className="ma-platform"/>
    <div className="ma-device ma-ios"><div className="ma-screen"><MobileLogo name="iOS"/></div></div>
    <div className="ma-device ma-android"><div className="ma-screen"><MobileLogo name="Android"/></div></div>
    {["Flutter","Kotlin","Swift","React Native"].map((name,i)=><span className={`ma-float ma-float-${i}`} key={name}><MobileLogo name={name}/></span>)}
  </div>;
}
function MobileOverviewArt() {
  return <div className="ma-overview-art" aria-hidden="true"><div className="ma-overview-halo"/>
    <div className="ma-overview-phone ma-device"><div className="ma-overview-screen">
      <div className="ma-ui-top"><i/><i/></div><div className="fd-browser-image ma-ui-image"/>
      <div className="ma-ui-lines"><i/><i/></div><div className="ma-ui-tiles">{["layout","heart","chart"].map(n=><span key={n}><MobileIcon name={n}/></span>)}</div>
      <div className="ma-ui-lines"><i/><i/><i/></div><div className="ma-ui-nav"><i/><i/><i/></div>
    </div></div>
    <span className="ma-art-chip ma-art-gear"><MobileIcon name="settings"/></span><span className="ma-art-chip ma-art-code"><MobileIcon name="code"/></span>
  </div>;
}
function Heading({label,title,description,id}:{label:string;title:string;description?:string;id:string}) {
  return <header className="fd-heading"><p className="fd-label">{label}</p><h2 id={id}>{title}</h2>{description&&<p>{description}</p>}</header>;
}
export function getStackGroups(category:Category) {
  const quote=(name:string)=>`/quote?service=${encodeURIComponent(name)}`;
  const existing=new Set(category.services.map(s=>s.slug));
  const destination=(slug:string|undefined,name:string)=>slug&&existing.has(slug)?`/services/${category.slug}/${slug}`:quote(name);
  return groupServiceTools(technologies.map(([name,slug])=>({name,href:destination(slug,`${name} Mobile App Development`),visual:<MobileLogo name={name}/>})),[{"title":"Cross-Platform Frameworks","icon":"phone","tone":"purple","start":0,"end":2},{"title":"Programming Languages","icon":"code","tone":"blue","start":2,"end":6},{"title":"Platforms & App Services","icon":"stack","tone":"teal","start":6,"end":9},{"title":"Cloud & Delivery","icon":"cloud","tone":"orange","start":9,"end":12}]);
}
export function getProcessSteps() {return serviceProcess(processSteps,name=><MobileIcon name={name}/>);}

export function getUseCasePanels(category:Category):UseCasePanel[] {
  const quote=(name:string)=>`/quote?service=${encodeURIComponent(name)}`;
  const existing=new Set(category.services.map(s=>s.slug));
  const destination=(slug:string|undefined,name:string)=>slug&&existing.has(slug)?`/services/${category.slug}/${slug}`:quote(name);
  return [{title:"Types of Apps",accent:"We Build",description:"Build intuitive mobile experiences for business and everyday needs.",icon:<PanelIcon name="phone"/>,tiles:apps.map(([icon,label,slug])=>({label,href:destination(slug,`Mobile App Development – ${label}`),icon:<MobileIcon name={icon}/>}))},
    industryPanel(industries.map(([icon,label])=>({label,href:label==="Education"?destination("educational-applications",label):"/industries",icon:<MobileIcon name={icon}/>})))];
}

export default function MobileAppDevelopment({category}:{category:Category}) {
  const path=`/services/${category.slug}`;
  const quote=(name:string)=>`/quote?service=${encodeURIComponent(name)}`;
  const existing=new Set(category.services.map(s=>s.slug));
  const destination=(slug:string|undefined,name:string)=>slug&&existing.has(slug)?`${path}/${slug}`:quote(name);
  const visible=new Set<string>([...technologies.map(([,slug])=>slug),...services.flatMap(s=>s.slug?[s.slug]:[]),...apps.map(([, ,slug])=>slug),"educational-applications"]);
  const extraServices=category.services.filter(s=>!visible.has(s.slug));
  return <>
    <JsonLd data={{"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[["Home","/"],["Services","/services"],[category.name,path]].map(([name,url],i)=>({"@type":"ListItem",position:i+1,name,item:site.url+url}))}}/>
    <div className="fd-page bd-page ma-page">
      <section className="fd-hero bd-hero" aria-labelledby="ma-title"><div className="wrap fd-wrap">
        <nav className="fd-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">›</span><Link href="/services">Services</Link><span aria-hidden="true">›</span><span aria-current="page">{category.name}</span></nav>
        <div className="fd-hero-grid"><div className="fd-hero-copy"><p className="fd-label">Service</p><h1 id="ma-title">Mobile App <span>Development</span></h1><p>Build high-performance, secure and user-friendly mobile applications that deliver real business value.</p><div className="fd-actions"><Link href={quote(category.name)} className="fd-primary">Get Started <span aria-hidden="true">→</span></Link><Link className="fd-secondary" href={`/contact?service=${encodeURIComponent(category.name)}`}><MobileIcon name="message"/>Talk to Our Experts</Link></div></div><MobileHeroArt/></div>
        <ul className="fd-benefits" aria-label="Mobile app development benefits">{benefits.map(([icon,label])=><li key={label}><MobileIcon name={icon}/><span>{label}</span></li>)}</ul>
      </div></section>
      <section className="fd-overview" aria-labelledby="ma-overview-title"><div className="wrap fd-wrap fd-overview-grid"><MobileOverviewArt/><div className="fd-overview-copy"><p className="fd-label">Overview</p><h2 id="ma-overview-title">Modern <span className="ma-gradient">Mobile App Solutions</span> for Every Business</h2><p>We design and develop intuitive, feature-rich mobile apps tailored to your business needs — from startups to large enterprises, across iOS and Android.</p><ul>{["Custom, scalable and future-ready mobile apps","Engaging UI/UX for exceptional user experiences","Seamless integration with APIs, cloud and third-party services"].map(item=><li key={item}><span aria-hidden="true">✓</span>{item}</li>)}</ul></div></div></section>
      <ServiceCards category={category} cards={[
        ...services.map((s, index)=>({title:s.title, description:s.description, href:destination(s.slug,s.title), icon:["iOS","Android","Flutter","React Native"].includes(s.icon)?<MobileLogo name={s.icon}/>:<MobileIcon name={s.icon}/>, tone:serviceCardTone(s.icon,index)})),
        ...categoryServiceCards(category,extraServices),
      ]}/>
      <WebTechStack service={category.name} groups={getStackGroups(category)}/>
      <WebDevelopmentProcess service={category.name} steps={getProcessSteps()}/>
    </div>
    <WhyPyOps/>
    <div className="fd-page bd-page bd-lower ma-page">
      <ServiceUseCasePanels panels={getUseCasePanels(category)}/>
      <ServiceIndustryShowcase category={category} panels={getUseCasePanels(category)}/>
      <WebClientTestimonial/>
      <WebContact service={category.name}/>
      <section className="bd-questions" aria-labelledby="ma-faq-title"><div className="wrap fd-wrap bd-faq-layout">
        <div className="bd-faq-copy"><p className="fd-label">Frequently Asked Questions</p><h2 id="ma-faq-title">FAQs</h2><p>Quick answers to common questions about our mobile app development services.</p></div>
        <div className="bd-faq-list">{faqs.map(([q,a])=><details key={q} name="mobile-app-faq"><summary><span>{q}</span><span className="bd-plus" aria-hidden="true"/></summary><p>{a}</p></details>)}</div>
        <aside className="bd-consult"><div><MobileIcon name="send"/><h2>Let’s Build Your Mobile App</h2></div><p>Have an app idea? Discuss your requirements with our experts today.</p><Link href={quote(category.name)}>Get a Free Consultation <span aria-hidden="true">→</span></Link></aside>
      </div></section>
    </div>
  </>;
}
