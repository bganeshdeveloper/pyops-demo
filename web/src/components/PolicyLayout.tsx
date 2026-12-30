"use client";
import { useEffect,useState } from "react";
import { Icon } from "./Icon";
import { Banner, ReferenceHero } from "./ReferencePages";
import Link from "next/link";
import { site } from "@/lib/site";

export type PolicySection={title:string;body:string;icon?:string;preferences?:boolean};
const slug=(value:string)=>value.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/-$/,"");
function Preferences({live=false}:{live?:boolean}){
 const [analytics,setAnalytics]=useState(false),[marketing,setMarketing]=useState(false),[saved,setSaved]=useState(false);
 const enabled=live&&Boolean(site.ga);
 useEffect(()=>{if(enabled)try{setAnalytics(localStorage.getItem("consent")==="yes")}catch{}},[enabled]);
 function save(){if(enabled){try{localStorage.setItem("consent",analytics?"yes":"no");window.location.reload();return}catch{}}setSaved(true)}
 return <div className="rp-preferences"><h3>Preference controls {enabled?"":"(preview)"}</h3>
 {([["shield","Essential",true,undefined],["chart","Analytics",analytics,setAnalytics],["spark","Marketing",marketing,enabled?undefined:setMarketing]] as const).map(([icon,title,checked,update])=><label key={title}><Icon name={icon}/><span>{title}</span><input className="rp-toggle" type="checkbox" role="switch" checked={checked} disabled={!update} onChange={e=>{update?.(e.target.checked);setSaved(false);}} aria-label={title+" cookie preference"}/></label>)}
 <div className="rp-preferences-actions"><button className="rp-button rp-outline" onClick={save}>Manage Preferences →</button></div>
 <p className="rp-preference-note" role="status">{enabled?"Save your analytics choice. Marketing tracking is not configured.":saved?"Preview choices updated. Live cookie preferences are not connected to this draft.":"Preview only — these switches do not control live cookies."}</p></div>;
}
export default function PolicyLayout({title,path,intro,artwork,sections,preferences,sidebarPreferences=false}:{title:string;path:string;intro:string;artwork:string;sections:PolicySection[];preferences?:boolean;sidebarPreferences?:boolean}){
 const [active,setActive]=useState(slug(sections[0].title));
 useEffect(()=>{
  const update=()=>{const elems=sections.map(s=>document.getElementById(slug(s.title))).filter(Boolean) as HTMLElement[];const current=elems.filter(e=>e.getBoundingClientRect().top<=150).at(-1)||elems[0];if(current)setActive(current.id);};
  update();window.addEventListener("scroll",update,{passive:true});return()=>window.removeEventListener("scroll",update);
 },[sections]);
 return <div className="rp-page rp-policy-page">
 <ReferenceHero label={title} path={path} title={title} intro={intro} artwork={artwork} compact/>
 <section className="rp-wrap rp-section rp-policy-body">
 <p className="rp-draft">Draft layout — approved content required. Review and complete all placeholders before launch.</p>
 <div className="rp-policy-layout"><aside className="rp-policy-sidebar"><nav aria-label="Table of contents" className="rp-policy-toc"><h2>{sidebarPreferences?"On This Page":"Table of Contents"}</h2><ul>{sections.map(s=><li key={s.title}><a href={"#"+slug(s.title)} aria-current={active===slug(s.title)?"location":undefined} onClick={()=>setActive(slug(s.title))}><Icon name={s.icon||"file"}/>{s.title}</a></li>)}</ul></nav>{sidebarPreferences&&<Preferences live/>}</aside>
 <div className="rp-policy-content">{sections.map(s=><section className="rp-policy-section" id={slug(s.title)} key={s.title}><h2>{s.title}</h2><p>{s.body}</p>{s.preferences&&<Preferences live/>}</section>)}{preferences&&<Preferences/>}<p className="rp-policy-contact">Questions? <Link href="/contact">Contact our team</Link>.</p></div></div>
 </section><Banner title="Have a Question?" description="Need more information about this policy? We’re here to help." href="/contact" label="Contact Us" icon="message"/>
 </div>;
}
