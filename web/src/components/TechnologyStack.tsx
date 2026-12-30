"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/Icon";
import { TechnologyLogo } from "@/components/TechnologyLogo";
import { technologies } from "@/lib/site";
import { fullTechnologyList, type CatalogTool } from "@/lib/technologyCatalog";

const groupTitle = (group: string) => group === "Mobile & games" ? "Mobile & Games" : group;
const groupDescriptions = ["Build engaging and responsive interfaces.", "Robust, secure and scalable server solutions.", "High-performance mobile apps and games.", "Reliable data storage and management.", "Scalable, automated and resilient deployments.", "Flexible and easy-to-manage content platforms.", "Intelligent automation and data-driven solutions."];

function CatalogLogo({tool}: {tool: CatalogTool}) {
  if (tool.svg) return <img className="technology-logo" src={`/technology-icons/${tool.svg}.svg`} alt="" aria-hidden="true" width={32} height={32} decoding="async"/>;
  if (tool.sprite) return <span className={`technology-logo aia-logo-sprite aia-logo-${tool.sprite}`} aria-hidden="true"/>;
  return <TechnologyLogo name={tool.name}/>;
}

// Shared section so the homepage and Technologies page always remain in sync.
export default function TechnologyStack({ dedicatedPage = false }: { dedicatedPage?: boolean }) {
  const [selected, setSelected] = useState<{ group: string; tone: number; tools: CatalogTool[] } | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!selected || !dialogRef.current) return;
    const dialog = dialogRef.current;
    const savedOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    if (!dialog.open) dialog.showModal();
    dialog.querySelector<HTMLElement>(".pt-modal-close")?.focus({preventScroll:true});
    return () => { document.body.style.overflow = savedOverflow; };
  }, [selected]);

  function close() {
    dialogRef.current?.close();
  }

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
                <div className="pyops-stack-label"><span className="pyops-stack-symbol" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={["M3 4h18v16H3z M3 9h18 M8 14l-2 2 2 2 M16 14l2 2-2 2", "M4 3h16v7H4z M4 14h16v7H4z M8 6h.01 M8 17h.01", "M7 2h10v20H7z M10 18h4", "M4 6c0-5 16-5 16 0v12c0 5-16 5-16 0z M4 6c0 5 16 5 16 0 M4 12c0 5 16 5 16 0", "M6 18a4 4 0 0 1-1-8 7 7 0 0 1 13-1 4.5 4.5 0 0 1 0 9z", "M3 3h18v18H3z M3 9h18 M9 9v12", "M8 4h8v16H8z M4 8h4 M4 16h4 M16 8h4 M16 16h4 M12 1v3 M12 20v3 M11 10h2v4h-2z"][i % 7]}/></svg></span><div className="pt-card-copy"><h3>{groupTitle(group)}</h3><p>{groupDescriptions[i % 7]}</p></div><span className="pyops-stack-count">{list.length} Tools</span></div>
                <ul>{list.map(t => <li key={t}><TechnologyLogo name={t}/>{t}</li>)}</ul>
                <div className="pt-card-actions">
                  <button type="button" className="pt-view-more" aria-haspopup="dialog" aria-controls="pt-technologies-dialog" aria-label={`View more ${groupTitle(group)} technologies`} onClick={(event) => {
                    openerRef.current = event.currentTarget;
                    setSelected({group, tone:i % 7, tools:fullTechnologyList(group,list)});
                  }}>View More <span aria-hidden="true">→</span></button>
                </div>
              </article>
            ))}
          </div>
        </div>
        <dialog id="pt-technologies-dialog" className="pt-tech-modal" ref={dialogRef} aria-labelledby="pt-modal-title" data-tone={selected?.tone ?? 0}
          onClick={(event) => { if (event.target === event.currentTarget) close(); }}
          onClose={() => { setSelected(null); openerRef.current?.focus({preventScroll:true}); openerRef.current = null; }}>
          {selected && <div className="pt-modal-panel">
            <header className="pt-modal-header">
              <div className="pt-modal-heading">
                <span className="pt-modal-icon"><Icon name="stack"/></span>
                <div>
                  <h2 id="pt-modal-title">{groupTitle(selected.group)}</h2>
                  <p>{selected.tools.length} Technologies</p>
                </div>
              </div>
              <button className="pt-modal-close" type="button" aria-label="Close technology list" onClick={close}>×</button>
            </header>
            <div className="pt-modal-content">
              <ul className="pt-modal-tools">
                {selected.tools.map(tool => <li key={tool.name}><CatalogLogo tool={tool}/><span>{tool.name}</span></li>)}
              </ul>
            </div>
          </div>}
        </dialog>
      </section>
  );
}
