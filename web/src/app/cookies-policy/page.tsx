import PolicyLayout, {type PolicySection} from "@/components/PolicyLayout";
import { meta } from "@/lib/seo";
export const generateMetadata=()=>meta("/cookies-policy","Cookies Policy","Information about cookies and your browser preferences.");
const sections:PolicySection[]=[
 {title:"Introduction",body:"The website owner should confirm the cookies, third-party providers and retention periods used on the live site before publishing this policy."},
 {title:"What Are Cookies?",body:"Cookies are small pieces of information that a website can ask your browser to store. Websites may also use similar browser storage technologies."},
 {title:"Cookie Categories",body:"Essential cookies may support site functionality and security. Preference cookies may remember your choices. Analytics or marketing cookies, where implemented, may help measure usage or advertising activity."},
 {title:"Third-Party Cookies",body:"The actual cookies depend on the live site’s configuration. [Confirm and list third-party providers.]"},
 {title:"Managing Cookie Preferences",body:"You can review, block or delete cookies using your browser settings. Blocking some cookies may affect website functionality."},
 {title:"Updates",body:"[Add approved process for updates and effective date.]"},
 {title:"Contact",body:"For information about website data handling, see our Privacy Policy or contact our team."}
];
export default function Page(){return <PolicyLayout title="Cookies Policy" path="/cookies-policy" intro="Understand the categories of cookies and manage your preferences." artwork="cookies" sections={sections} sidebarPreferences/>}
