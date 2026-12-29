"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { nav } from "@/lib/site";
import styles from "./HeaderQuote.module.css";

export default function Header({ cats }: { cats: { slug: string; name: string }[] }) {
  const path = usePathname();
  const root = useRef<HTMLElement>(null);
  const [menu, setMenu] = useState<{ name: "services" | "mobile"; path: string } | null>(null);
  const open = menu?.path === path ? menu.name : null;
  const close = () => setMenu(null);
  const hoverOpen = (e: ReactPointerEvent) => { if (e.pointerType === "mouse") setMenu({ name: "services", path }); };
  const hoverClose = (e: ReactPointerEvent) => { if (e.pointerType === "mouse") setMenu(current => current?.name === "services" ? null : current); };
  const toggle = (name: "services" | "mobile") => setMenu(open === name ? null : { name, path });
  useEffect(() => {
    const outside = (e: PointerEvent) => { if (!root.current?.contains(e.target as Node)) setMenu(null); };
    const resize = () => setMenu(null);
    const mq = window.matchMedia("(min-width: 1280px)");
    document.addEventListener("pointerdown", outside);
    mq.addEventListener("change", resize);
    return () => { document.removeEventListener("pointerdown", outside); mq.removeEventListener("change", resize); };
  }, []);
  const active = (href: string) => path === href || path.startsWith(href + "/");
  const cls = "relative flex items-center gap-1 whitespace-nowrap rounded-lg px-3 py-2.5 text-[13px] font-semibold text-ink/80 transition-colors hover:bg-paper hover:text-cobalt aria-[current=page]:bg-paper aria-[current=page]:text-cobalt";
  const links = [...nav.slice(1), ["Refund Policy", "/refund-policy"] as const].map(([n,h]) => <Link key={h} href={h} onPointerEnter={hoverClose} onClick={close} aria-current={active(h) ? "page" : undefined} className={cls}>{n}</Link>);
  const arrow = <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>;
  const chevron = <svg className="reference-services-chevron-icon" aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>;
  const serviceInfo: [RegExp, string, string][] = [
    [/website|web-development/i, "Responsive websites & digital experiences", "M3 5h18v14H3z M3 9h18"],
    [/frontend/i, "Fast, accessible user interfaces", "m8 6-6 6 6 6m8-12 6 6-6 6"],
    [/backend/i, "Reliable APIs & scalable systems", "M4 3h16v7H4z M4 14h16v7H4z M7 6h1m-1 11h1"],
    [/mobile/i, "Native & cross-platform applications", "M7 2h10v20H7z M10 18h4"],
    [/game/i, "Interactive gaming experiences", "M7 7h10l4 10-3 2-4-4h-4l-4 4-3-2z M7 10v4m-2-2h4m7 0h1"],
    [/devops|cloud/i, "Infrastructure & continuous delivery", "M6 18a4 4 0 0 1-1-8 7 7 0 0 1 13-1 4.5 4.5 0 0 1 0 9z"],
    [/wordpress/i, "Flexible content management", "M4 5l4 14 4-10 4 10 4-14"],
    [/design|ui-ux/i, "Human-centered product design", "M3 3h18v18H3z M3 9h18 M10 9v12"],
    [/commerce/i, "Online stores & streamlined operations", "M2 3h3l3 12h11l3-9H6 M9 20h.1m9 0h.1"],
    [/\bai\b|automation/i, "Intelligent workflows & AI solutions", "m12 2 3 7 7 3-7 3-3 7-3-7-7-3 7-3z"],
    [/seo|marketing/i, "Search visibility & digital growth", "M3 20V4 M3 20h18 M7 15l5-5 4 3 5-7"],
    [/software|enterprise/i, "Business platforms & custom software", "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z"],
  ];
  const services = <ul className="reference-mega-grid grid min-w-0 gap-2 sm:grid-cols-2 xl:grid-cols-3">{cats.map(c => {
    const index = serviceInfo.findIndex(([pattern]) => pattern.test(c.name + ' ' + c.slug));
    const info = serviceInfo[index];
    return <li key={c.slug} className="min-w-0"><Link href={`/services/${c.slug}`} onClick={close} aria-current={active(`/services/${c.slug}`) ? 'page' : undefined} className="reference-mega-link group flex h-full min-w-0 items-start gap-3 rounded-xl border border-transparent p-3 transition-colors hover:border-blue-100 hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-cobalt aria-[current=page]:bg-blue-50">
      <span data-tone={(["blue","teal","purple","purple","orange","blue","blue","blue","teal","purple","teal","purple"])[index] ?? "blue"} className="reference-mega-icon flex size-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-cobalt transition-colors group-hover:bg-cobalt group-hover:text-white"><svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={info?.[2] ?? 'M3 3h18v18H3z M3 9h18'}/></svg></span>
      <span className="min-w-0 flex-1"><span className="block text-sm font-semibold leading-snug text-ink group-hover:text-cobalt">{c.name}</span><span className="mt-1 block text-xs leading-relaxed text-muted">{info?.[1] ?? 'Explore our technology solutions'}</span></span><span className="mt-1 hidden shrink-0 text-cobalt opacity-0 transition-opacity group-hover:opacity-100 2xl:block">{arrow}</span>
    </Link></li>;
  })}</ul>;
  return <header ref={root} onPointerLeave={hoverClose} className="reference-header sticky top-0 z-30 border-b border-line bg-white text-ink shadow-[0_3px_18px_rgba(11,18,48,0.04)]" onKeyDown={e => { if(e.key === "Escape") { const id = open === "services" ? "desktop-services-toggle" : "mobile-menu-toggle"; close(); document.getElementById(id)?.focus(); } }}>
    <div className="reference-header-bar mx-auto flex h-[72px] max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-8 xl:h-[80px] xl:px-10">
      <Link href="/" onPointerEnter={hoverClose} onClick={close} aria-label="PyOps Tech Solutions home" className="flex shrink-0 items-center gap-3">
        <img className="reference-header-logo pyops-logo-mark" style={{ mixBlendMode: "multiply", background: "transparent" }} src="/pyops-company-logo.webp" alt="" width={200} height={200}/>
        <span className="reference-header-wordmark"><strong><span className="pyops-name-py" style={{ color: "#7616b5" }}>Py</span><span className="pyops-name-ops" style={{ color: "#b72079" }}>Ops.</span></strong><small>TECH SOLUTIONS</small></span>
      </Link>
      <nav aria-label="Main navigation" className="hidden items-center gap-0.5 xl:flex">
        <button id="desktop-services-toggle" onPointerEnter={hoverOpen} type="button" className={cls} aria-current={active('/services') ? 'page' : undefined} aria-expanded={open === 'services'} aria-controls="services-menu" onClick={e => { if (e.detail === 0 || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) toggle("services"); else setMenu({ name: "services", path }); }}><span className="reference-services-label">Services</span><span className="reference-services-chevron">{chevron}</span></button>{links}
      </nav>
      <div className="flex shrink-0 items-center gap-3">
        <Link href="/quote" onPointerEnter={hoverClose} onClick={close} className={`reference-header-quote ${styles.quoteButton} inline-flex items-center gap-2 rounded-lg bg-cobalt px-4 py-3 text-sm font-semibold whitespace-nowrap text-white transition-colors hover:bg-[#1f36d6] sm:inline-flex`}><span className={styles.shineLayer} aria-hidden="true"/><svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"><path d="m3 11 18-8-6 18-4-8-8-2Zm8 2L21 3"/></svg> Get a Quote {arrow}</Link>
        <button id="mobile-menu-toggle" type="button" aria-label={open === 'mobile' ? 'Close navigation' : 'Open navigation'} aria-expanded={open === 'mobile'} aria-controls="mobile-nav" onClick={() => toggle('mobile')} className="flex size-11 items-center justify-center rounded-lg border border-line hover:bg-paper xl:hidden"><svg aria-hidden="true" width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">{open === 'mobile' ? <path d="m6 6 12 12M18 6 6 18"/> : <path d="M4 6h16M4 12h16M4 18h16"/>}</svg></button>
      </div>
    </div>
    {open === 'services' && <div id="services-menu" onPointerEnter={hoverOpen} className="reference-mega absolute inset-x-0 top-full hidden xl:block"><div className="reference-mega-wrap mx-auto max-w-[1440px] px-8"><div className="reference-mega-panel max-h-[calc(100dvh-80px)] overflow-y-auto rounded-b-2xl border border-line bg-white shadow-[0_24px_60px_rgba(15,23,42,0.16)]"><div className="reference-mega-body grid grid-cols-[220px_minmax(0,1fr)] gap-5 p-5 2xl:grid-cols-[260px_minmax(0,1fr)]"><div className="reference-mega-intro flex flex-col justify-between rounded-xl bg-[#10223b] p-6 text-white"><div><p className="text-[10px] font-semibold tracking-[0.18em] text-blue-200 uppercase">Our services —</p><p className="mt-4 font-display text-2xl font-semibold leading-tight">Build Your Next <span>Digital Solution.</span></p><p className="mt-3 text-sm leading-relaxed text-slate-300">End-to-end technology services to turn your ideas into scalable, real-world solutions.</p></div><img src="/hero-launch.svg" alt="" className="reference-mega-art"/><Link href="/services" onClick={close} className="mt-6 inline-flex items-center justify-between gap-2 rounded-lg bg-white px-3 py-3 text-xs font-semibold text-[#10223b] hover:bg-blue-100">Explore all services {arrow}</Link></div><div className="min-w-0"><p className="reference-mega-label mb-2 px-3 text-[10px] font-semibold tracking-widest text-muted uppercase">Explore our capabilities</p>{services}</div></div><div className="reference-mega-bottom flex items-center justify-between gap-4 border-t border-line bg-paper px-7 py-3 text-xs text-muted"><span><b aria-hidden="true">ⓘ</b> Not sure which service fits your project?</span><Link href="/quote" onClick={close} className="inline-flex items-center gap-2 font-semibold text-cobalt">Talk to our team {arrow}</Link></div></div></div></div>}
    {open === 'mobile' && <nav id="mobile-nav" aria-label="Mobile navigation" className="absolute inset-x-0 top-full max-h-[calc(100dvh-72px)] overflow-y-auto border-t border-line bg-white px-4 py-4 shadow-xl sm:px-8 xl:hidden"><details className="mb-2 rounded-xl border border-line bg-paper/40 p-2"><summary className={`${cls} reference-services-mobile-summary justify-between`}><span className="reference-services-label">Services</span><span className="reference-services-chevron">{chevron}</span></summary>{services}<Link href="/services" onClick={close} className="mt-2 block rounded-lg bg-blue-50 px-3 py-3 text-center text-sm font-semibold text-cobalt">View all services</Link></details><div className="grid gap-1">{links}<Link href="/careers" onClick={close} className={cls}>Careers</Link><Link href="/contact" onClick={close} className={cls}>Contact</Link></div><Link href="/quote" onPointerEnter={hoverClose} onClick={close} className={`${styles.quoteButton} mt-4 flex items-center justify-center gap-2 rounded-lg bg-cobalt px-5 py-3.5 text-sm font-semibold text-white`}><span className={styles.shineLayer} aria-hidden="true"/>Get a Quote {arrow}</Link></nav>}
  </header>;
}
