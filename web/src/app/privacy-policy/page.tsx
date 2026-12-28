import { Cta, PageHero } from "@/components/ui";
import { meta } from "@/lib/seo";

export const generateMetadata = () => meta("/privacy-policy", "Privacy Policy", "Privacy Policy for PyOps Tech Solutions.");

export default function Page() {
  return (
    <>
      <PageHero title="Privacy Policy" intro="Effective date: [add date]" crumbs={[["Privacy Policy", "/privacy-policy"]]} />
      <div className="wrap section max-w-3xl">
        <p className="rounded-lg border border-amber bg-amber/10 p-4 text-sm">Draft template. Have it reviewed by a qualified lawyer and fill in the bracketed items before launch.</p>
        <h2 className="mt-8 text-xl font-semibold">Who we are</h2>
        <p className="prose-p">PyOps Tech Solutions, [registered name and address]. Privacy contact: [email].</p>
        <h2 className="mt-8 text-xl font-semibold">What we collect</h2>
        <p className="prose-p">The details you submit in our forms (name, email, phone, company, project information), server logs including IP address, and analytics data if you allow analytics cookies.</p>
        <h2 className="mt-8 text-xl font-semibold">Why we use it</h2>
        <p className="prose-p">To answer your enquiry, prepare proposals, secure the website and understand how it is used.</p>
        <h2 className="mt-8 text-xl font-semibold">Sharing</h2>
        <p className="prose-p">With service providers that host the site, send email or provide analytics: [list providers]. We do not sell personal information.</p>
        <h2 className="mt-8 text-xl font-semibold">Retention</h2>
        <p className="prose-p">Enquiries are kept for [period] and then deleted.</p>
        <h2 className="mt-8 text-xl font-semibold">Your choices and rights</h2>
        <p className="prose-p">You may ask to access, correct or delete your information, or withdraw consent, by writing to [email]. Rights under laws such as India's DPDP Act or the GDPR may apply.</p>
      </div>
    </>
  );
}
