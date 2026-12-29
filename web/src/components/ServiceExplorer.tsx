"use client";
import Link from "next/link";
import { useState } from "react";
import type { Category } from "@/lib/content";

export default function ServiceExplorer({ cats }: { cats: Category[] }) {
  const [active, setActive] = useState(cats[0]?.slug);
  const c = cats.find((x) => x.slug === active) ?? cats[0];
  if (!c) return null;
  return (
    <div className="mt-12 grid min-w-0 grid-cols-1 overflow-hidden rounded-3xl border border-line bg-white lg:grid-cols-[20rem_minmax(0,1fr)]">
      <div role="group" aria-label="Service categories" className="flex min-w-0 max-w-full gap-2 overflow-x-auto border-b border-line p-3 lg:flex-col lg:gap-1 lg:border-b-0 lg:border-r">
        {cats.map((x) => (
          <button key={x.slug} type="button" aria-pressed={x.slug === c.slug} onClick={() => setActive(x.slug)}
            className="shrink-0 rounded-xl px-4 py-3 text-left text-sm font-medium transition-colors hover:bg-paper aria-pressed:bg-ink aria-pressed:text-white">{x.name}</button>
        ))}
      </div>
      <div className="p-6 md:p-10">
        <h3 className="text-2xl font-semibold md:text-3xl">{c.name}</h3>
        <p className="mt-3 max-w-xl text-muted">{c.intro}</p>
        <ul className="mt-7 grid gap-x-8 sm:grid-cols-2">
          {c.services.map((s) => (
            <li data-motion-card key={s.slug} className="border-t border-line"><Link href={`/services/${c.slug}/${s.slug}`} className="block py-3 text-sm font-medium hover:text-cobalt">{s.name}</Link></li>
          ))}
        </ul>
        <Link href={`/services/${c.slug}`} className="btn-primary mt-8">Explore {c.name}</Link>
      </div>
    </div>
  );
}
