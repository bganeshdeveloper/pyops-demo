import Link from "next/link";
import { Icon } from "@/components/ui";
import { CompanyHeading, CompanyHero, CompanyOverview } from "@/components/CompanyPageSections";
import WebDevelopmentProcess, { type ProcessStep } from "@/components/WebDevelopmentProcess";
import WebDevelopmentFaq from "@/components/WebDevelopmentFaq";
import { meta } from "@/lib/seo";
export const generateMetadata = () => meta("/refund-policy", "Refund Policy", "Information about refund enquiries for PyOps Tech Solutions.");
const types = [
 ["Custom Development","Web, mobile and enterprise projects","Refer to project-specific refund terms and agreed deliverables."],
 ["Maintenance & Support","Support plans and retainers","Refer to the applicable support agreement."],
 ["Digital Marketing","SEO, social media and advertising","Refer to the agreed campaign and payment terms."],
 ["Other Services","UI/UX, automation and consulting","Refer to the written proposal or service agreement."]
];
const steps:ProcessStep[]=[
 {title:"Raise a Request",description:"Contact our team with your project name, invoice reference and description of the request.",icon:"file",tone:"blue"},
 {title:"Agreement Review",description:"Identify your applicable written proposal or service agreement.",icon:"search",tone:"violet"},
 {title:"Clarification",description:"Discuss the relevant refund terms and any additional information needed.",icon:"shield",tone:"green"},
 {title:"Next Steps",description:"Confirm the applicable outcome and any next steps with our team.",icon:"headset",tone:"blue"}
];
const questions=[{title:"Refund Enquiries",tone:"purple",icon:"file",items:[
 ["How long does it take to receive a refund?","Any applicable timeline depends on your written agreement and the circumstances of the enquiry. Ask our team to clarify."],
 ["Will I get a full refund if I cancel my project?","Refund eligibility and amounts depend on the terms of your written proposal or service agreement."],
 ["Can I get a refund for domain, hosting or third-party licenses?","Refer to your agreement and applicable third-party terms. Contact our team for clarification."],
 ["How can I check the status of my refund request?","Contact our team with your project name and invoice reference."]
]}];
export default function Page() {
 return <>
  <div className="fd-page company-page">
   <CompanyHero title="Refund" accent="Policy" label="Refund Policy" path="/refund-policy" intro="Project payments and refund enquiries. Understand the applicable terms and how to contact our team." art={{file:"refund",crop:[467,53,504,198]}} benefits={[["shield","Transparent Process"],["handshake","Clear Communication"],["file","Written Terms"],["headset","Dedicated Support"]]}/>
   <CompanyOverview label="Overview" title="Our Refund Policy" description="For information about the refund terms applicable to your project, refer to your written proposal or service agreement, or ask our team for clarification." art={{file:"refund",crop:[49,345,316,163]}}/>
   <section className="wrap fd-wrap company-block"><CompanyHeading label="Refund Eligibility" title="When Are Refunds Applicable?" description="Eligibility is determined by your written proposal or service agreement."/>
    <p className="responsive-table-hint">Swipe or scroll horizontally to see all columns.</p><div className="company-table-wrap" role="region" aria-label="Refund eligibility table" tabIndex={0}><table className="company-table"><thead><tr><th scope="col">Service Type</th><th scope="col">Refund Eligibility</th><th scope="col">Refund Details</th></tr></thead><tbody>{types.map(([title,sub,detail])=><tr key={title}><th scope="row"><strong>{title}</strong><small>{sub}</small></th><td><span className="company-status"><Icon name="file"/>Project-specific terms</span></td><td>{detail}</td></tr>)}</tbody></table></div>
    <div className="company-policy-grid"><article><h3><Icon name="shield"/> How to confirm eligibility</h3><ul><li>Review your written proposal or service agreement.</li><li>Identify the service and relevant payment details.</li><li>Contact our team for clarification.</li></ul></article><article><h3><Icon name="file"/> What to check in your agreement</h3><ul><li>Cancellation and refund conditions.</li><li>Relevant project milestones or service period.</li><li>Any applicable third-party terms.</li></ul></article></div>
   </section>
  </div>
  <WebDevelopmentProcess steps={steps} label="Refund Process" title={<>How to Request <span>a Refund?</span></>} description="Follow these steps to raise a refund-related enquiry."/>
  <div className="fd-page company-page"><section className="wrap fd-wrap company-block company-policy-grid"><article><h3><Icon name="file"/> Important Notes</h3><ul><li>Refer to the written agreement for applicable refund terms.</li><li>Provide your project name, invoice reference and a description of your request.</li><li>Ask our team to clarify eligibility, timing and next steps.</li></ul></article><aside className="company-support"><Icon name="headset"/><h2>Need Help with a Refund?</h2><p>Contact our team for help with refund-related enquiries.</p><Link href="/contact">Contact Support →</Link></aside></section></div>
  <WebDevelopmentFaq faqGroups={questions} intro="Find answers to common questions about refund enquiries."/>
 </>;
}
