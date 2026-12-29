"use client";
import { TechnologyLogo } from "./TechnologyLogo";
import Link from "next/link";
import { useState } from "react";
import { Icon } from "./Icon";
export type Plan = { label: string; service: string; href: string; stack: string[]; get: string[] };
const icons: Record<string,string> = {Website:"layout","Online store":"cart","Mobile app":"phone","Business software":"design","AI automation":"spark","Cloud setup":"cloud",Game:"game"};
export default function HeroBuilder({ plans }: { plans: Plan[] }) {
  const [i, setI] = useState(0);
  const p = plans[i];
  if (!p) return null;
  return <div className="px-builder">
    <p className="px-builder-label"><Icon name="stack"/>01 / PROJECT TYPE</p><h3 id="builder-q">What do you want to build?</h3>
    <div role="group" aria-labelledby="builder-q" className="px-builder-options">{plans.map((x,n)=><button key={x.label} type="button" aria-pressed={n===i} onClick={()=>setI(n)}><Icon name={icons[x.label] || "code"}/><span>{x.label}</span>{n===i && <b aria-hidden="true">✓</b>}</button>)}</div>
    <div className="px-builder-result" aria-live="polite"><p className="px-builder-label"><Icon name="code"/>02 / YOUR STARTING POINT</p><div className="pc-result-card"><div className="pc-result-icon"><Icon name={icons[p.label] || "code"}/></div><div><h3>{p.service}</h3><ul className="px-builder-deliverables">{p.get.map(g=><li key={g}><span aria-hidden="true">✓</span>{g}</li>)}</ul></div></div><p className="pc-stack-label">TYPICAL TECHNOLOGY</p><ul className="px-builder-stack">{p.stack.map(s=><li key={s}><TechnologyLogo name={s}/>{s}</li>)}</ul></div>
    <div className="px-builder-actions"><Link href={`/quote?service=${encodeURIComponent(p.service)}`} className="btn-primary">Get a Tailored Quote →</Link><Link href={p.href} className="pyops-new-link">Explore Services <svg aria-hidden="true" className="size-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" focusable="false"><path d="M6 18 18 6M7 6h11v11"/></svg></Link></div>
  </div>;
}
