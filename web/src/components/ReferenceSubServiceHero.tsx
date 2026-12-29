import Link from "next/link";
import { Icon, JsonLd } from "./ui";
import { site } from "@/lib/site";
import type { Category, Service } from "@/lib/content";
import referenceDesigns from "@/content/reference-subservice-heroes.json";
import styles from "./ReferenceSubServiceHero.module.css";

type ReferenceDesign = {
  categoryLabel: string;
  crumbLabel: string;
  title: string;
  accent: string;
  titleSize: number;
  description: string[];
  art: string;
  width: number;
  height: number;
  benefits: { title: string; subtitle: string; icon: string }[];
};

const designs: Record<string, ReferenceDesign> = referenceDesigns;
const assetRoot = "/service-art/reference-subservices";
const categoryIcons: Record<string, string> = {
  "ai-automation": "spark",
  "ecommerce-automation": "cart",
  "seo-digital-marketing": "search",
  "software-enterprise": "code",
  "ui-ux-design": "design",
};

// Only routes explicitly included in the supplied 47 PDFs use this hero.
// The shared Website Development classes provide the full-width hero styling.
export function getReferenceSubServiceHero(path: string): ReferenceDesign | undefined {
  return Object.prototype.hasOwnProperty.call(designs, path) ? designs[path] : undefined;
}

export default function ReferenceSubServiceHero({
  category, service, path, design,
}: {
  category: Category;
  service: Service;
  path: string;
  design: ReferenceDesign;
}) {
  const categoryPath = `/services/${category.slug}`;
  const query = encodeURIComponent(service.name);

  return (
    <section className={`wsh-hero ${styles.hero}`} aria-labelledby="reference-hero-title"
      data-reference-hero={category.slug} data-service={service.slug}>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          ["Home", "/"], ["Services", "/services"],
          [category.name, categoryPath], [service.name, path],
        ].map(([name, url], i) => ({
          "@type": "ListItem", position: i + 1, name, item: site.url + url,
        })),
      }}/>
      <div className="wrap wsh-wrap">
        <nav className="wsh-crumbs" aria-label="Breadcrumb">
          <span><Link href="/">Home</Link></span>
          <span><span className="wsh-crumb-divider" aria-hidden="true">›</span><Link href="/services">Services</Link></span>
          <span><span className="wsh-crumb-divider" aria-hidden="true">›</span><span aria-current="page">{design.crumbLabel}</span></span>
        </nav>

        <div className={`wsh-grid ${styles.grid}`}>
          <div className="wsh-copy">
            <p className="wsh-label"><Icon name={categoryIcons[category.slug] ?? "code"}/>{design.crumbLabel}</p>
            <h1 id="reference-hero-title" className={styles.title}>{design.title}{" "}<span>{design.accent}</span></h1>
            <p className="wsh-intro">{design.description.join(" ")}</p>
            <div className="wsh-actions">
              <Link className="wsh-primary" href={`/quote?service=${query}`}>
                Start Your Project <span aria-hidden="true">→</span>
              </Link>
              <Link className="wsh-secondary" href={`/contact?service=${query}`}><Icon name="message"/> Talk to Our Experts</Link>
            </div>
          </div>

          <div className={`wsh-art ${styles.art}`}>
            <img src={`${assetRoot}/${design.art}`} width={design.width} height={design.height}
              alt="" fetchPriority="high" decoding="async"/>
          </div>
        </div>

        <ul className={`wsh-benefits ${styles.benefits}`} aria-label="Service benefits">
          {design.benefits.map((benefit, index) => (
            <li key={index}>
              <img className={styles.icon} src={`${assetRoot}/icons-outline/${benefit.icon}`} width={36} height={36} alt=""/>
              <span>{benefit.title}{benefit.subtitle ? ` ${benefit.subtitle}` : ""}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
