import Link from "next/link";
const pricingIcons: Record<string, string> = {
  layout: "M3 4h18v14H3zM3 8h18M8 22h8M12 18v4",
  database: "M3 6c0-5 18-5 18 0s-18 5-18 0zM3 6v12c0 5 18 5 18 0V6M3 12c0 5 18 5 18 0",
  stack: "M12 3l9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5",
  settings: "M10 2h4l1 3 3 1 3-1 2 4-3 2v2l3 2-2 4-3-1-3 1-1 3h-4l-1-3-3-1-3 1-2-4 3-2v-2L1 9l2-4 3 1 3-1zM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
  send: "M22 2 2 10l8 4 4 8 8-20zM10 14 22 2",
  info: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0zM12 11v6M12 7h.01",
};
function Icon({ name }: { name: string }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={pricingIcons[name]}/></svg>;
}

// Indicative INR development prices; update these after commercial approval.
const packages = [
  {
    id: "static",
    title: "Static Website",
    service: "Static Website Development",
    icon: "layout",
    price: 9999,
    summary: "A fast, professional online presence for small businesses, startups and service providers.",
    features: [
      "Up to 5 informational pages",
      "Custom responsive website design",
      "Mobile, tablet and desktop compatibility",
      "Contact, WhatsApp and social links",
      "Basic on-page SEO and performance optimization",
      "Deployment assistance and source code handover",
    ],
  },
  {
    id: "dynamic",
    title: "Dynamic Website",
    service: "Dynamic Website Development",
    icon: "database",
    price: 24999,
    summary: "A flexible, database-powered website for businesses that need to manage and update content regularly.",
    features: [
      "Up to 8 pages with editable content",
      "Custom responsive website design",
      "Secure admin login and content management",
      "Database integration and enquiry form",
      "Basic on-page SEO and performance optimization",
      "Deployment assistance and source code handover",
    ],
  },
] as const;

const money = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });

function PricingArtwork({ kind }: { kind: "static" | "dynamic" }) {
  return (
    <div className="website-pricing-art" aria-hidden="true" data-art={kind}>
      <div className="pricing-art-halo"/>
      <div className="pricing-laptop">
        <div className="pricing-laptop-screen">
          <div className="pricing-browser-bar"><i/><i/><i/></div>
          {kind === "static" ? (
            <div className="pricing-browser-static"><div className="pricing-art-lines"><i/><i/><i/><i/></div><div className="pricing-art-picture"><span/></div><div className="pricing-art-tile"/><div className="pricing-art-tile"/></div>
          ) : (
            <div className="pricing-browser-dynamic"><div className="pricing-art-sidebar"><i/><i/><i/><i/></div><div className="pricing-art-dashboard"><div className="pricing-art-lines"><i/><i/></div><div className="pricing-art-bars"><i/><i/><i/><i/><i/></div><div className="pricing-art-lines"><i/><i/></div></div></div>
          )}
        </div>
        <div className="pricing-laptop-base"><span/></div>
      </div>
      {kind === "dynamic" && <span className="pricing-art-gear"><Icon name="settings"/></span>}
    </div>
  );
}

export default function WebsitePricing() {
  return (
    <section className="pyops-website-pricing section" id="website-pricing" aria-labelledby="website-pricing-title">
      <div className="wrap">
        <div className="website-pricing-heading">
          <p className="website-pricing-kicker"><Icon name="layout"/> Website Development Pricing</p>
          <h2 id="website-pricing-title">A Website for <span>Every Business.</span></h2>
          <p>Choose a straightforward static website or a dynamic solution you can manage as your business grows.</p>
        </div>
        <div className="website-pricing-grid">
          {packages.map(plan => (
            <article key={plan.id} className="website-pricing-card" data-plan={plan.id} aria-labelledby={`website-price-${plan.id}`}>
              {plan.id === "dynamic" && <><span className="website-pricing-shine" aria-hidden="true"/><span className="website-pricing-badge">CMS Included</span></>}
              <div className="website-pricing-intro">
                <div className="website-pricing-copy">
                  <div className="website-pricing-card-heading">
                    <span className="website-pricing-icon"><Icon name={plan.icon}/></span>
                    <h3 id={`website-price-${plan.id}`}>{plan.title}</h3>
                  </div>
                  <p className="website-pricing-summary">{plan.summary}</p>
                </div>
                <PricingArtwork kind={plan.id}/>
              </div>
              <div className="website-pricing-value">
                <span className="website-price-from">Starting from</span>
                <strong>{money.format(plan.price)}</strong>
                <span className="website-price-term"><Icon name="stack"/><span>One-time <br/>Development</span></span>
              </div>
              <div className="website-pricing-inclusions">
                <h4>What’s included</h4>
                <ul>
                  {plan.features.map(feature => <li key={feature}><svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m4 10 4 4 8-8"/></svg><span>{feature}</span></li>)}
                </ul>
              </div>
              <Link href={{ pathname: "/quote", query: { service: plan.service } }} className="website-pricing-cta" aria-label={`Request a quote for a ${plan.title}`}>
                <Icon name="send"/> Request a Quote <span aria-hidden="true">→</span>
              </Link>
            </article>
          ))}
        </div>
        <p className="website-pricing-note"><Icon name="info"/><span>Indicative development prices in INR. Final cost depends on project scope. Domain, hosting, ongoing maintenance, third-party fees and applicable taxes are quoted separately.</span></p>
      </div>
    </section>
  );
}
