import { Action, Banner, FeatureCard, ProcessSteps, ReferenceHeading, ReferenceHero } from "@/components/ReferencePages";
import { CareerCollection } from "@/components/ReferenceCollections";
import { meta } from "@/lib/seo";
import { getJobs } from "@/lib/content";
import { site } from "@/lib/site";
export const generateMetadata=()=>meta("/careers","Careers","Careers at PyOps Tech Solutions.");
export default async function Page(){const jobs=await getJobs();return <div className="rp-page">
 <ReferenceHero label="Careers" path="/careers" title={<>Build Your <em>Future</em> With PyOps</>} intro="Be part of a curious, collaborative and impact-driven team that builds modern technology solutions for real business challenges." artwork="careers" actions={<Action href="#open-positions">Explore Open Roles</Action>}/>
 <section className="rp-wrap rp-section"><ReferenceHeading title="Life at PyOps" description="A workplace where ideas are valued, learning never stops, and your work creates real impact."/><div className="rp-feature-grid">
 <FeatureCard title="Collaborative Culture" description="Work with a supportive, open and talented team that believes in shared success." artwork="culture-1"/>
 <FeatureCard title="Continuous Learning" description="Grow your skills, explore new technologies and take on exciting challenges." artwork="culture-2"/>
 <FeatureCard title="Meaningful Work" description="Build reliable, scalable and innovative solutions that create real business value." artwork="culture-3"/>
 </div></section>
 <CareerCollection jobs={jobs} email={site.email}/>
 <ProcessSteps title="Our Hiring Process" description="A simple and transparent process designed to get to know you better." boxed steps={[["file","Apply","Share your profile and tell us about yourself."],["search","Review","Our team carefully reviews your application."],["message","Interview","Have in-depth conversations with our team."],["handshake","Decision","We’ll get back to you with the next steps."]]}/>
 <Banner title="Ready to Build Something Great?" description="Bring your ideas, skills and curiosity to PyOps and create technology that makes a difference." href="#open-positions" label="Explore Opportunities"/>
 </div>}
