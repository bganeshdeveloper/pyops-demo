import Link from "next/link";
import { site, industries, technologies } from "@/lib/site";
import { getServices } from "@/lib/content";

const companyLinks = [
  ["About Us", "/about"], ["Work / Portfolio", "/portfolio"], ["Industries", "/industries"],
  ["Technologies", "/technologies"], ["Pricing", "/pricing"], ["Insights / Blog", "/blog"],
] as const;
const quickLinks = [
  ["Contact", "/contact"], ["Get a Quote", "/quote"], ["Careers", "/careers"],
  ["FAQs", "/#faq-title"], ["Support", "/contact"],
] as const;

function SocialIcon({ name }: { name: string }) {
  if (name === "LinkedIn") return <span className="pf-social-letter">in</span>;
  if (name === "Facebook") return <span className="pf-social-letter">f</span>;
  if (name === "Instagram") return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none"/></svg>;
  if (name === "GitHub") return <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.86c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03a9.5 9.5 0 0 1 5 0c1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.76c0 .27.18.58.69.48A10 10 0 0 0 12 2z"/></svg>;
  if (name === "YouTube") return <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M22 7.4a3 3 0 0 0-2-2.1C18.2 4.8 12 4.8 12 4.8s-6.2 0-8 .5A3 3 0 0 0 2 7.4 31 31 0 0 0 2 16.6a3 3 0 0 0 2 2.1c1.8.5 8 .5 8 .5s6.2 0 8-.5a3 3 0 0 0 2-2.1 31 31 0 0 0 0-9.2Z"/><path d="m10 8.8 5.6 3.2-5.6 3.2z" fill="white"/></svg>;
  if (name === "Behance") return <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M2 5h7c3 0 4.7 1.2 4.7 3.8 0 1.4-.7 2.4-1.8 2.9 1.7.5 2.5 1.8 2.5 3.5 0 3-2.4 4.3-5.2 4.3H2V5zm3 2.7v3h3.5c1.3 0 2-.5 2-1.5s-.7-1.5-2-1.5zm0 5.5v3.6h3.9c1.5 0 2.3-.6 2.3-1.8s-.8-1.8-2.3-1.8zM16 7h6v1.5h-6zM23 16h-6c.1 1.3.8 2 2 2 .9 0 1.5-.4 1.8-1h2c-.5 1.8-1.8 2.8-3.8 2.8-2.8 0-4.4-1.9-4.4-4.5s1.8-4.5 4.4-4.5c2.9 0 4.2 2.2 4 5.2zm-6-1.7h3.7c-.1-1.2-.8-1.8-1.8-1.8s-1.7.7-1.9 1.8z"/></svg>;
  if (name === "X") return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"><path d="M4 3h4l12 18h-4zM20 3 4 21"/></svg>;
  return <span className="pf-social-letter">{name.slice(0, 2)}</span>;
}

export default async function Footer() {
  const cats = await getServices();
  const socialNames = ["LinkedIn", "Facebook", "Instagram", "YouTube", "GitHub", "Behance", ...(site.socials.some(([name]) => name === "X") ? ["X"] : [])];
  const whatsappReady = /^[1-9]\d{6,14}$/.test(site.whatsapp);
  return (
    <footer className="pyops-footer" aria-label="Website footer">
      <div className="wrap pf-wrap">
        <div className="pf-main">
          <div className="pf-identity">
            <Link href="/" className="pf-brand" aria-label="PyOps Tech Solutions home">
              <img className="pyops-logo-mark" src="/pyops-company-logo.webp" alt="" width={200} height={200}/>
              <span className="pf-wordmark"><strong><span className="pyops-name-py">Py</span><span className="pyops-name-ops">Ops.</span></strong><small>TECH SOLUTIONS</small></span>
            </Link>
            <p className="pf-tagline">{site.tagline}.</p>
            <div className="pf-social-block">
              <h2>Follow us</h2>
              <div className="pf-social">{socialNames.map(name => {
                const url = site.socials.find(([label]) => label === name)?.[1];
                return url ? <a key={name} href={url} target="_blank" rel="noopener noreferrer" aria-label={name} title={name}><SocialIcon name={name}/></a> : <span key={name} className="pf-social-inactive" role="img" aria-label={name + " – profile not configured"} title={name + " profile not configured"}><SocialIcon name={name}/></span>;
              })}</div>
            </div>
          </div>
          <nav className="pf-column" aria-label="Footer company">
            <h2>Company</h2>
            <ul>{companyLinks.map(([label, href]) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul>
          </nav>
          <nav className="pf-column" aria-label="Footer quick links">
            <h2>Quick Links</h2>
            <ul>{quickLinks.map(([label, href]) => <li key={label}><Link href={href}>{label}</Link></li>)}</ul>
          </nav>
          <div className="pf-contact">
            <h2>Get in Touch</h2>
            <p>Have a project in mind? Let’s discuss your requirements.</p>
            <address>
              {site.email && <a href={`mailto:${site.email}`}>{site.email}</a>}
              {site.phone && <a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a>}
              {site.address && <span>{site.address}</span>}
              {whatsappReady && <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>}
            </address>
            <Link href="/contact" className="pf-contact-link">Contact our team <span aria-hidden="true">→</span></Link>
          </div>
        </div>
        <div className="pf-directory">
          <div className="pf-directory-row">
            <h2><Link href="/services">Our Services <span aria-hidden="true">→</span></Link></h2>
            <ul>{cats.map(c => <li key={c.slug}><Link href={`/services/${c.slug}`}>{c.slug === "ai-automation" ? "AI & Machine Learning (ML)" : c.name}</Link></li>)}</ul>
          </div>
          <div className="pf-directory-row">
            <h2><Link href="/industries">Industries We Serve <span aria-hidden="true">→</span></Link></h2>
            <ul>{industries.map(([name]) => <li key={name}>{name}</li>)}</ul>
          </div>
          <div className="pf-directory-row">
            <h2><Link href="/technologies">Our Technologies <span aria-hidden="true">→</span></Link></h2>
            <ul>{Object.keys(technologies).map(group => <li key={group}>{group === "Mobile & games" ? "Mobile & Games" : group}</li>)}</ul>
          </div>
        </div>
        <div className="pf-bottom">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <nav aria-label="Legal"><Link href="/privacy-policy">Privacy Policy</Link><Link href="/terms">Terms of Service</Link><Link href="/refund-policy">Refund Policy</Link><Link href="/cookies-policy">Cookies Policy</Link><Link href="/code-of-conduct">Code of Conduct</Link></nav>
        </div>
      </div>
    </footer>
  );
}
