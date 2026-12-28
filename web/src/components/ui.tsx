import Link from "next/link";
import { site } from "@/lib/site";

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function PageHero({ title, intro, crumbs, children }: { title: string; intro?: string; crumbs: [string, string][]; children?: React.ReactNode }) {
  const all: [string, string][] = [["Home", "/"], ...crumbs];
  return (
    <section className="glow text-white">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: all.map(([name, p], i) => ({ "@type": "ListItem", position: i + 1, name, item: site.url + p })) }} />
      <div className="wrap py-14 md:py-20">
        <nav aria-label="Breadcrumb" className="text-sm text-white/70">
          {all.map(([n, p], i) => (
            <span key={p}>{i > 0 && " / "}<Link href={p} className="hover:text-white" aria-current={i === all.length - 1 ? "page" : undefined}>{n}</Link></span>
          ))}
        </nav>
        <h1 className="mt-5 max-w-3xl text-4xl font-semibold md:text-5xl">{title}</h1>
        {intro && <p className="mt-4 max-w-2xl text-lg text-white/80">{intro}</p>}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}

export function Head({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (<div data-section={eyebrow}><p className="eyebrow mb-4">{eyebrow}</p><h2 className="h2 max-w-3xl">{title}</h2>{intro && <p className="lead">{intro}</p>}</div>);
}

export function Cta() {
  return (
    <section className="wrap section">
      <div className="glow rounded-3xl px-6 py-14 text-center text-white md:px-12">
        <h2 className="text-3xl font-semibold md:text-4xl">Ready to build your next digital product?</h2>
        <p className="mx-auto mt-4 max-w-xl text-white/80">Tell us about your goals. We can help you define the next steps.</p><div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/quote" className="btn-primary">Request a Quote</Link>
          <Link href="/contact" className="btn-ghost">Contact Us</Link>
        </div>
      </div>
    </section>
  );
}

export { Icon } from "./Icon";
