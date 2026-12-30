import fallback from "@/content/services.json";
import { concepts, referenceArticles } from "./reference-content";

export type Service = { name: string; slug: string; summary: string; body?: string; seo_title?: string; seo_description?: string };
export type Category = { slug: string; name: string; icon: string; intro: string; stack: string[]; deliverables: string[]; services: Service[] };
export type Entry = { slug: string; title: string; summary: string; body: string; image?: string; tags?: string; url?: string; author?: string; created_at: string; updated_at: string; seo_title?: string; seo_description?: string };
export type Testimonial = { client_name: string; client_role: string; quote: string };
export type Job = { slug: string; title: string; summary: string; body: string; location: string };

async function get<T>(path: string, empty: T): Promise<T> {
  const base = process.env.API_URL;
  if (!base) return empty;
  try {
    const r = await fetch(`${base}/v1/${path}`, { cache: "no-store" });
    return r.ok ? ((await r.json()) as T) : empty;
  } catch {
    return empty;
  }
}
export const getServices = () => get<Category[]>("services", fallback as Category[]);
export const getProjects = () => get<Entry[]>("projects", []);
export const getPortfolioEntries = async () => { const entries=await getProjects(); return entries.length?entries:concepts; };
export const getPosts = () => get<Entry[]>("posts", []);
export const getBlogEntries = async () => { const entries=await getPosts(); return entries.length?entries:referenceArticles; };
export const getTestimonials = () => get<Testimonial[]>("testimonials", []);
export const getJobs = () => get<Job[]>("jobs", []);
export const getSeo = () => get<{ path: string; title: string; description: string }[]>("seo", []);
