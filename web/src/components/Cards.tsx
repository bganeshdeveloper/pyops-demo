import Link from "next/link";
import Image from "next/image";
import type { Entry } from "@/lib/content";

export function Cards({ base, items, cta }: { base: string; items: Entry[]; cta: string }) {
  return (
    <div className="mt-10 grid gap-5 md:grid-cols-3">
      {items.map((p) => (
        <Link key={p.slug} href={`${base}/${p.slug}`} className="card overflow-hidden">
          {p.image && <Image src={p.image} alt={`Screenshot or cover for ${p.title}`} width={640} height={400} className="mb-4 aspect-[16/10] w-full rounded-lg object-cover" />}
          <h3 className="text-xl font-semibold">{p.title}</h3><p className="mt-2 text-sm text-muted">{p.summary}</p>
          {p.tags && <p className="mt-3 text-xs text-muted">{p.tags}</p>}
          <p className="mt-4 text-sm font-semibold text-cobalt">{cta}</p>
        </Link>
      ))}
    </div>
  );
}
