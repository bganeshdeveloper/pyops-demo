import type { CSSProperties } from "react";
import type { Category } from "@/lib/content";
import { Icon } from "./ui";
import styles from "./ServiceEngagement.module.css";

// Illustrations are grouped in four artwork sheets. Each row corresponds to
// a service module and each column corresponds to its existing deliverable.
// Match by the deliverable text rather than its position so API reordering is safe.
const artwork: Record<string, { sheet: string; row: number; labels: readonly string[] }> = {
  "website-development": { sheet: "development", row: 0, labels: ["Sitemap and content structure", "Responsive page templates", "SEO and analytics setup", "Deployment and handover notes"] },
  "frontend-development": { sheet: "development", row: 1, labels: ["Component library", "Responsive layouts", "Accessibility checks", "Performance budget"] },
  "backend-development": { sheet: "development", row: 2, labels: ["Data model", "Documented API", "Authentication and roles", "Automated tests"] },
  "mobile-app-development": { sheet: "delivery", row: 0, labels: ["Clickable prototype", "Android and iOS builds", "Store submission support", "Update plan"] },
  "game-development": { sheet: "delivery", row: 1, labels: ["Game design outline", "Playable prototype", "Art and UI assets", "Release builds"] },
  "devops-cloud": { sheet: "delivery", row: 2, labels: ["Infrastructure plan", "Automated deployment pipeline", "Monitoring and alerts", "Runbook"] },
  "wordpress-development": { sheet: "experience", row: 0, labels: ["Theme or builder setup", "Editor training", "Speed and security pass", "Backup routine"] },
  "ui-ux-design": { sheet: "experience", row: 1, labels: ["User flows", "Wireframes", "High-fidelity screens", "Design handover"] },
  "ecommerce-automation": { sheet: "experience", row: 2, labels: ["Process map", "Role-based system", "Integrations", "Reports"] },
  "ai-automation": { sheet: "growth", row: 0, labels: ["Use-case assessment", "Prototype with evaluation set", "Guardrails and review steps", "Usage and cost monitoring"] },
  "seo-digital-marketing": { sheet: "growth", row: 1, labels: ["Baseline audit", "Prioritised action plan", "Tracking setup", "Regular reporting"] },
  "software-enterprise": { sheet: "growth", row: 2, labels: ["Requirements specification", "Phased releases", "Test coverage", "Documentation"] },
};
export default function ServiceEngagement({ category }: { category: Category }) {
  const group = artwork[category.slug];
  if (!category.deliverables.length) return null;

  return (
    <section className={styles.section} aria-labelledby="engagement-heading" data-engagement-category={category.slug}>
      <div className={styles.inner}>
        <h2 className={styles.heading} id="engagement-heading">
          What a typical engagement <span>includes</span>
        </h2>
        <ul className={styles.grid}>
          {category.deliverables.map((label, index) => {
            const column = group?.labels.findIndex(item => item.trim().toLowerCase() === label.trim().toLowerCase()) ?? -1;
            return (
              <li className={styles.card} key={`${label}-${index}`}>
                <div className={styles.visual} aria-hidden="true">
                  {group && column >= 0 ? (
                    <div className={styles.crop} style={{
                      "--column": column,
                      "--row": group.row,
                    } as CSSProperties}>
                      <img className={styles.art} src={`/service-art/engagement/${group.sheet}.png`} alt="" loading="lazy" decoding="async"/>
                    </div>
                  ) : (
                    <div className={styles.fallback}><Icon name={category.icon || "stack"}/></div>
                  )}
                </div>
                <span className={styles.label}>{label}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
