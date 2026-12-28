import { Cta, PageHero } from "@/components/ui";
import { meta } from "@/lib/seo";

export const generateMetadata = () => meta("/terms", "Terms & Conditions", "Terms & Conditions for PyOps Tech Solutions.");

export default function Page() {
  return (
    <>
      <PageHero title="Terms & Conditions" intro="Effective date: [add date]" crumbs={[["Terms & Conditions", "/terms"]]} />
      <div className="wrap section max-w-3xl">
        <p className="rounded-lg border border-amber bg-amber/10 p-4 text-sm">Draft template. Have it reviewed by a qualified lawyer and fill in the bracketed items before launch.</p>
        <h2 className="mt-8 text-xl font-semibold">Use of this website</h2>
        <p className="prose-p">Content is provided for general information. Do not misuse, disrupt or attempt unauthorised access to the site.</p>
        <h2 className="mt-8 text-xl font-semibold">Services</h2>
        <p className="prose-p">Project work is governed by a separate written proposal or agreement, which takes priority over this website.</p>
        <h2 className="mt-8 text-xl font-semibold">Intellectual property</h2>
        <p className="prose-p">Website content belongs to PyOps Tech Solutions or its licensors.</p>
        <h2 className="mt-8 text-xl font-semibold">Liability</h2>
        <p className="prose-p">[Add limitation of liability appropriate to your jurisdiction.]</p>
        <h2 className="mt-8 text-xl font-semibold">Governing law</h2>
        <p className="prose-p">[Add governing law and courts.]</p>
        <h2 className="mt-8 text-xl font-semibold">Contact</h2>
        <p className="prose-p">[Add contact email.]</p>
      </div>
    </>
  );
}
