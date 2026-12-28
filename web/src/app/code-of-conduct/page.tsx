import Link from "next/link";
import { PageHero } from "@/components/ui";
import { meta } from "@/lib/seo";

export const generateMetadata = () => meta("/code-of-conduct", "Code of Conduct", "Professional values and expected standards of conduct.");

export default function Page() {
  return <>
    <PageHero title="Code of Conduct" intro="Professionalism, respect and responsible collaboration." crumbs={[["Code of Conduct", "/code-of-conduct"]]}/>
    <div className="wrap section max-w-3xl">
      <p className="rounded-lg border border-amber bg-amber/10 p-4 text-sm">Draft guidelines for company review and approval.</p>
      <h2 className="mt-8 text-xl font-semibold">Respect and inclusion</h2>
      <p className="prose-p">Treat clients, colleagues and partners with courtesy and respect. Avoid harassment, discrimination and abusive or threatening behaviour.</p>
      <h2 className="mt-8 text-xl font-semibold">Professional integrity</h2>
      <p className="prose-p">Communicate honestly, respect agreed responsibilities, avoid misleading claims and raise potential conflicts of interest promptly.</p>
      <h2 className="mt-8 text-xl font-semibold">Confidentiality and responsible technology</h2>
      <p className="prose-p">Handle sensitive information carefully, respect ownership and access permissions, and follow agreed security practices.</p>
      <h2 className="mt-8 text-xl font-semibold">Raising concerns</h2>
      <p className="prose-p">If you have a concern about conduct, <Link href="/contact" className="underline text-cobalt">contact our team</Link> with relevant details so the concern can be reviewed.</p>
    </div>
  </>;
}
