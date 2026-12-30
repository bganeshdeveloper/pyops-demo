import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import "./globals.css";
import "./pyops-motion.css";
import "./reference-pages.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Floating from "@/components/Floating";
import ScrollAnimations from "@/components/ScrollAnimations";
import { JsonLd } from "@/components/ui";
import { site } from "@/lib/site";
import { getServices } from "@/lib/content";

export const metadata: Metadata = { metadataBase: new URL(site.url), title: site.name, description: site.tagline };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const cats = (await getServices()).map(({ slug, name }) => ({ slug, name }));
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body suppressHydrationWarning>
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-white focus:p-3">Skip to content</a>
        <JsonLd data={{ "@context": "https://schema.org", "@type": "Organization", name: site.name, url: site.url, slogan: site.tagline,
          ...(site.email && { email: site.email }), ...(site.phone && { telephone: site.phone }), ...(site.socials.length && { sameAs: site.socials.map(([, u]) => u) }) }} />
        <Header cats={cats} />
        <main id="main">{children}</main>
        <ScrollAnimations />
        <Footer />
        <Floating />
      </body>
    </html>
  );
}
