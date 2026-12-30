import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "./Icon";
import { JsonLd } from "./ui";
import { site } from "@/lib/site";

export const art = (name:string) => "/page-art/redesign/"+name+".webp";
export function ReferenceArt({name, className="", alt=""}:{name:string;className?:string;alt?:string}) {
  return <img className={`rp-art ${className}`} src={art(name)} alt={alt} loading="lazy"/>;
}
export function Action({href,children,outline=false}:{href:string;children:ReactNode;outline?:boolean}) {
  return <Link className={`rp-button ${outline?"rp-outline":""}`} href={href}>{children}<span aria-hidden="true">→</span></Link>;
}
export function ReferenceHero({label,path,title,intro,artwork,actions,compact=false,badge=false}:{label:string;path:string;title:ReactNode;intro:string;artwork:string;actions?:ReactNode;compact?:boolean;badge?:boolean}) {
  return <section className={`rp-hero ${compact?"rp-hero-compact":""} rp-hero-${artwork}`} aria-labelledby="rp-page-title">
    <JsonLd data={{"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:"Home",item:site.url},{"@type":"ListItem",position:2,name:label,item:site.url+path}]}}/>
    <div className="rp-wrap rp-hero-grid">
      <div className="rp-hero-copy">
        {badge?<span className="rp-tag">{label}</span>:<nav className="rp-crumbs" aria-label="Breadcrumb"><Icon name="home"/><Link href="/">Home</Link><span>/</span><span aria-current="page">{label}</span></nav>}
        <h1 id="rp-page-title">{title}</h1><p>{intro}</p>{actions&&<div className="rp-actions">{actions}</div>}
      </div>
      <div className="rp-hero-art"><img src={art(artwork+"-hero")} alt="" fetchPriority="high" /></div>
    </div>
  </section>;
}
export function ReferenceHeading({title,description,center=false}:{title:ReactNode;description?:string;center?:boolean}) {
  return <header className={`rp-heading ${center?"rp-centered":""}`}><h2>{title}</h2>{description&&<p>{description}</p>}</header>;
}
export type Step = [icon:string,title:string,description:string];
export function ProcessSteps({title,description,steps,boxed=false,side=false}:{title:string;description?:string;steps:Step[];boxed?:boolean;side?:boolean}) {
  return <section className={`rp-wrap rp-section rp-process ${side?"rp-process-side":""}`}>
    <ReferenceHeading title={title} description={description} center={!side}/>
    <ol className={`rp-steps ${boxed?"rp-steps-boxed":""}`} style={{"--step-count":steps.length} as React.CSSProperties}>
      {steps.map(([icon,name,desc])=><li data-motion-card key={name}><div className="rp-step-icon"><Icon name={icon}/></div><div><h3>{name}</h3><p>{desc}</p></div></li>)}
    </ol>
  </section>;
}
export function Banner({title,description,href,label,artwork,icon}:{title:ReactNode;description:string;href:string;label:string;artwork?:string;icon?:string}) {
  return <section className="rp-wrap rp-section rp-banner-wrap"><div className={`rp-banner ${artwork?"rp-banner-art":""}`} data-motion-card>
    {icon&&<span className="rp-step-icon rp-banner-icon"><Icon name={icon}/></span>}
    <div className="rp-banner-copy"><h2>{title}</h2><p>{description}</p>{artwork&&<div className="rp-actions"><Action href={href}>{label}</Action></div>}</div>
    {artwork?<ReferenceArt name={artwork}/>:<Action href={href}>{label}</Action>}
  </div></section>;
}
export function FeatureCard({title,description,icon,artwork}:{title:string;description:string;icon?:string;artwork?:string}) {
  return <article className="rp-feature-card" data-motion-card>{artwork?<ReferenceArt name={artwork}/>:<span className="rp-step-icon"><Icon name={icon||"spark"}/></span>}<div><h3>{title}</h3><p>{description}</p></div></article>;
}
