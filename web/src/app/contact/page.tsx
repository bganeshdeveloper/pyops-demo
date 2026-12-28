import { Cta, PageHero } from "@/components/ui";
import { meta } from "@/lib/seo";
import LeadForm from "@/components/LeadForm";
import { site } from "@/lib/site";

export const generateMetadata = () => meta("/contact", "Contact Us", "Contact PyOps Tech Solutions by form, email, phone or WhatsApp.");

export default function Page() {
  return (
    <>
      <PageHero title="Contact Us" intro="Tell us what you are working on." crumbs={[["Contact Us", "/contact"]]} />
      <div className="wrap section grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
        <div className="space-y-4">
          <p><strong>Email</strong><br />{site.email ? <a className="text-cobalt" href={`mailto:${site.email}`}>{site.email}</a> : "[Add email]"}</p>
          <p><strong>Phone</strong><br />{site.phone ? <a className="text-cobalt" href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a> : "[Add phone]"}</p>
          <p><strong>WhatsApp</strong><br />{site.whatsapp ? <a className="text-cobalt" href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer">Start a chat</a> : "[Add WhatsApp number]"}</p>
          <p><strong>Address</strong><br />{site.address || "[Add address]"}</p>
        </div>
        <LeadForm type="contact" />
      </div>
    </>
  );
}
