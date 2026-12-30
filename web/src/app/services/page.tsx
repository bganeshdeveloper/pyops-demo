import Link from "next/link";
import WebClientTestimonial from "@/components/WebClientTestimonial";
import ServiceSearch from "@/components/ServiceSearch";
import { Action, Banner, ReferenceArt, ReferenceHeading, ReferenceHero, ProcessSteps } from "@/components/ReferencePages";
import { Icon } from "@/components/Icon";
import { getServices, getTestimonials } from "@/lib/content";
import { meta } from "@/lib/seo";

export const generateMetadata = () => meta("/services", "Services", "Web, frontend, backend, mobile, game, cloud, WordPress, design, automation, AI, SEO and enterprise software services.");
const order = ["website-development","frontend-development","backend-development","mobile-app-development","game-development","devops-cloud","wordpress-development","ui-ux-design","ecommerce-automation","ai-automation","seo-digital-marketing","software-enterprise"];
const names:Record<string,string>={"devops-cloud":"DevOps & Cloud","ui-ux-design":"UI/UX Design","ecommerce-automation":"E-Commerce Automation","ai-automation":"AI Automation","software-enterprise":"Software & Enterprise"};
export default async function Services() {
 const [cats,testimonials]=await Promise.all([getServices(),getTestimonials()]);
 return <div className="rp-page">
  <ReferenceHero label="Services" path="/services" title={<>Engineering <em>Digital Solutions</em> That Move Your Business Forward</>} intro="We design, develop and scale software solutions that solve real business challenges, drive efficiency and create long-term growth." artwork="services" actions={<><Action href="#our-services">Explore Services</Action><Action href="/quote" outline>Get a Quote</Action></>}/>
  <section id="our-services" className="rp-wrap rp-section"><ReferenceHeading title="Our Services" description="A comprehensive suite of technology services to build, optimize and scale your digital presence." center/>
   <div className="rp-services-grid">{cats.map(c=><Link href={`/services/${c.slug}`} key={c.slug} className="rp-service-card" data-motion-card>
      {order.includes(c.slug)?<ReferenceArt name={`service-${order.indexOf(c.slug)+1}`}/>:<span className="rp-step-icon"><Icon name={c.icon}/></span>}
      <div><h3>{names[c.slug]||c.name}</h3><p>{c.intro}</p><span className="rp-link">Explore Service <span aria-hidden="true">→</span></span></div>
    </Link>)}</div>
    <details className="rp-subservice-search"><summary>Search all sub-services <span aria-hidden="true">⌄</span></summary><ServiceSearch cats={cats}/></details>
  </section>
  <ProcessSteps title="How We Deliver" description="A streamlined, end-to-end process that turns your ideas into impactful digital solutions." steps={[["search","Discover","Understand your goals, challenges and requirements."],["pen","Design","Craft the right solution with a clear, user-focused plan."],["code","Develop","Build a high-quality, scalable and secure solution."],["rocket","Deploy","Launch, monitor and ensure continuous performance."]]}/>
  {testimonials.length>0&&<WebClientTestimonial contactHref="/contact"/>}
  <Banner title={<>Let’s Build Your Next <em>Digital Solution</em></>} description="Turn your ideas into a powerful, scalable and future-ready solution with PyOps Tech Solutions." href="/quote" label="Start a Project" artwork="services-cta"/>
 </div>;
}
