import WebDevelopmentFaq from "./WebDevelopmentFaq";

type Props = {
  service: string;
  summary?: string;
  categoryName: string;
  categoryQuestions?: string[][];
};

// Use the same FAQ design as Website Development on pages without their own FAQ.
// The service's existing summary and parent-category questions stay relevant to
// the selected service; scope, schedule and cost are agreed during discovery.
export default function ServicePageFaq({service, summary, categoryName, categoryQuestions = []}: Props) {
  const groups = [
    {title:"Service & Requirements",tone:"purple",icon:"stack",items:[
      [`What is included in ${service}?`, summary ? `${summary} The exact deliverables and acceptance criteria are confirmed during discovery.` : `We review your requirements for ${service}, define the deliverables and agree a scope tailored to your business goals.`],
      [`Can ${service} work with my existing systems?`, "We review your current tools, integrations, access and technical requirements to determine the appropriate approach and any dependencies."],
    ]},
    ...(categoryQuestions.length ? [{title:`${categoryName} Questions`,tone:"blue",icon:"code",items:categoryQuestions}] : []),
    {title:"Process & Delivery",tone:"orange",icon:"calendar",items:[
      ["What is the expected project timeline?", "We agree a timeline after reviewing the scope, technical requirements, dependencies and review milestones."],
      ["How much does this service cost?", "Pricing depends on the agreed requirements and complexity. Share your project details to receive a proposal covering the scope and estimated cost."],
    ]},
    {title:"Quality & Support",tone:"green",icon:"shield",items:[
      ["How do you check the completed work?", "We agree suitable quality checks and acceptance criteria, review the deliverables against those requirements, and resolve identified issues before handover."],
      ["Do you provide support after delivery?", "We can discuss ongoing maintenance, updates and support based on your project's needs. Support responsibilities are defined in the project agreement."],
    ]},
  ];
  return <WebDevelopmentFaq faqGroups={groups} intro={`Find answers to common questions about ${service}, project delivery and support.`}/>;
}
