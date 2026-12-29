import Link from "next/link";
import { Icon } from "./Icon";
import { industries } from "@/lib/site";

export default function IndustryCards({dedicatedPage=false}:{dedicatedPage?:boolean}) {
 return (
<section className="px-industries section" aria-labelledby="industries-title"><div className="wrap">
        <div className="pyops-new-heading"><div><p className="eyebrow"><Icon name="building"/> Industries</p><h2 id="industries-title">{dedicatedPage ? <>Our Focus <span>Industries</span></> : <>Technology for the Way <span>You Work.</span></>}</h2></div><div><p>Explore solutions shaped around your industry and everyday business challenges.</p>{!dedicatedPage&&<Link href="/industries" className="pyops-new-link">Explore Industries →</Link>}</div></div>
        <ul className="px-industry-grid">{industries.map(([n,d],i)=><li key={n}><Link href={dedicatedPage ? `/contact?service=${encodeURIComponent(n)}` : "/industries"}><span className="px-industry-icon"><Icon name={["graduation","cart","heart","chart","rocket","factory","truck","home","briefcase"][i]}/></span><div><h3>{n}</h3><p>{d}</p></div><span className="px-industry-arrow" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" focusable="false"><path d="M6 18 18 6M7 6h11v11"/></svg></span></Link></li>)}</ul>
      </div></section>
 );
}
