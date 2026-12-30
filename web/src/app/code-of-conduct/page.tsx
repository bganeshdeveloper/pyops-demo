import PolicyLayout, {type PolicySection} from "@/components/PolicyLayout";
import { meta } from "@/lib/seo";
export const generateMetadata=()=>meta("/code-of-conduct","Code of Conduct","Professional values and expected standards of conduct.");
const sections:PolicySection[]=[
 {title:"Our Purpose",body:"Draft guidelines for company review and approval, focused on professionalism, respect and responsible collaboration."},
 {title:"Respect and Inclusion",body:"Treat clients, colleagues and partners with courtesy and respect. Avoid harassment, discrimination and abusive or threatening behaviour."},
 {title:"Professional Integrity",body:"Communicate honestly, respect agreed responsibilities, avoid misleading claims and raise potential conflicts of interest promptly."},
 {title:"Confidentiality",body:"Handle sensitive information carefully and respect ownership and access permissions."},
 {title:"Responsible Technology Use",body:"Follow agreed security practices and respect access permissions."},
 {title:"Reporting Concerns",body:"If you have a concern about conduct, contact our team with relevant details so the concern can be reviewed."},
 {title:"Accountability",body:"[Add approved accountability and review procedures.]"},
 {title:"Contact",body:"Contact our team with relevant details for review."}
];
export default function Page(){return <PolicyLayout title="Code of Conduct" path="/code-of-conduct" intro="Explore the principles for a respectful and professional environment." artwork="conduct" sections={sections} preferences/>}
