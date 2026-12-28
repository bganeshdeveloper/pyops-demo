import Link from "next/link";
import { Icon } from "@/components/Icon";
import { TechnologyLogo } from "@/components/TechnologyLogo";
import { technologies } from "@/lib/site";

// Shared section so the homepage and Technologies page always remain in sync.
export default function TechnologyStack({ dedicatedPage = false }: { dedicatedPage?: boolean }) {
  return (
      <section className="pyops-stack pt-reference section" aria-labelledby="stack-title">
        <div className="wrap">
          <div className="pt-heading">
            <div><p className="pt-kicker"><Icon name="stack"/> OUR TECHNOLOGIES</p><h2 id="stack-title">The Right Tools.<br/><span>The Right Solution.</span></h2></div>
            <img className="pt-art" src="/capabilities-art.svg" alt="" width="240" height="180"/><div className="pt-intro"><p>We select technologies around your product, performance and long-term business requirements.</p><Link href={dedicatedPage ? "/quote" : "/technologies"} className="pt-cta">{dedicatedPage ? "Discuss Your Project" : "Explore Our Technology Stack"} <span aria-hidden="true">→</span></Link></div>
          </div>
          <div className="pyops-stack-grid">
            {Object.entries(technologies).map(([group, list], i) => (
              <article className="pyops-stack-card" data-tone={i % 7} key={group}>
                <div className="pyops-stack-label"><span className="pyops-stack-symbol" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={["M3 4h18v16H3z M3 9h18 M8 14l-2 2 2 2 M16 14l2 2-2 2", "M4 3h16v7H4z M4 14h16v7H4z M8 6h.01 M8 17h.01", "M7 2h10v20H7z M10 18h4", "M4 6c0-5 16-5 16 0v12c0 5-16 5-16 0z M4 6c0 5 16 5 16 0 M4 12c0 5 16 5 16 0", "M6 18a4 4 0 0 1-1-8 7 7 0 0 1 13-1 4.5 4.5 0 0 1 0 9z", "M3 3h18v18H3z M3 9h18 M9 9v12", "M8 4h8v16H8z M4 8h4 M4 16h4 M16 8h4 M16 16h4 M12 1v3 M12 20v3 M11 10h2v4h-2z"][i % 7]}/></svg></span><div className="pt-card-copy"><h3>{group === "Mobile & games" ? "Mobile & Games" : group}</h3><p>{["Build engaging and responsive interfaces.","Robust, secure and scalable server solutions.","High-performance mobile apps and games.","Reliable data storage and management.","Scalable, automated and resilient deployments.","Flexible and easy-to-manage content platforms.", "Intelligent automation and data-driven solutions."][i % 7]}</p></div><span className="pyops-stack-count">{list.length} Tools</span></div>
                <ul>{list.map(t => <li key={t}><TechnologyLogo name={t}/>{t}</li>)}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>
  );
}
