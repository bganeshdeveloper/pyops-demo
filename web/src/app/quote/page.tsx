import { Banner, FeatureCard, ProcessSteps, ReferenceArt, ReferenceHero } from "@/components/ReferencePages";
import { meta } from "@/lib/seo";
import LeadForm from "@/components/LeadForm";
import { getServices } from "@/lib/content";
export const generateMetadata=()=>meta("/quote","Request a Quote","Request a project quote from PyOps Tech Solutions.");
export default async function Page(){const cats=await getServices();const services=Array.from(new Set(cats.flatMap(c=>[c.name,...c.services.map(s=>s.name)])));return <div className="rp-page">
 <ReferenceHero label="Project Estimate" path="/quote" title={<>Let’s Build Your Next <em>Digital Solution</em></>} intro="Share your project details and get a tailored estimate from PyOps Tech Solutions. We’ll review your requirements, understand your goals, and provide a clear, thoughtful project estimate aligned with your business needs." artwork="quote" badge/>
 <section className="rp-wrap rp-section rp-form-layout rp-quote-layout">
  <aside className="rp-quote-side"><h2>Tell Us About Your Project</h2><p>A quick and structured form helps us understand your needs and prepare a tailored project estimate.</p><div className="rp-help-grid"><FeatureCard title="Tailored Approach" description="An estimate crafted for your specific goals and requirements." icon="target"/><FeatureCard title="Clear Project Scope" description="A well-defined understanding of features, deliverables, and key objectives." icon="stack"/><FeatureCard title="Transparent Estimation" description="A clear, itemized estimate with practical scope and timeline considerations." icon="shield"/></div><ReferenceArt name="quote-side"/></aside>
  <LeadForm type="quote" services={services} categories={["Website","Mobile App","UI/UX","Cloud & DevOps","AI Automation","Other"]}/>
 </section>
 <ProcessSteps title="What Happens Next?" description="A simple and straightforward process to move your project forward." boxed steps={[["file","Submit Requirements","Share your project details and key requirements through the form."],["message","Project Discussion","Our team will review your request and connect with you to discuss requirements and scope."],["file","Receive a Proposal","Get a tailored project estimate with the recommended approach, scope, and timeline."]]}/>
 <Banner title="Have Questions Before Requesting a Quote?" description="Reach out through our Contact page and our team will be happy to guide you." href="/contact" label="Contact Us" icon="headset"/>
 </div>}
