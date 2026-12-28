import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import type { Category } from "@/lib/content";
import { Icon } from "./Icon";

export type UseCaseTile = { label:string; href:string; icon:ReactNode; description?:string };
export type UseCasePanel = { title:string; accent:string; description:string; icon:ReactNode; tiles:UseCaseTile[] };

const headingPaths:Record<string,string> = {
  megaphone:"M3 9v6h4l13 5V4L7 9H3zm4 6 2 6h3l-2-5M22 8v8",
  building:"M3 21V3h12v18M15 10h6v11M7 7h4M7 11h4M7 15h4M3 21h18",
};
export function PanelIcon({name}:{name:string}) {
  return headingPaths[name] ? <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={headingPaths[name]}/></svg> : <Icon name={name}/>;
}

export function industryPanel(tiles:UseCaseTile[]):UseCasePanel {
  return {title:"Industries",accent:"We Serve",description:"Delivering tailored digital solutions for a wide range of industries.",icon:<PanelIcon name="building"/>,tiles};
}

const commonIndustries = [["cart","Retail & E-commerce"],["graduation","Education"],["heart","Healthcare"],["building","Finance"],["factory","Manufacturing"],["briefcase","Professional Services"]];
export function commonIndustryPanel():UseCasePanel {
  return industryPanel(commonIndustries.map(([icon,label])=>({label,href:"/industries",icon:<Icon name={icon}/>})));
}

export function defaultUseCasePanels(category:Category):UseCasePanel[] {
  // These links use the existing service catalogue, rather than inventing child routes.
  const names = category.slug==="website-development" ? 
    [["layout","Custom Websites","custom-website-development"],["building","Business Websites","business-and-corporate-websites"],["cart","E-commerce Websites","e-commerce-website-development"],["code","Web Applications","web-application-development"],["stack","CMS Websites","custom-cms-development"],["globe","Landing Pages","landing-page-development"]] :
    category.slug==="frontend-development" ?
    [["layout","Responsive Interfaces","responsive-ui-ux-implementation"],["code","Single-Page Apps","reactjs-development"],["globe","Web Applications","nextjs-development"],["phone","Mobile-first UI","responsive-ui-ux-implementation"],["chart","Dashboards",""],["stack","Design Systems",""]] :
    category.services.slice(0,6).map(s=>[category.icon,s.name,s.slug]);
  const existing=new Set(category.services.map(s=>s.slug));
  const tiles=names.map(([icon,label,slug])=>({label,icon:<Icon name={icon}/>,href:existing.has(slug)?`/services/${category.slug}/${slug}`:`/quote?service=${encodeURIComponent(category.name+" – "+label)}`}));
  return [{title:category.slug==="frontend-development"?"Types of Interfaces":"Types of Solutions",accent:"We Build",description:category.slug==="frontend-development"?"Responsive, accessible interfaces for every type of digital product.":"Digital solutions tailored to your business goals and requirements.",icon:<PanelIcon name="layout"/>,tiles},commonIndustryPanel()];
}

export default function ServiceUseCasePanels({panels}:{panels:UseCasePanel[]}) {
  const visible=panels.filter(panel=>panel.tiles.length);
  if (!visible.length) return null;
  return <section className="suc-section" aria-label="Service use cases, platforms and industries">
    <div className="wrap suc-wrap">
      {visible.map((panel,index)=>{
        const count=panel.tiles.length;
        const cols=count>6?4:Math.min(count,6);
        return <article className="suc-panel" key={panel.title+panel.accent} aria-labelledby={`suc-panel-${index}`} style={{"--suc-columns":cols} as CSSProperties}>
          <header className="suc-header">
            <span className="suc-header-icon" aria-hidden="true">{panel.icon}</span>
            <div className="suc-heading">
              <h2 id={`suc-panel-${index}`}>{panel.title} <span>{panel.accent}</span></h2>
              <p>{panel.description}</p>
            </div>
          </header>
          <ul className="suc-grid">
            {panel.tiles.map(tile=><li key={tile.label}><Link className="suc-tile" href={tile.href}>
              <span className="suc-tile-icon" aria-hidden="true">{tile.icon}</span>
              <span className="suc-tile-label">{tile.label}</span>
              {tile.description&&<small>{tile.description}</small>}
            </Link></li>)}
          </ul>
        </article>;
      })}
    </div>
  </section>;
}
