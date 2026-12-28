"use client";
import { useEffect, useState } from "react";
import Script from "next/script";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";

export default function Floating() {
  const [consent, setConsent] = useState<string | null>("unknown");
  const [showTop, setShowTop] = useState(false);
  const pathname = usePathname();
  const onTechnologiesPage = pathname?.replace(/\/$/, "") === "/technologies";
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 280);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const whatsappReady = /^[1-9]\d{6,14}$/.test(site.whatsapp);
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  useEffect(() => {
    let v: string | null = null;
    try { v = localStorage.getItem("consent"); } catch {}
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setConsent(v);
  }, []);
  const choose = (v: string) => { try { localStorage.setItem("consent", v); } catch {} setConsent(v); };
  return (
    <>
      <div className="pyops-floating-actions" data-consent-open={Boolean(site.ga && consent === null)}>
        {(showTop || onTechnologiesPage) && <button type="button" className="pyops-floating-button pyops-floating-top" onClick={scrollToTop} aria-label="Back to top" title="Back to top">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 19V5m-6 6 6-6 6 6"/></svg>
        </button>}
        <a className="pyops-floating-button pyops-floating-whatsapp" href={whatsappReady ? `https://wa.me/${site.whatsapp}` : "/contact"} target={whatsappReady ? "_blank" : undefined} rel={whatsappReady ? "noopener noreferrer" : undefined} aria-label={whatsappReady ? "Chat with PyOps on WhatsApp" : "Contact PyOps"} title={whatsappReady ? "Chat on WhatsApp" : "Contact us"}>
          <svg aria-hidden="true" viewBox="0 0 32 32" fill="none"><path d="M16 3.5A12.3 12.3 0 0 0 5.4 22L3.5 28.5l6.8-1.8A12.3 12.3 0 1 0 16 3.5Z" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round"/><path d="M11.1 9.3c-.5-.15-1-.08-1.4.33-1 1.1-1.4 2.4-.94 4.1 1.15 4.12 5.93 8.3 9.93 9.02 1.58.29 2.78-.27 3.7-1.46.37-.48.46-1.13.25-1.39l-3-1.63c-.37-.17-.67-.12-.95.24l-1.22 1.44c-2.44-.88-4.25-2.62-5.42-5.1l1.07-1.28c.23-.28.25-.54.1-.94l-1.3-2.97c-.14-.29-.43-.37-.82-.37Z" fill="currentColor"/></svg>
        </a>
        {site.phone && <a className="pyops-floating-button pyops-floating-call md:hidden" href={`tel:${site.phone.replace(/\s/g, "")}`} aria-label="Call PyOps" title="Call us"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 3h4l2 5-3 2a15 15 0 0 0 6 6l2-3 5 2v4C10 23 1 12 5 3Z"/></svg></a>}
      </div>
      {site.ga && consent === null && (
        <div role="region" aria-label="Cookie consent" className="fixed inset-x-3 bottom-3 z-40 mx-auto max-w-xl rounded-2xl border border-line bg-white p-4 text-sm shadow-2xl">
          <p>May we use analytics cookies to understand how this site is used?</p>
          <div className="mt-3 flex gap-2"><button className="btn-primary !py-2" onClick={() => choose("yes")}>Allow</button><button className="btn-ghost !py-2" onClick={() => choose("no")}>Decline</button></div>
        </div>
      )}
      {site.ga && consent === "yes" && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(site.ga)}`} />
          <Script id="ga">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config',${JSON.stringify(site.ga)});`}</Script>
        </>
      )}
    </>
  );
}
