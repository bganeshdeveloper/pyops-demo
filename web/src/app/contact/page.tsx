import { Banner, FeatureCard, ProcessSteps, ReferenceHeading, ReferenceHero } from "@/components/ReferencePages";
import { meta } from "@/lib/seo";
import LeadForm from "@/components/LeadForm";
import { getServices } from "@/lib/content";
import { site } from "@/lib/site";
export const generateMetadata=()=>meta("/contact","Contact Us","Contact PyOps Tech Solutions by form, email, phone or WhatsApp.");
export default async function Page(){const cats=await getServices();const services=Array.from(new Set(cats.flatMap(c=>[c.name,...c.services.map(s=>s.name)])));return <div className="rp-page">
 <ReferenceHero label="Contact" path="/contact" title={<>Let’s Start a <em>Conversation</em></>} intro="Have a project in mind, a question about our services, or need technical support? We’re here to listen, understand your goals, and help you find the right way forward." artwork="contact"/>
 <section className="rp-wrap rp-section rp-form-layout rp-contact-layout">
  <div><ReferenceHeading title="How can we help?"/><div className="rp-help-grid">
   <FeatureCard title="Project Inquiry" description="Tell us about your idea, requirements, and goals. We’ll explore how PyOps can bring it to life." icon="rocket"/>
   <FeatureCard title="General Questions" description="Have a question about our services, technologies, or approach? We’re happy to help." icon="message"/>
   <FeatureCard title="Support" description="Need assistance with an existing solution? Let us know, and our team will get you the right help." icon="headset"/>
  </div>{(site.email||site.phone||site.address||site.whatsapp)&&<address className="rp-contact-links">{site.email&&<a href={`mailto:${site.email}`}>{site.email}</a>}{site.phone&&<a href={`tel:${site.phone.replace(/\s/g,"")}`}>{site.phone}</a>}{site.whatsapp&&<a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>}{site.address&&<p>{site.address}</p>}</address>}</div>
  <LeadForm type="contact" services={services}/>
 </section>
 <ProcessSteps title="What Happens Next?" boxed steps={[["rocket","Send your message","Share your details and let us know what you need."],["search","Review your request","Our team will carefully review your message and requirements."],["calendar","Discuss next steps","We’ll get in touch to discuss your goals and the best way forward."]]}/>
 <Banner title="Ready to discuss your project?" description="Let’s turn your ideas into scalable, reliable and impactful solutions." href="/quote" label="Get a Quote"/>
 </div>}
