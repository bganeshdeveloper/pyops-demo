import { Action, Banner, ProcessSteps, ReferenceHero } from "@/components/ReferencePages";
import { PortfolioCollection } from "@/components/ReferenceCollections";
import { getPortfolioEntries } from "@/lib/content";
import { meta } from "@/lib/seo";
export const generateMetadata = () => meta("/portfolio", "Our Work", "Explore PyOps digital product concepts and published projects.");
export default async function Page(){
 const items=await getPortfolioEntries();
 return <div className="rp-page">
 <ReferenceHero label="Portfolio" path="/portfolio" title={<>Our Work.<br/><em>Real Solutions.</em><br/>Lasting Impact.</>} intro="A collection of carefully crafted work that showcases how we apply technology, design and engineering to solve real business challenges and create meaningful digital experiences." artwork="portfolio" actions={<><Action href="#projects">Explore Projects</Action><Action href="/quote" outline>Start a Project</Action></>}/>
 <PortfolioCollection items={items}/>
 <ProcessSteps title="From Idea to Impact" description="A simple, proven process to turn your idea into a high-quality digital solution." side steps={[["search","Discover","Understand goals, needs, and the right opportunity."],["pen","Design","Turn ideas into intuitive, user-focused experiences."],["code","Build","Develop a secure, scalable, high-performing solution."],["rocket","Launch","Release with confidence and keep it running smoothly."]]}/>
 <Banner title="Have a Project in Mind?" description="Let’s turn your idea into a powerful, scalable digital solution." href="/quote" label="Start Your Project" artwork="portfolio-cta"/>
 </div>;
}
