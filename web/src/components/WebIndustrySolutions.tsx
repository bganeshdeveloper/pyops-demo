"use client";

import Link from "next/link";
import { useState } from "react";
import { Icon } from "./Icon";
import { makeIndustrySectors, serviceIndustryHeadline, type IndustrySector } from "./ServiceIndustryContent";

const websiteSectors:IndustrySector[] = [
  {
    name: "Finance", icon: "finance", illustration: "bank", accent: "chart",
    intro: "Build reliable financial web applications that make complex workflows easier to manage while keeping security and usability in focus.",
    features: [
      ["shield", "Risk monitoring and fraud insights", "Create reporting and analytics tools that help teams identify unusual activity and investigate transactions."],
      ["bank", "Secure financial portals", "Develop intuitive customer dashboards, account management and permission-based access."],
      ["link", "Connected financial systems", "Integrate payment services, business platforms and third-party APIs to streamline daily operations."],
    ],
  },
  {
    name: "Healthcare", icon: "heart", illustration: "heart", accent: "calendar",
    intro: "Make healthcare services more accessible with thoughtful, privacy-conscious applications for patients and care teams.",
    features: [
      ["calendar", "Appointment and scheduling tools", "Simplify bookings, reminders and availability management for staff and patients."],
      ["shield", "Patient-facing portals", "Build clear, permission-based access to records and healthcare communications."],
      ["chart", "Operational dashboards", "Organize important service metrics and administrative workflows in a single place."],
    ],
  },
  {
    name: "SaaS", icon: "cloud", illustration: "cloud", accent: "code",
    intro: "Launch and grow cloud-based software with maintainable architecture, intuitive interfaces and room to scale.",
    features: [
      ["people", "Multi-tenant platforms", "Design user accounts, workspaces and role-based access around your product's needs."],
      ["stack", "Flexible product architecture", "Build modular applications that can evolve as customer requirements change."],
      ["chart", "Subscription and reporting tools", "Connect plans, billing workflows and activity reports to support product operations."],
    ],
  },
  {
    name: "eCommerce", icon: "cart", illustration: "cart", accent: "briefcase",
    intro: "Create easy-to-use shopping experiences and practical management tools that support your online business from discovery to delivery.",
    features: [
      ["layout", "Conversion-focused storefronts", "Build responsive product catalogues, search and clear checkout experiences."],
      ["shield", "Integrated payment workflows", "Connect suitable payment providers and design reliable order confirmation flows."],
      ["truck", "Order and inventory management", "Keep stock, orders and fulfilment information organized in one connected system."],
    ],
  },
  {
    name: "Manufacturing", icon: "factory", illustration: "factory", accent: "chart",
    intro: "Connect production, inventory and business operations with web applications designed for everyday manufacturing workflows.",
    features: [
      ["chart", "Production monitoring", "Create dashboards to help teams track work orders, milestones and operational metrics."],
      ["cube", "Inventory and asset management", "Organize stock, equipment and material records for easier planning."],
      ["link", "Connected business workflows", "Integrate existing systems and automate routine data transfers where appropriate."],
    ],
  },
  {
    name: "Education", icon: "graduation", illustration: "graduation", accent: "layout",
    intro: "Deliver accessible digital learning experiences for students, educators and administrators across devices.",
    features: [
      ["layout", "Learning management platforms", "Build course catalogues, learning dashboards and organized content delivery."],
      ["people", "Student and faculty portals", "Simplify enrolments, attendance and communication with role-based access."],
      ["chart", "Assessments and progress tracking", "Support quizzes, learning progress reports and certificate workflows."],
    ],
  },
];

function IndustryIcon({ name }: { name: string }) {
  const paths: Record<string, string> = {
    finance: "M3 6c0-5 18-5 18 0s-18 5-18 0zM3 6v12c0 5 18 5 18 0V6M3 12c0 5 18 5 18 0",
    bank: "M2 8l10-6 10 6H2zM4 10h16M6 10v9m6-9v9m6-9v9M3 19h18M2 22h20",
    link: "M10 13l4-4M8 16l-1 1a4 4 0 0 1-6-6l5-5a4 4 0 0 1 6 0M16 8l1-1a4 4 0 0 1 6 6l-5 5a4 4 0 0 1-6 0",
  };
  return paths[name] ? <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]} /></svg> : <Icon name={name}/>;
}

function SectorArtwork({ sector }: { sector: IndustrySector }) {
  return <div className="wis-art" aria-hidden="true">
    <div className="wis-art-ring"/>
    <div className="wis-laptop">
      <div className="wis-screen">
        <div className="wis-screen-bar"><i/><i/><i/></div>
        <div className="wis-screen-symbol"><IndustryIcon name={sector.illustration}/></div>
        <div className="wis-screen-lines"><i/><i/><i/></div>
      </div>
      <div className="wis-base"><i/></div>
    </div>
    <span className="wis-art-tile wis-art-top"><IndustryIcon name={sector.accent}/></span>
    <span className="wis-art-tile wis-art-left"><IndustryIcon name={sector.icon}/></span>
    <span className="wis-art-tile wis-art-right"><IndustryIcon name={sector.features[0][0]}/></span>
  </div>;
}

export default function WebIndustrySolutions({service="Website Development",categorySlug="website-development",industryNames=[]}: {service?:string;categorySlug?:string;industryNames?:string[]}) {
  const website = categorySlug === "website-development";
  const sectors = website ? websiteSectors : makeIndustrySectors(categorySlug,industryNames.length ? industryNames : ["Retail & E-commerce","Education","Healthcare","Finance","Manufacturing","Professional Services"],service);
  const [active, setActive] = useState(0);
  const selected = Math.min(active,sectors.length-1);
  const sector = sectors[selected];
  return (
    <section className="wis-section" aria-labelledby="wis-heading">
      <div className="wrap wis-wrap">
        <header className="wis-heading">
          <p className="wis-label"><Icon name="stack"/>Industry Solutions</p>
          <h2 id="wis-heading">{website ? "Web Applications" : serviceIndustryHeadline(categorySlug)} Built for <span>Your Industry</span></h2>
          <p>{website ? "At PyOps, we develop adaptable web solutions around the unique workflows, data and goals of your business. Explore how our web application development services can support your industry." : `At PyOps, we tailor our ${service} services to your business goals and industry requirements. Explore practical examples of how we can help.`}</p>
        </header>
        <div className="wis-layout">
          <div className="wis-tabs" role="group" aria-label="Choose an industry">
            {sectors.map((item, index) => (
              <button key={item.name} type="button" className="wis-tab" aria-pressed={selected === index} aria-controls="wis-details" onClick={() => setActive(index)}>
                <span className="wis-tab-icon"><IndustryIcon name={item.icon}/></span>
                <span>{item.name}</span><span className="wis-chevron" aria-hidden="true">›</span>
              </button>
            ))}
          </div>
          <article id="wis-details" className="wis-panel" aria-labelledby="wis-sector-title">
            <div className="wis-panel-heading">
              <span className="wis-feature-icon wis-main-icon"><IndustryIcon name={sector.icon}/></span>
              <div><h3 id="wis-sector-title" aria-live="polite">{sector.name}</h3><p>{sector.intro}</p></div>
            </div>
            <div className="wis-panel-body">
              <div className="wis-copy">
                <ul className="wis-features">
                  {sector.features.map(([icon, title, description]) => (
                    <li key={title}><span className="wis-feature-icon"><IndustryIcon name={icon}/></span><div><h4>{title}</h4><p>{description}</p></div></li>
                  ))}
                </ul>
                <Link className="wis-cta" href={`/quote?service=${encodeURIComponent(service + " – " + sector.name)}`}>
                  Discuss {sector.name} Solutions <span aria-hidden="true">→</span>
                </Link>
              </div>
              <SectorArtwork sector={sector}/>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
