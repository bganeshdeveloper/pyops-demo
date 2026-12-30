import type { MetadataRoute } from "next";
import { getBlogEntries, getPortfolioEntries, getServices } from "@/lib/content";
import { site } from "@/lib/site";

export const revalidate = 3600;
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [cats, projects, posts] = await Promise.all([getServices(), getPortfolioEntries(), getBlogEntries()]);
  const paths = ["", "/about", "/services", "/technologies", "/portfolio", "/industries", "/pricing", "/blog", "/careers", "/contact", "/quote", "/privacy-policy", "/terms", "/refund-policy", "/cookies-policy", "/code-of-conduct",
    ...cats.flatMap((c) => [`/services/${c.slug}`, ...c.services.map((s) => `/services/${c.slug}/${s.slug}`)]),
    ...projects.map((p) => `/portfolio/${p.slug}`), ...posts.map((p) => `/blog/${p.slug}`)];
  return paths.map((p) => ({ url: site.url + p }));
}
