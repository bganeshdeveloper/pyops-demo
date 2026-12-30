import PolicyLayout, {type PolicySection} from "@/components/PolicyLayout";
import { meta } from "@/lib/seo";
export const generateMetadata=()=>meta("/privacy-policy","Privacy Policy","Privacy Policy for PyOps Tech Solutions.");
const sections:PolicySection[]=[
 {title:"Introduction",body:"Draft template. Effective date: [add date]. PyOps Tech Solutions, [registered name and address]. Privacy contact: [email].",icon:"file"},
 {title:"Information We Collect",body:"The details you submit in our forms (name, email, phone and project information), server logs including IP address, and analytics data if you allow analytics cookies.",icon:"database"},
 {title:"How Information Is Used",body:"To answer your enquiry, prepare proposals, secure the website and understand how it is used.",icon:"target"},
 {title:"Data Sharing",body:"With service providers that host the site, send email or provide analytics: [list providers]. We do not sell personal information.",icon:"network"},
 {title:"Data Security",body:"Enquiries are kept for [period] and then deleted. [Add approved information about data security safeguards.]",icon:"shield"},
 {title:"Your Privacy Choices",body:"You may ask to access, correct or delete your information, or withdraw consent, by writing to [email]. Rights under applicable laws may apply.",icon:"stack",preferences:true},
 {title:"Contact",body:"[Add approved privacy contact details.]",icon:"message"}
];
export default function Page(){return <PolicyLayout title="Privacy Policy" path="/privacy-policy" intro="Read how privacy information is organized." artwork="privacy" sections={sections}/>}
