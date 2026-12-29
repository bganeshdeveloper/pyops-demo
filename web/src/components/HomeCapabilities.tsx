import Link from "next/link";
import { Icon } from "./Icon";
import { TechnologyLogo } from "./TechnologyLogo";
import type { Category } from "@/lib/content";

export default function HomeCapabilities({cats}:{cats:Category[]}) {
 return (
<section className="pyops-services ps-reference" aria-labelledby="home-services-title">
        <div className="wrap">
          <div className="ps-heading">
            <div><p className="ps-eyebrow"><span aria-hidden="true">▦</span> Our Capabilities</p><h2 id="home-services-title">Engineering Expertise.<br/><span>Real Business Solutions.</span></h2></div>
            <div className="ps-art" aria-hidden="true"><img src="/capabilities-art.svg" alt="" width="240" height="180"/></div>
            <div><p>From digital experiences to complex business systems, find the right engineering expertise for every stage of your journey.</p><Link href="/services" className="ps-all">View All Services <span aria-hidden="true">→</span></Link></div>
          </div>
          <div className="ps-grid">
            {cats.map((c, i) => <article className="ps-card" data-tone={(["blue","purple","orange","green","pink","blue","blue","purple","orange","pink","green","blue"])[i % 12]} key={c.slug}>
              <Link href={`/services/${c.slug}`} className="ps-card-link">
                <div className="ps-card-top"><span className="ps-icon" aria-hidden="true">{c.slug === "wordpress-development" ? <TechnologyLogo name="WordPress"/> : <Icon name={c.icon}/>}</span><span className="ps-index" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span></div>
                <h3>{c.name}</h3><p>{c.intro}</p>
                {c.stack?.length > 0 && <ul className="ps-stack" aria-label="Technologies">{c.stack.slice(0,3).map(t => <li key={t}><TechnologyLogo name={t}/>{t}</li>)}</ul>}
                <span className="ps-card-cta">Explore Service <span className="ps-arrow" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.7" strokeLinecap="round" strokeLinejoin="round" focusable="false"><path d="M4 12h16m-7-7 7 7-7 7"/></svg></span></span>
              </Link>
            </article>)}
          </div>
          <div className="ps-consult"><svg className="ps-chat" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M42 22c0 10-9 17-20 17-3 0-6-.5-8-1.5L5 42l2-11C4 28 4 25 4 22 4 12 12 5 23 5s19 7 19 17Z"/><circle cx="14" cy="22" r="1.5"/><circle cx="23" cy="22" r="1.5"/><circle cx="32" cy="22" r="1.5"/></svg><div><h3>Not sure where to start?</h3><p>Tell us what you want to achieve. We can help you identify the right solution.</p></div><Link href="/quote" className="ps-consult-link">Discuss Your Requirements <span aria-hidden="true">→</span></Link></div>
        </div>
      </section>
 );
}
