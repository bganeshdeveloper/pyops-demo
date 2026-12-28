import { BenefitStrip, CompanyHero, CompanyOverview } from "@/components/CompanyPageSections";
import WebsitePricing from "@/components/WebsitePricing";
import WebDevelopmentFaq from "@/components/WebDevelopmentFaq";
import { meta } from "@/lib/seo";

export const generateMetadata = () => meta("/pricing", "Simple & Transparent Pricing", "Explore PyOps website development packages, starting from ₹9,999, and request a custom quote for your business.");

const questions=[{title:"Website Pricing & Plans",tone:"purple",icon:"stack",items:[
 ["What is the difference between a static and dynamic website?","A static website is suitable for informational pages with occasional updates. A dynamic website includes content management and a database, allowing you to edit content through an admin interface."],
 ["Can I upgrade my plan later?","Yes. Discuss your requirements with our team and we can propose an upgrade or additional features. The cost depends on the agreed scope."],
 ["Do you provide hosting and domain as well?","We can discuss suitable hosting and domain options and deployment assistance. Domain, hosting and third-party fees are quoted separately from development."],
 ["Is there any ongoing maintenance cost?","Ongoing maintenance and support can be quoted separately based on your requirements. The website packages indicate one-time development costs."],
]}];

export default function Page() {
  return <>
    <div className="fd-page company-page pricing-page">
      <CompanyHero title="Simple & Transparent" accent="Pricing" intro="Choose the right website solution for your business. Explore professional, performance-focused development plans." label="Pricing" path="/pricing" art={{file:"pricing",crop:[454,49,558,265]}} actions={[{label:"Get a Custom Quote",href:"/quote"},{label:"Talk to Our Experts",href:"/contact"}]} benefits={[["rocket","Affordable & Scalable"],["shield","Quality Development"],["calendar","Planned Delivery"],["stack","Flexible Options"],["headset","Support Options"]]}/>
      <WebsitePricing/>
      <section className="wrap fd-wrap company-block pricing-included" aria-labelledby="pricing-included-title">
        <div className="pricing-included-panel">
          <h2 id="pricing-included-title">What's Included <span>in Both Plans?</span></h2>
          <BenefitStrip items={[["code","Clean & Maintainable Code"],["bolt","Performance Optimization"],["monitor","Responsive Website Design"],["shield","Security Setup"],["rocket","Deployment Assistance"]]}/>
        </div>
      </section>
      <CompanyOverview className="pricing-custom" title={<>Need a <span>Custom Solution?</span></>} description="Have a unique requirement, more pages or advanced features? We’ll help define a tailored plan for your business, including fixed-scope projects, time and materials, dedicated capacity or support retainers." art={{file:"pricing",crop:[553,1153,444,151]}} action={{label:"Request a Custom Quote",href:"/quote"}} artRight/>
    </div>
    <WebDevelopmentFaq faqGroups={questions} intro="Find answers to common questions about website pricing and plans."/>
  </>;
}
