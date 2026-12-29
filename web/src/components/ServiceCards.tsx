import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "./Icon";
import type { Category, Service } from "@/lib/content";

export type ServiceCard = {
  title: string;
  description: string;
  href: string;
  icon: ReactNode;
  tone?: string;
};

const iconTones: Record<string, string> = {
  code: "violet", design: "violet", pen: "violet", stack: "teal", cubes: "teal",
  database: "orange", cart: "green", shield: "green", access: "green",
  file: "pink", document: "pink", news: "pink", people: "violet", chart: "teal",
  network: "teal", link: "teal", phone: "violet", rocket: "blue",
  settings: "orange", tools: "blue", building: "violet", refresh: "blue",
  monitor: "blue", layout: "blue", globe: "blue", cloud: "blue",
  search: "blue", brush: "pink", plug: "orange", bolt: "orange", puzzle: "green",
};
const tones = ["blue", "violet", "green", "orange", "teal", "pink"];
export function serviceCardTone(icon: string, index: number) {
  return iconTones[icon] ?? tones[index % tones.length];
}

export function categoryServiceCards(category: Category, services: Service[] = category.services): ServiceCard[] {
  return services.map((s, index) => ({
    title: s.name, description: s.summary,
    href: `/services/${category.slug}/${s.slug}`,
    icon: <Icon name={category.icon}/>,
    tone: serviceCardTone(category.icon, index),
  }));
}

export default function ServiceCards({
  category, cards, description, related = false,
}: {
  category: Category;
  cards?: ServiceCard[];
  description?: string;
  related?: boolean;
}) {
  const items = cards ?? categoryServiceCards(category);
  if (!items.length) return null;
  const name = category.name.replace(/\s+Solutions$/i, "");
  return (
    <section className="wd-services" aria-labelledby="wd-services-title">
      <div className="wrap">
        <header className="wd-services-heading">
          <p>{related ? "Explore Our Services" : `Our ${name} Services`}</p>
          <h2 id="wd-services-title">{related ? <>Related <span>Services</span></> : <>Complete <span>{name}</span> Solutions</>}</h2>
          <p>{description ?? (related ? `Explore more of our ${category.name.toLowerCase()} services.` : category.intro)}</p>
        </header>
        <div className="wd-services-grid">
          {items.map((item, index) => (
            <Link key={`${item.href}-${item.title}`} data-tone={item.tone ?? tones[index % tones.length]} className="wd-service-card" href={item.href}>
              <span className="wd-service-icon" aria-hidden="true">{item.icon}</span>
              <div className="wd-service-copy"><h3>{item.title}</h3><p>{item.description}</p></div>
              <span className="wd-service-arrow" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.7" strokeLinecap="round" strokeLinejoin="round" focusable="false"><path d="M4 12h16m-7-7 7 7-7 7"/></svg></span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
