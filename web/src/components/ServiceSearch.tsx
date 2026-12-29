"use client";
import Link from "next/link";
import { useState } from "react";
import type { Category } from "@/lib/content";
import { Icon } from "./Icon";

export default function ServiceSearch({ cats }: { cats: Category[] }) {
  const [q, setQ] = useState("");
  const term = q.trim().toLowerCase();
  const shown = cats
    .map((c) => ({ ...c, services: c.name.toLowerCase().includes(term) ? c.services : c.services.filter((s) => s.name.toLowerCase().includes(term)) }))
    .filter((c) => c.services.length);
  return (
    <div className="wrap section">
      <label className="block max-w-xl text-sm font-semibold">Search services
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Try Flutter, WordPress or SEO" className="field !py-3.5 text-base font-normal" />
      </label>
      <p aria-live="polite" className="mt-3 text-sm text-muted">{shown.reduce((n, c) => n + c.services.length, 0)} services shown</p>
      {!shown.length && <p className="card mt-6">No service matches that search. <Link href="/contact" className="text-cobalt underline">Describe what you need</Link> and we will reply.</p>}
      <div className="mt-6">
        {shown.map((c) => (
          <section key={c.slug} className="grid gap-5 border-t border-line py-10 lg:grid-cols-[20rem_minmax(0,1fr)]">
            <div><Icon name={c.icon} /><h2 className="mt-3 text-2xl font-semibold"><Link href={`/services/${c.slug}`} className="hover:text-cobalt">{c.name}</Link></h2><p className="mt-2 text-sm text-muted">{c.intro}</p></div>
            <ul className="grid content-start gap-2 sm:grid-cols-2">
              {c.services.map((s) => <li data-motion-card key={s.slug}><Link href={`/services/${c.slug}/${s.slug}`} className="block h-full rounded-xl border border-line bg-white px-4 py-3 text-sm font-medium hover:border-cobalt">{s.name}</Link></li>)}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
