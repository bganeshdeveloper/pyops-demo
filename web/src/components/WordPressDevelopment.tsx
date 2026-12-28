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
  ["WordPress","wordpress","custom-wordpress-websites"],["WooCommerce","woocommerce","woocommerce-development"],["PHP","php","plugin-development"],["MySQL","mysql","custom-wordpress-websites"],["JavaScript","javascript","wordpress-theme-customization"],["CSS3","css3","wordpress-theme-customization"],["HTML5","html5","wordpress-theme-customization"],["Elementor","elementor","elementor-website-development"],["Gutenberg","gutenberg","custom-wordpress-websites"],["ACF","acf","plugin-development"],["Yoast SEO","yoast-seo","wordpress-speed-optimization"],
] as const;
const benefits = [["rocket","Fast & Reliable"],["stack","Custom & Scalable"],["shield","Secure & Maintenance Ready"],["search","SEO Optimized"],["responsive","Responsive Across Devices"]];
const services = [
  {icon:"monitor",title:"Custom WordPress Development",description:"Tailored WordPress solutions to meet your business needs.",slug:"custom-wordpress-websites"},
  {icon:"brush",title:"WordPress Theme Development",description:"Unique, lightweight and brand-focused themes.",slug:"wordpress-theme-customization"},
  {icon:"plug",title:"Plugin Development & Customization",description:"Build or customize plugins for specific functionalities.",slug:"plugin-development"},
  {icon:"cart",title:"WooCommerce Development",description:"Powerful and scalable e-commerce solutions.",slug:"woocommerce-development"},
  {icon:"refresh",title:"WordPress Website Migration",description:"Safe and seamless migration to WordPress.",slug:"website-migration"},
  {icon:"gauge",title:"Performance Optimization",description:"Improve website speed, Core Web Vitals and user experience.",slug:"wordpress-speed-optimization"},
  {icon:"shield",title:"Security & Hardening",description:"Protect your site with security best practices.",slug:"wordpress-security"},
  {icon:"headset",title:"Maintenance & Support",description:"Regular updates, backups and ongoing technical support.",slug:"website-maintenance"},
];
const processSteps = [
  ["search","Discover","Understand your goals & requirements."],
  ["clipboard","Plan","Define features, structure & timeline."],
  ["palette","Design","Create a custom, user-friendly design."],
  ["code","Develop","Build & integrate on WordPress."],
  ["flask","Test","Check quality, security & performance."],
  ["rocket","Launch & Support","Deploy your site & provide agreed maintenance."],
];
const types = [["briefcase","Business Websites","custom-wordpress-websites"],["cart","E-commerce Stores","woocommerce-development"],["news","Blog & News Sites","custom-wordpress-websites"],["graduation","LMS (eLearning)",""],["people","Membership Websites",""],["folder","Portfolio Websites","elementor-website-development"]];
const industries = [["graduation","Education"],["heart","Healthcare"],["store","Retail & E-commerce"],["building","Real Estate"],["heart-hand","Non-Profit"],["settings","Corporate"]];
const faqs = [
  ["Can you build a fully custom WordPress website?","Yes. We can design and develop a WordPress website around your branding, content, workflows and functional requirements."],
  ["Do you provide WooCommerce development?","Yes. We can build and customize WooCommerce stores, including catalogues, checkout, payment integrations and store management based on your requirements."],
  ["Will my WordPress website be SEO-friendly?","We implement SEO-oriented page structure, metadata, responsive layouts and performance best practices. Search rankings depend on many factors beyond the website itself."],
  ["Do you offer ongoing maintenance and support?","We can arrange maintenance for updates, backups, security checks, performance and technical support under an agreed plan."],
];
const paths:Record<string,string> = {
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
function WordPressIcon({name}:{name:string}) {return paths[name]?<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]}/></svg>:<Icon name={name}/>;}
function WordPressLogo({name}:{name:string}) {return <img className="technology-logo" src={`/technology-icons/wordpress/${name}.svg`} width={36} height={36} alt="" aria-hidden="true" decoding="async"/>;}
function Heading({label,title,id}:{label:string;title:string;id:string}) {return <header className="fd-heading"><p className="fd-label">{label}</p><h2 id={id}>{title}</h2></header>;}
export function getStackGroups(category:Category) {
  const quote=(name:string)=>`/quote?service=${encodeURIComponent(name)}`;
  const existing=new Set(category.services.map(s=>s.slug));
  const destination=(slug:string|undefined,name:string)=>slug&&existing.has(slug)?`/services/${category.slug}/${slug}`:quote(name);
  return groupServiceTools(technologies.map(([name,icon,slug])=>({name,href:destination(slug,`${name} WordPress Development`),visual:<WordPressLogo name={icon}/>})),[{"title":"CMS & E-commerce","icon":"stack","tone":"purple","start":0,"end":2},{"title":"Web Languages & Database","icon":"code","tone":"blue","start":2,"end":7},{"title":"Page Builders & SEO","icon":"layout","tone":"teal","start":7,"end":11}]);
}
export function getProcessSteps() {return serviceProcess(processSteps,name=><WordPressIcon name={name}/>);}

export function getUseCasePanels(category:Category):UseCasePanel[] {
  const quote=(name:string)=>`/quote?service=${encodeURIComponent(name)}`;
  const existing=new Set(category.services.map(s=>s.slug));
  const destination=(slug:string|undefined,name:string)=>slug&&existing.has(slug)?`/services/${category.slug}/${slug}`:quote(name);
  return [{title:"Types of WordPress",accent:"We Build",description:"Flexible, easy-to-manage websites for different business requirements.",icon:<PanelIcon name="layout"/>,tiles:types.map(([icon,label,slug])=>({label,href:destination(slug,`${label} WordPress Development`),icon:<WordPressIcon name={icon}/>}))},
    industryPanel(industries.map(([icon,label])=>({label,href:"/industries",icon:<WordPressIcon name={icon}/>})))];
}

export default function WordPressDevelopment({category}:{category:Category}) {
  const path=`/services/${category.slug}`;
  const quote=(name:string)=>`/quote?service=${encodeURIComponent(name)}`;
  const existing=new Set(category.services.map(s=>s.slug));
  const destination=(slug:string|undefined,name:string)=>slug&&existing.has(slug)?`${path}/${slug}`:quote(name);
  const visible=new Set<string>([...services.flatMap(s=>s.slug?[s.slug]:[]),...types.map(([, ,slug])=>slug),...technologies.map(([, ,slug])=>slug)]);
  const extraServices=category.services.filter(s=>!visible.has(s.slug));
  return <>
    <JsonLd data={{"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[["Home","/"],["Services","/services"],[category.name,path]].map(([name,url],i)=>({"@type":"ListItem",position:i+1,name,item:site.url+url}))}}/>
    <div className="fd-page bd-page wpd-page">
      <section className="fd-hero" aria-labelledby="wpd-title"><div className="wrap fd-wrap">
        <nav className="fd-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">›</span><Link href="/services">Services</Link><span aria-hidden="true">›</span><span aria-current="page">{category.name}</span></nav>
        <div className="fd-hero-grid"><div className="fd-hero-copy"><p className="fd-label">Service</p><h1 id="wpd-title">WordPress <span>Development</span></h1><p>Build powerful, secure and SEO-friendly websites with our custom WordPress development services.</p><div className="fd-actions"><Link href={quote(category.name)} className="fd-primary">Get Started <span aria-hidden="true">→</span></Link><Link className="fd-secondary" href={`/contact?service=${encodeURIComponent(category.name)}`}><WordPressIcon name="message"/>Talk to Our Experts</Link></div></div><div className="wpd-art wpd-hero-art" aria-hidden="true"/></div>
        <ul className="fd-benefits" aria-label="WordPress development benefits">{benefits.map(([icon,label])=><li key={label}><WordPressIcon name={icon}/><span>{label}</span></li>)}</ul>
      </div></section>
      <section className="fd-overview" aria-labelledby="wpd-overview-title"><div className="wrap fd-wrap fd-overview-grid"><div className="wpd-art wpd-overview-art" aria-hidden="true"/><div className="fd-overview-copy"><p className="fd-label">Overview</p><h2 id="wpd-overview-title">Professional <span className="wpd-gradient">WordPress</span> Solutions for Your Business</h2><p>We create high-performing, fully customized WordPress websites that are easy to manage, SEO-friendly and built to grow your business online.</p><ul>{["Custom, flexible and business-focused websites","Optimized for speed, security and SEO","Easy content management with long-term support"].map(item=><li key={item}><span aria-hidden="true">✓</span>{item}</li>)}</ul></div></div></section>
      <ServiceCards category={category} cards={[
        ...services.map((s, index)=>({title:s.title, description:s.description, href:destination(s.slug,s.title), icon:<WordPressIcon name={s.icon}/>, tone:serviceCardTone(s.icon,index)})),
        ...categoryServiceCards(category,extraServices),
      ]}/>
      <WebTechStack service={category.name} groups={getStackGroups(category)}/>
      <WebDevelopmentProcess service={category.name} steps={getProcessSteps()}/>
      <ServiceUseCasePanels panels={getUseCasePanels(category)}/>
      <ServiceIndustryShowcase category={category} panels={getUseCasePanels(category)}/>
    </div>
    <WhyPyOps/>
    <div className="fd-page bd-page bd-lower wpd-page">
      <WebClientTestimonial/>
      <WebContact service={category.name}/>
      <section className="bd-questions" aria-labelledby="wpd-faq-title"><div className="wrap fd-wrap bd-faq-layout">
        <div className="bd-faq-copy"><p className="fd-label">Frequently Asked Questions</p><h2 id="wpd-faq-title">FAQs</h2><p>Find quick answers to common questions about our WordPress development services.</p></div>
        <div className="bd-faq-list">{faqs.map(([q,a])=><details key={q} name="wordpress-faq"><summary><span>{q}</span><span className="bd-plus" aria-hidden="true"/></summary><p>{a}</p></details>)}</div>
        <aside className="bd-consult"><div><WordPressLogo name="wordpress"/><h2>Let’s Build Your WordPress Website</h2></div><p>Share your requirements and get a custom WordPress solution today.</p><Link href={quote(category.name)}>Get a Free Consultation <span aria-hidden="true">→</span></Link></aside>
      </div></section>
    </div>
  </>;
}
