import type { Metadata } from "next";
import { site } from "./site";
import { getSeo } from "./content";

export async function meta(path: string, title: string, description: string): Promise<Metadata> {
  const o = (await getSeo()).find((s) => s.path === path);
  const t = o?.title || title;
  const d = o?.description || description;
  const full = path === "/" ? t : `${t} | ${site.name}`;
  return {
    title: { absolute: full }, description: d,
    alternates: { canonical: path },
    openGraph: { title: full, description: d, url: path, siteName: site.name, type: "website" },
    twitter: { card: "summary_large_image", title: full, description: d },
  };
}
