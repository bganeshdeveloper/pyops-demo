"use client";
import Link from "next/link";
import { useState } from "react";
import type { Entry, Job } from "@/lib/content";
import { Icon } from "./Icon";
import { art } from "./ReferencePages";

const projectFilters=["All Projects","Websites","Web Apps","Mobile Apps","UI/UX","E-Commerce"];
const blogFilters=["All","Development","UI/UX","Cloud & DevOps","AI & Automation","Digital Marketing"];
function label(item:Entry,portfolio:boolean) {
  const tag=item.tags||"";
  const s=(tag+" "+item.title).toLowerCase();
  if(portfolio){
    if(/e.commerce|storefront|shopify/.test(s))return "E-Commerce";
    if(/mobile|android|ios/.test(s))return "Mobile Apps";
    if(/ui\/ux|design/.test(s))return "UI/UX";
    if(/website/.test(s))return "Websites";
    return "Web Apps";
  }
  if(/seo|marketing/.test(s))return "Digital Marketing";
  if(/ai automation|ai & automation|machine learning/.test(s))return "AI & Automation";
  if(/cloud|devops/.test(s))return "Cloud & DevOps";
  if(/ui\/ux|design/.test(s))return "UI/UX";
  return "Development";
}
function cardImage(item:Entry, fallback:string) {
  const src=item.image;
  return src && (/^\/(?!\/)/.test(src)||/^https:\/\//.test(src))?src:art(fallback);
}
function FilterTabs({options,value,change}:{options:string[];value:string;change:(v:string)=>void}) {
 return <div className="rp-filters" role="group" aria-label="Filter by category">{options.map(s=><button key={s} type="button" onClick={()=>change(s)} aria-pressed={value===s}>{s}</button>)}</div>;
}
export function PortfolioCollection({items}:{items:Entry[]}) {
 const [filter,setFilter]=useState(projectFilters[0]);
 const filtered=items.filter(e=>filter===projectFilters[0]||label(e,true)===filter);
 const concept=items.every(e=>e.body.startsWith("Concept project"));
 return <section id="projects" className="rp-wrap rp-section">
  <div className="rp-collection-top"><div><p className="rp-kicker">{concept?"Concept portfolio":"Portfolio"}</p><h2>Explore Our Portfolio</h2></div><FilterTabs options={projectFilters} value={filter} change={setFilter}/></div>
  <div className="rp-project-grid">{filtered.map((e,i)=><article data-motion-card className="rp-project-card" key={e.slug}><Link href={`/portfolio/${e.slug}`} className="rp-project-image"><img src={cardImage(e,"project-"+(i%6+1))} alt={e.title+" preview"} loading="lazy"/></Link><div className="rp-project-copy"><span className="rp-tag">{label(e,true).replace(/s$/,"")}</span><h3>{e.title}</h3><p>{e.summary}</p><Link className="rp-link" href={`/portfolio/${e.slug}`}>View Project <span aria-hidden>→</span></Link></div></article>)}</div>
  {!filtered.length&&<p className="rp-empty" role="status">No projects in this category yet.</p>}
 </section>;
}
export function BlogCollection({items}:{items:Entry[]}) {
 const [filter,setFilter]=useState("All"),[query,setQuery]=useState(""),[page,setPage]=useState(1);
 const featured=items[0];
 const rest=items.slice(1);
 const candidates=(filter==="All"&&!query.trim()?rest:items).filter(e=>(filter==="All"||label(e,false)===filter)&&[e.title,e.summary,e.tags].join(" ").toLowerCase().includes(query.trim().toLowerCase()));
 const count=Math.max(1,Math.ceil(candidates.length/6)),current=Math.min(page,count);
 return <>
  {featured&&<section className="rp-wrap rp-section rp-blog-feature-wrap"><article className="rp-blog-feature" data-motion-card><Link href={`/blog/${featured.slug}`}><img src={cardImage(featured,"blog-feature")} alt="" loading="lazy"/></Link><div><span className="rp-tag">{label(featured,false)}</span><h2>{featured.title}</h2><p>{featured.summary}</p><Link className="rp-link" href={`/blog/${featured.slug}`}>Read Article →</Link></div></article></section>}
  <section className="rp-wrap rp-section" id="latest-articles"><div className="rp-collection-top"><h2>Latest Articles</h2><label className="rp-search"><Icon name="search"/><input aria-label="Search articles" type="search" value={query} placeholder="Search articles..." onChange={e=>{setQuery(e.target.value);setPage(1)}}/></label></div>
   <div className="rp-tabbar"><FilterTabs options={blogFilters} value={filter} change={v=>{setFilter(v);setPage(1)}}/></div>
   <div className="rp-article-grid">{candidates.slice((current-1)*6,current*6).map((e,i)=><article className="rp-article-card" data-motion-card key={e.slug}><Link href={`/blog/${e.slug}`}><img src={cardImage(e,"article-"+(i%6+1))} alt="" loading="lazy"/></Link><div><span className="rp-tag">{label(e,false)}</span><h3>{e.title}</h3><p>{e.summary}</p><Link className="rp-link" href={`/blog/${e.slug}`}>Read Article →</Link></div></article>)}</div>
   {!candidates.length&&<p className="rp-empty" role="status">No articles match your search.</p>}
   {candidates.length>0&&<nav className="rp-pagination" aria-label="Article pages">{Array.from({length:count},(_,i)=><button key={i} type="button" aria-current={current===i+1?"page":undefined} onClick={()=>setPage(i+1)}>{i+1}</button>)}{current<count&&<button onClick={()=>setPage(current+1)}>Next →</button>}</nav>}
  </section>
 </>;
}
type JobRow=Job&{department:string;employment:string;example?:boolean};
const sampleJobs:JobRow[]=[
 {slug:"frontend-developer",title:"Frontend Developer",department:"Engineering",employment:"Role example",location:"",summary:"Build accessible and performant interfaces.",body:"Create responsive components, integrate APIs and collaborate with design and engineering. This is an example role, not an advertised vacancy.",example:true},
 {slug:"ui-ux-designer",title:"UI/UX Designer",department:"Design",employment:"Role example",location:"",summary:"Design clear and intuitive product experiences.",body:"Work on research, wireframes, prototypes and accessible design systems. This is an example role, not an advertised vacancy.",example:true},
 {slug:"backend-developer",title:"Backend Developer",department:"Engineering",employment:"Role example",location:"",summary:"Develop robust services and data integrations.",body:"Create secure APIs, databases and reliable business logic. This is an example role, not an advertised vacancy.",example:true}
];
export function CareerCollection({jobs,email}:{jobs:Job[];email:string}) {
 const [query,setQuery]=useState(""),[dep,setDep]=useState("All Departments"),[kind,setKind]=useState("All Job Types"),[expanded,setExpanded]=useState<string|null>(null);
 const rows:JobRow[]=jobs.length?jobs.map(j=>({...j,department:/design|ui\/ux/i.test(j.title)?"Design":/developer|engineer|qa|devops|software/i.test(j.title)?"Engineering":"Operations",employment:/part.time/i.test(j.location+" "+j.summary)?"Part-time":/contract/i.test(j.location+" "+j.summary)?"Contract":/intern/i.test(j.title)?"Internship":/full.time/i.test(j.location+" "+j.summary)?"Full-time":"Not specified"})):sampleJobs;
 const visible=rows.filter(j=>(dep==="All Departments"||j.department===dep)&&(kind==="All Job Types"||j.employment===kind)&&[j.title,j.summary,j.department].join(" ").toLowerCase().includes(query.toLowerCase()));
 return <section className="rp-wrap rp-section" id="open-positions"><header className="rp-heading"><h2>Explore Open Positions</h2><p>Find a role that matches your skills and interests, and be part of our journey.</p></header>
  {!jobs.length&&<p className="rp-availability">No open roles are published right now. Explore these example role areas or introduce yourself.</p>}
  <div className="rp-career-filters"><label className="rp-search"><Icon name="search"/><input type="search" aria-label="Search roles" placeholder="Search roles by title or keyword..." value={query} onChange={e=>setQuery(e.target.value)}/></label><FilterTabs options={["All Departments","Engineering","Design","Operations"]} value={dep} change={setDep}/><select aria-label="Job type" value={kind} onChange={e=>setKind(e.target.value)}>{["All Job Types",...Array.from(new Set(rows.map(j=>j.employment)))].map(s=><option key={s}>{s}</option>)}</select></div>
  <div className="rp-roles">{visible.map(j=><article data-motion-card className="rp-role" key={j.slug}><div className="rp-role-row"><span className="rp-step-icon"><Icon name={j.department==="Design"?"pen":j.title.toLowerCase().includes("backend")?"database":"code"}/></span><div><h3>{j.title}</h3><p>Department: {j.department}{j.location&&" · "+j.location}</p></div><button className="rp-link" aria-expanded={expanded===j.slug} aria-controls={"role-"+j.slug} onClick={()=>setExpanded(expanded===j.slug?null:j.slug)}>{expanded===j.slug?"Hide Role Details":"View Role Details"} →</button></div>{expanded===j.slug&&<div className="rp-role-detail" id={"role-"+j.slug}><p>{j.summary}</p><p className="whitespace-pre-line">{j.body}</p>{!j.example&&email?<a className="rp-button" href={`mailto:${email}?subject=${encodeURIComponent("Application: "+j.title)}`}>Apply by email →</a>:<Link className="rp-button" href="/contact">{j.example?"Introduce yourself":"Contact us to apply"} →</Link>}</div>}</article>)}</div>
  {!visible.length&&<p className="rp-empty" role="status">No matching roles.</p>}
 </section>;
}
export function Newsletter() {
 const [status,setStatus]=useState(""),[pending,setPending]=useState(false);
 async function subscribe(e:React.FormEvent<HTMLFormElement>){
  e.preventDefault();if(pending)return;setPending(true);setStatus("");
  try{const email=String(new FormData(e.currentTarget).get("email")||"");const r=await fetch("/api/newsletter",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email})});const body=await r.json();setStatus(r.ok?"Thank you for subscribing.":body.error||"Subscription could not be saved.");}catch{setStatus("Network error. Please try again.");}finally{setPending(false);}
 }
 return <section className="rp-wrap rp-section rp-banner-wrap"><div className="rp-newsletter"><div><h2>Stay Updated with PyOps</h2><p>Get the latest articles, practical insights and technology trends delivered straight to your inbox.</p></div><form onSubmit={subscribe}><div className="rp-newsletter-controls"><input name="email" type="email" autoComplete="email" required maxLength={200} aria-label="Email address" placeholder="Enter your email address"/><button className="rp-button" disabled={pending}>{pending?"Subscribing…":"Subscribe →"}</button></div><p className="rp-newsletter-note">By subscribing, you agree to our <Link href="/privacy-policy">Privacy Policy</Link>.</p>{status&&<p role="status">{status}</p>}</form><img src={art("newsletter")} alt="" loading="lazy"/></div></section>
}
