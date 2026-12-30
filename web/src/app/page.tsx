import HomeCapabilities from "@/components/HomeCapabilities";
import IndustryCards from "@/components/IndustryCards";
import WhyPyOps from "@/components/WhyPyOps";
import TechnologyMarquee from "@/components/TechnologyMarquee";
import TechnologyStack from "@/components/TechnologyStack";
import WebsitePricing from "@/components/WebsitePricing";
import Link from "next/link";
import { Head, Icon } from "@/components/ui";
import { getPosts, getServices, getTestimonials } from "@/lib/content";
import { process_, technologies } from "@/lib/site";
import { meta } from "@/lib/seo";
import HeroBuilder, { type Plan } from "@/components/HeroBuilder";

import { Cards } from "@/components/Cards";

export const generateMetadata = () => meta("/", "PyOps Tech Solutions | Software, Web, Mobile & Cloud", "PyOps Tech Solutions helps startups, businesses and individuals build, launch and scale websites, apps, cloud infrastructure and AI automation.");


const plans: Plan[] = [
  { label: "Website", service: "Website Development", href: "/services/website-development", stack: ["Next.js", "TypeScript", "Laravel"], get: ["Sitemap and page design", "Responsive, search-ready build", "Deployment and handover"] },
  { label: "Online store", service: "E-commerce Website Development", href: "/services/ecommerce-automation", stack: ["Next.js", "WooCommerce", "Payment APIs"], get: ["Product catalogue and checkout", "Order and stock management", "Payment gateway integration"] },
  { label: "Mobile app", service: "Mobile App Development", href: "/services/mobile-app-development", stack: ["Flutter", "Kotlin", "Swift"], get: ["Clickable prototype", "Android and iOS builds", "Store submission support"] },
  { label: "Business software", service: "Custom Software Development", href: "/services/software-enterprise", stack: ["Node.js", "PostgreSQL", "React"], get: ["Written requirements", "Roles, dashboards and reports", "Integrations with your tools"] },
  { label: "AI automation", service: "AI & Automation Solutions", href: "/services/ai-automation", stack: ["Python", "LLM APIs", "Node.js"], get: ["Use-case assessment", "Evaluated prototype", "Human review steps"] },
  { label: "Cloud setup", service: "DevOps & Cloud Solutions", href: "/services/devops-cloud", stack: ["AWS", "Docker", "CI/CD"], get: ["Infrastructure plan", "Automated deployments", "Monitoring and alerts"] },
  { label: "Game", service: "Game Development", href: "/services/game-development", stack: ["Unity", "Godot", "WebGL"], get: ["Game design outline", "Playable prototype", "Release builds"] },
];
const faqs = [
  ["How is a project priced?", "On its scope. You can choose a fixed scope, time and materials, dedicated capacity or a support retainer."],
  ["What do you need to prepare a quote?", "A short description of what you want to build, who will use it, and any budget or timing limits."],
  ["Can you work on an existing website or app?", "Yes. Redesign, modernisation, migration and maintenance are part of our services."],
  ["What happens after launch?", "Maintenance and support options cover updates, monitoring and improvements."],
];

export default async function Home() {
  const [cats, posts, quotes] = await Promise.all([getServices(), getPosts(), getTestimonials()]);
  return (
    <>
      <section className="pyops-hero ph-reference border-b border-line">
        <div className="wrap pyops-hero-grid">
          <div className="ph-left">
            <div className="pyops-hero-copy">
              <p className="pyops-kicker"><Icon name="code"/> SOFTWARE DEVELOPMENT &amp; CONSULTING</p>
              <h1>Build Smarter.<br/><span>Grow Faster.</span></h1>
              <p className="pyops-intro">Turn your business ideas into reliable digital products. We build websites, mobile apps, custom software, cloud solutions and AI automation.</p>
              <div className="pyops-actions"><Link href="/quote" className="btn-primary">Discuss Your Project <span aria-hidden="true">→</span></Link><Link href="/services" className="btn-ghost">Explore Services</Link></div>
              <div className="pyops-principles">{[["code","End-to-End Engineering"],["stack","Built for Your Business"],["bolt","Scalable & Future-Ready"]].map(([icon,label])=><span key={label}><Icon name={icon}/>{label}</span>)}</div>
            </div>
            <img className="ph-illustration" src="/hero-launch.svg" alt="" width="300" height="390"/>
          </div>
          <div className="pyops-hero-art pyops-process" aria-labelledby="hero-process-title">
            <p className="pyops-process-label"><Icon name="stack"/> HOW WE WORK</p>
            <h2 id="hero-process-title">From Your Idea to <span>Launch.</span></h2>
            <ol className="pyops-process-list">
              {[
                ["Discover", "Understand your business, goals and requirements.","search"],
                ["Design", "Plan the architecture and create the user experience.","pen"],
                ["Develop & Test", "Build your website, app or software and validate quality.","code"],
                ["Deploy & Support", "Launch securely, maintain and improve your product.","rocket"],
              ].map(([title, description, icon], i) => <li key={title} data-step={i}><span className="pyops-process-number" aria-hidden="true">0{i + 1}</span><span className="ph-step-icon"><Icon name={icon}/></span><div><h3>{title}</h3><p>{description}</p></div></li>)}
            </ol>
            <div className="pyops-process-result"><span aria-hidden="true">✓</span><div><strong>Your Digital Solution</strong><p>Built around your business needs.</p></div></div>
          </div>
        </div>
        <TechnologyMarquee names={Object.values(technologies).flat()}/>
      </section>

      <HomeCapabilities cats={cats}/>

      <WhyPyOps />

      <TechnologyStack />

      <WebsitePricing />

      <section className="pyops-roadmap section" aria-labelledby="roadmap-title">
        <div className="wrap pyops-roadmap-layout">
          <div className="pyops-roadmap-intro"><p className="eyebrow"><Icon name="stack"/> Our Development Process</p><h2 id="roadmap-title">A Clear Path From <span>Idea to Impact.</span></h2><p>Know what happens at each stage of your project, from the first conversation to ongoing support.</p><Link href="/quote" className="btn-primary">Plan Your Project <span aria-hidden="true">→</span></Link><img className="roadmap-art" src="/hero-launch.svg" alt=""/></div>
          <ol className="pyops-roadmap-list">
            {process_.map(([title, description], i) => (
              <li key={title}><span className="pyops-roadmap-number" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span><div><span className="roadmap-icon"><Icon name={["search","calendar","design","code","flask","rocket","headset"][i]}/></span><div><p className="pyops-roadmap-phase">{i < 2 ? "Discover & plan" : i < 5 ? "Design & engineer" : "Launch & evolve"}</p><h3>{title}</h3><p>{description}</p></div></div></li>
            ))}
          </ol>
        </div>
      </section>

      <IndustryCards/>

      {quotes.length > 0 && (
        <section className="wrap section !pt-0">
          <Head eyebrow="Testimonials" title="What clients say" />
          <div className="mt-10 grid gap-5 md:grid-cols-3">{quotes.map((q) => <figure key={q.client_name + q.quote} className="card"><blockquote>“{q.quote}”</blockquote><figcaption className="mt-4 text-sm text-muted">{q.client_name}, {q.client_role}</figcaption></figure>)}</div>
        </section>
      )}

      {posts.length > 0 && (
        <section className="wrap section !pt-0"><Head eyebrow="Insights" title="Latest Insights" /><Cards base="/blog" items={posts.slice(0, 3)} cta="Read article" /></section>
      )}
      <section className="px-faq section px-faq-reference" aria-labelledby="faq-title"><div className="wrap px-faq-layout">
        <div className="px-faq-intro"><p className="eyebrow"><span aria-hidden="true">?</span> Common questions</p><h2 id="faq-title">Clarity Before <strong>You Start.</strong></h2><p>Find answers to the questions that matter when planning your next digital project.</p><Link href="/contact" className="px-faq-cta">Ask Us a Question <span aria-hidden="true">→</span></Link><img className="px-faq-art" src="/images/faq-bubbles.svg" alt="" width="380" height="240" /></div>
        <div className="px-faq-list">{faqs.map(([q,a],i)=><details key={q} open={i===0} name="homepage-faq"><summary><span className="px-faq-index" aria-hidden="true">{String(i+1).padStart(2,"0")}</span><span>{q}</span><span aria-hidden="true" className="plus"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg></span></summary><div className="pyops-faq-answer"><p>{a}</p></div></details>)}</div>
      </div></section>
      <section className="px-consult section" aria-labelledby="consult-title"><div className="wrap px-consult-layout"><div className="px-consult-copy"><p className="pc-badge"><Icon name="headset"/> PROJECT CONSULTATION</p><h2 id="consult-title">Your Next Project <span>Starts Here.</span></h2><p>Choose what you want to build and explore a practical starting point for your project.</p><ol>{[["layout","Choose your project type"],["stack","Explore deliverables and technologies"],["pen","Request a tailored quote"]].map(([icon,text],i)=><li key={text}><i><Icon name={icon}/></i><span>0{i+1}</span>{text}</li>)}</ol><img className="pc-art" src="/hero-launch.svg" alt="" width="300" height="390"/></div><HeroBuilder plans={plans}/></div></section><section className="ref-final-cta" aria-labelledby="final-cta-title">
        <div className="ref-final-inner">
          <svg className="ref-final-wave" viewBox="0 0 1440 140" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="final-wave"><stop stopColor="#914bff"/><stop offset=".5" stopColor="#1349b5"/><stop offset="1" stopColor="#00bfff"/></linearGradient></defs><path d="M0 55Q130 45 240 110T530 120Q850 160 1090 105T1440 25V140H0Z" fill="url(#final-wave)" opacity=".7" stroke="#64b9ff"/><path d="M0 95Q170 140 350 115T700 140Q1040 150 1260 85T1440 75V140H0Z" fill="#233cc7" opacity=".65"/></svg>
          <img className="ref-final-art" src="/hero-launch.svg" alt="" width="300" height="390"/>
          <div className="ref-final-copy"><p className="ref-final-label"><Icon name="handshake"/> LET’S WORK TOGETHER</p><h2 id="final-cta-title">Ready to Build Your Next <span>Digital Product?</span></h2><p className="ref-final-description">Tell us about your goals. We can help you define the next steps and turn your ideas into a successful solution.</p><div className="ref-final-actions"><Link href="/quote" className="ref-final-primary"><Icon name="pen"/> Request a Quote <span aria-hidden="true">→</span></Link><Link href="/contact" className="ref-final-secondary"><Icon name="headset"/> Contact Us</Link></div></div>
          <ul className="ref-final-benefits">{[["bolt","Quick Response"],["people","Expert Guidance"],["shield","Reliable Support"]].map(([icon,label])=><li key={label}><span><Icon name={icon}/></span>{label}</li>)}</ul>
        </div>
      </section>
    </>
  );
}
