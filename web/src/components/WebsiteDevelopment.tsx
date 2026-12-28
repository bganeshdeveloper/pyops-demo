import Link from "next/link";
import { Icon } from "./Icon";
import WebIndustrySolutions from "./WebIndustrySolutions";
import WebDevelopmentProcess from "./WebDevelopmentProcess";
import WebTechStack from "./WebTechStack";
import WhyPyOps from "./WhyPyOps";
import ServiceUseCasePanels, { defaultUseCasePanels } from "./ServiceUseCasePanels";
import ServiceCards from "./ServiceCards";
import WebClientTestimonial from "./WebClientTestimonial";
import WebContact from "./WebContact";
import WebDevelopmentFaq from "./WebDevelopmentFaq";
import { JsonLd } from "./ui";
import { site } from "@/lib/site";
import type { Category } from "@/lib/content";

const serviceStyles: Record<string, { icon: string; tone: string }> = {
  "custom-website-development": { icon: "layout", tone: "blue" },
  "business-and-corporate-websites": { icon: "building", tone: "violet" },
  "e-commerce-website-development": { icon: "cart", tone: "green" },
  "dynamic-website-development": { icon: "database", tone: "orange" },
  "landing-page-development": { icon: "layout", tone: "blue" },
  "custom-cms-development": { icon: "file", tone: "pink" },
  "web-application-development": { icon: "code", tone: "violet" },
  "progressive-web-applications-pwa": { icon: "stack", tone: "teal" },
  "website-redesign-and-modernization": { icon: "refresh", tone: "blue" },
  "website-maintenance-and-support": { icon: "tools", tone: "blue" },
};

const extraPaths: Record<string, string> = {
  database: "M3 6c0-5 18-5 18 0s-18 5-18 0zM3 6v12c0 5 18 5 18 0V6M3 12c0 5 18 5 18 0",
  file: "M5 3h9l5 5v13H5zM14 3v6h5",
  refresh: "M20 7v5h-5M4 17v-5h5M20 12a8 8 0 0 0-14-5M4 12a8 8 0 0 0 14 5",
  tools: "M4 4l5 5m6 6 5 5M5 19l12-12M3 5l2-2 3 3-2 2zM15 5a5 5 0 0 0 5 5l-3-3 3-3a5 5 0 0 0-5 1zM3 19l2 2 3-3-2-2z",
};
function ServiceIcon({ name }: { name: string }) {
  return extraPaths[name] ? <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={extraPaths[name]}/></svg> : <Icon name={name}/>;
}

function WebArtwork() {
  return <div className="wd-art" aria-hidden="true">
    <div className="wd-art-orbit"/>
    <div className="wd-art-code"><div className="wd-code-controls"><i/><i/><i/></div><div className="wd-code-lines">{Array.from({length:8},(_,i)=><i key={i}/>)}</div></div>
    <div className="wd-art-device">
      <div className="wd-screen"><div className="wd-browser-bar"><i/><i/><i/><span/></div><div className="wd-browser-content"><div className="wd-web-lines"><i/><i/><i/><i/></div><div className="wd-web-picture"><span/></div><div className="wd-web-tile"><i/><i/></div><div className="wd-web-tile"><i/><i/></div><div className="wd-web-tile"><i/><i/></div></div></div>
      <div className="wd-device-base"><div/><span/></div>
    </div>
    <span className="wd-art-float wd-art-float-code"><Icon name="code"/></span>
    <span className="wd-art-float wd-art-float-globe"><Icon name="globe"/></span>
    <span className="wd-art-float wd-art-float-cloud"><Icon name="cloud"/></span>
  </div>;
}

export default function WebsiteDevelopment({ category }: { category: Category }) {
  const path = `/services/${category.slug}`;
  return <>
    <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [["Home","/"],["Services","/services"],[category.name,path]].map(([name,url],i)=>({"@type":"ListItem",position:i+1,name,item:site.url+url})) }}/>
    <section className="wd-hero" aria-labelledby="wd-title">
      <div className="wrap wd-hero-inner">
        <div className="wd-hero-copy">
          <nav className="wd-crumbs" aria-label="Breadcrumb"><Link href="/"><Icon name="home"/>Home</Link><span aria-hidden="true">/</span><Link href="/services">Services</Link><span aria-hidden="true">/</span><span aria-current="page">{category.name}</span></nav>
          <p className="wd-kicker"><Icon name="code"/>Web Development Services</p>
          <h1 id="wd-title">Website <span>Development</span></h1>
          <p className="wd-intro">{category.intro}</p>
          <ul className="wd-benefits">{[["bolt","Fast & Secure"],["stack","Scalable & Flexible"],["layout","Responsive Design"],["shield","Ongoing Support"]].map(([icon,label])=><li key={label}><Icon name={icon}/>{label}</li>)}</ul>
          <div className="wd-actions"><Link className="wd-primary" href={`/quote?service=${encodeURIComponent(category.name)}`}>Enquire about {category.name}<span aria-hidden="true">→</span></Link><Link className="wd-secondary" href="/contact"><Icon name="calendar"/>Request a Consultation</Link></div>
        </div>
        <WebArtwork/>
      </div>
    </section>
    <ServiceCards category={category} description="From custom websites to modern web applications, we build secure, scalable and business-focused web solutions tailored to your needs." cards={category.services.map(service=>{
      const { icon, tone } = serviceStyles[service.slug] ?? {icon:"layout",tone:"blue"};
      return {title:service.name,description:service.summary,href:`${path}/${service.slug}`,icon:<ServiceIcon name={icon}/>,tone};
    })}/>
    <ServiceUseCasePanels panels={defaultUseCasePanels(category)}/>
    <WebIndustrySolutions/>
    <WebDevelopmentProcess/>
    <WebTechStack/>
    <WhyPyOps/>
    <WebClientTestimonial/>
    <WebContact/>
    <WebDevelopmentFaq/>
  </>;
}
