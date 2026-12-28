import Link from "next/link";
import TechnologyStack from "@/components/TechnologyStack";
import { Icon, JsonLd } from "@/components/ui";
import { meta } from "@/lib/seo";
import { site } from "@/lib/site";

export const generateMetadata = () => meta("/technologies", "Technologies", "Frontend, backend, mobile, data, cloud, CMS and AI technologies we use.");

export default function Page() {
  return (
    <div className="techpage">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.url + "/" },
        { "@type": "ListItem", position: 2, name: "Technologies", item: site.url + "/technologies" },
      ] }}/>
      <section className="techpage-hero" aria-labelledby="techpage-title">
        <div className="wrap techpage-hero-inner">
          <div className="techpage-hero-copy">
            <nav className="techpage-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Technologies</span></nav>
            <p className="techpage-hero-kicker"><Icon name="stack"/> Our Technologies</p>
            <h1 id="techpage-title">Technologies</h1>
            <p>Chosen to fit the requirement, not forced into every project.</p>
          </div>
          <img className="techpage-hero-art" src="/capabilities-art.svg" alt="" width="240" height="180" />
        </div>
      </section>
      <TechnologyStack dedicatedPage />
      <div className="techpage-cta-wrap">
        <div className="wrap">
          <section className="techpage-cta" aria-labelledby="techpage-cta-title">
            <img src="/hero-launch.svg" alt="" width="220" height="150" className="techpage-cta-art"/>
            <div className="techpage-cta-copy">
              <h2 id="techpage-cta-title">Ready to Build Your Next <span>Digital Product?</span></h2>
              <p>Tell us about your goals. We can help you define the next steps.</p>
              <div className="techpage-actions">
                <Link href="/quote" className="techpage-quote"><Icon name="pen"/> Request a Quote <span aria-hidden="true">→</span></Link>
                <Link href="/contact" className="techpage-contact"><Icon name="headset"/> Contact Us</Link>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
