import Link from "next/link";
import { PageHero } from "@/components/ui";
import { meta } from "@/lib/seo";

export const generateMetadata = () => meta("/cookies-policy", "Cookies Policy", "Information about cookies and your browser preferences.");

export default function Page() {
  return <>
    <PageHero title="Cookies Policy" intro="Information about cookies, website storage and your preferences." crumbs={[["Cookies Policy", "/cookies-policy"]]}/>
    <div className="wrap section max-w-3xl">
      <p className="rounded-lg border border-amber bg-amber/10 p-4 text-sm">Draft notice: the website owner should confirm the cookies, third-party providers and retention periods used on the live site before publishing this policy.</p>
      <h2 className="mt-8 text-xl font-semibold">What are cookies?</h2>
      <p className="prose-p">Cookies are small pieces of information that a website can ask your browser to store. Websites may also use similar browser storage technologies.</p>
      <h2 className="mt-8 text-xl font-semibold">Types of cookies</h2>
      <p className="prose-p">Essential cookies may support site functionality and security. Preference cookies may remember your choices. Analytics or marketing cookies, where implemented, may help measure usage or advertising activity. The actual cookies depend on the live site's configuration.</p>
      <h2 className="mt-8 text-xl font-semibold">Managing your preferences</h2>
      <p className="prose-p">You can review, block or delete cookies using your browser settings. Blocking some cookies may affect website functionality.</p>
      <h2 className="mt-8 text-xl font-semibold">Questions</h2>
      <p className="prose-p">For information about website data handling, see our <Link href="/privacy-policy" className="underline text-cobalt">Privacy Policy</Link> or <Link href="/contact" className="underline text-cobalt">contact our team</Link>.</p>
    </div>
  </>;
}
