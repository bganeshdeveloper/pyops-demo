import Link from "next/link";
import type { ReactNode } from "react";
import { Icon, JsonLd } from "./ui";
import { site } from "@/lib/site";

type Artwork = { file: "industries" | "about" | "refund" | "pricing"; crop: [number,number,number,number]; label?:string };
export function PageArtwork({file,crop,label}:Artwork) {
  const [x,y,w,h]=crop;
  const artwork = <div className="company-art" style={{aspectRatio:`${w}/${h}`}} role={label?"img":undefined} aria-label={label} aria-hidden={!label||undefined}>
    <img src={`/page-art/${file}.webp`} alt="" width={1024} height={1536} style={{width:`${1024/w*100}%`,left:`-${x/w*100}%`,top:`-${y/h*100}%`}}/>
  </div>;
  return label ? <figure className="company-art-figure">{artwork}<figcaption>Concept illustration</figcaption></figure> : artwork;
}
type Action = {label:string;href:string};
export function CompanyHero({title,accent,intro,label,path,art,actions,benefits}:{
  title:string;accent:string;intro:string;label:string;path:string;art:Artwork;actions?:[Action,Action];benefits?:[string,string][]
}) {
 const crumbs=[["Home","/"],[label,path]];
 return <section className="fd-hero company-hero" aria-labelledby="company-page-title">
   <JsonLd data={{"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:crumbs.map(([name,p],i)=>({"@type":"ListItem",position:i+1,name,item:site.url+p}))}}/>
   <div className="wrap fd-wrap">
    <nav className="fd-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">›</span><span aria-current="page">{label}</span></nav>
    <div className="fd-hero-grid"><div className="fd-hero-copy"><p className="fd-label">{label}</p><h1 id="company-page-title">{title} <span>{accent}</span></h1><p>{intro}</p>{actions&&<div className="fd-actions"><Link href={actions[0].href} className="fd-primary">{actions[0].label}<span aria-hidden="true">→</span></Link><Link href={actions[1].href} className="fd-secondary"><Icon name="message"/>{actions[1].label}</Link></div>}</div><PageArtwork {...art}/></div>
    {benefits&&<BenefitStrip items={benefits}/>}
   </div>
 </section>;
}
export function BenefitStrip({items}:{items:[string,string][]}) {
 return <ul className="fd-benefits company-benefits">{items.map(([icon,label])=><li key={label}><Icon name={icon}/><span>{label}</span></li>)}</ul>;
}
export function CompanyOverview({label,title,description,points=[],art,action,artRight=false,className=""}: {label?:string;title:ReactNode;description:string;points?:string[];art:Artwork;action?:Action;artRight?:boolean;className?:string}) {
 return <section className={`fd-overview ${className}`}><div className={`wrap fd-wrap fd-overview-grid${artRight ? " company-art-right" : ""}`}>{!artRight&&<PageArtwork {...art}/>}<div className="fd-overview-copy">{label&&<p className="fd-label">{label}</p>}<h2>{title}</h2><p>{description}</p>{points.length>0&&<ul>{points.map(p=><li key={p}><span aria-hidden="true">✓</span>{p}</li>)}</ul>}{action&&<div className="fd-actions"><Link href={action.href} className="fd-primary">{action.label}<span aria-hidden="true">→</span></Link></div>}</div>{artRight&&<PageArtwork {...art}/>}</div></section>;
}
export function CompanyHeading({label,title,description}:{label:string;title:ReactNode;description?:string}) {
 return <header className="fd-heading"><p className="fd-label">{label}</p><h2>{title}</h2>{description&&<p>{description}</p>}</header>;
}
