import { Cta } from "@/components/ui";
import { CompanyHero, CompanyOverview } from "@/components/CompanyPageSections";
import IndustryCards from "@/components/IndustryCards";
import WhyPyOps from "@/components/WhyPyOps";
import WebDevelopmentFaq from "@/components/WebDevelopmentFaq";
import { meta } from "@/lib/seo";
export const generateMetadata = () => meta("/industries", "Industries We Serve", "Software and digital solutions for education, retail, healthcare, finance, startups and more.");
const questions = [{title:"Industry Solutions",tone:"purple",icon:"building",items:[
 ["Do you build industry-specific solutions?","Yes. We start by understanding your sector, workflows, users and business requirements before proposing a solution."],
 ["Can you customize the solution for our business process?","Yes. We define custom features, integrations and workflows with you during discovery and scope planning."],
 ["How do you ensure industry compliance and data security?","We identify applicable security and compliance requirements with your team and plan controls and testing appropriate to the agreed scope."],
 ["Do you provide long-term support and maintenance?","Maintenance and ongoing support options can be agreed based on your system and operational needs."]
]}];
export default function Page() {
 return <>
  <div className="fd-page company-page">
   <CompanyHero title="Industries" accent="We Serve" label="Industries" path="/industries" intro="Industry-focused digital solutions that solve real business challenges, improve operations and drive growth." art={{file:"industries",crop:[485,50,530,298]}} actions={[{label:"Get In Touch",href:"/contact"},{label:"Discuss Your Industry Needs",href:"/quote"}]}/>
   <IndustryCards dedicatedPage/>
   <CompanyOverview label="Use Cases" title={<>Real-World Solutions, <span>Measurable Impact</span></>} description="Helping businesses across industries digitize, automate and grow with the right technology." points={["Reduce manual work and operational costs","Improve customer experience and engagement","Support business growth with scalable digital solutions"]} art={{file:"industries",crop:[27,855,327,183]}}/>
  </div>
  <WhyPyOps/>
  <WebDevelopmentFaq faqGroups={questions} intro="Common questions about our industry solutions and how we work."/>
  <Cta/>
 </>;
}
