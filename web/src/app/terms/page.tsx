import PolicyLayout, {type PolicySection} from "@/components/PolicyLayout";
import { meta } from "@/lib/seo";
export const generateMetadata=()=>meta("/terms","Terms & Conditions","Terms & Conditions for PyOps Tech Solutions.");
const sections:PolicySection[]=[
 {title:"Introduction",body:"Draft template. Effective date: [add date]. Have this document reviewed and complete the placeholders before publication."},
 {title:"Use of Our Website",body:"Content is provided for general information. Do not misuse, disrupt or attempt unauthorised access to the site."},
 {title:"Services and Agreements",body:"Project work is governed by a separate written proposal or agreement, which takes priority over this website."},
 {title:"Intellectual Property",body:"Website content belongs to PyOps Tech Solutions or its licensors."},
 {title:"Payments and Refunds",body:"[Add approved payment and refund terms.]"},
 {title:"Limitations and Responsibilities",body:"[Add limitation of liability appropriate to your jurisdiction and governing law and courts.]"},
 {title:"Changes to Terms",body:"[Add approved process for changes to these terms.]"},
 {title:"Contact",body:"[Add contact email.]"}
];
export default function Page(){return <PolicyLayout title="Terms & Conditions" path="/terms" intro="Review the terms that govern your use of PyOps services." artwork="terms" sections={sections}/>}
