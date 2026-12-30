import type { CSSProperties } from "react";
import type { Category } from "@/lib/content";
import { Icon } from "./ui";
import styles from "./ServiceEngagement.module.css";

// A row of existing PyOps artwork for each module. Match the copy and the
// illustration by deliverable name so the API can still reorder the steps.
type EngagementGroup = {
  sheet: string;
  row: number;
  steps: readonly (readonly [label: string, description: string])[];
};

const artwork: Record<string, EngagementGroup> = {
  "website-development": { sheet: "development", row: 0, steps: [
    ["Sitemap and content structure", "Organize your pages and content around clear navigation and business goals."],
    ["Responsive page templates", "Build flexible page layouts that work across mobile, tablet and desktop."],
    ["SEO and analytics setup", "Set up search-friendly foundations and measure key website activity."],
    ["Deployment and handover notes", "Launch the website with practical guidance for ongoing updates and support."],
  ] },
  "frontend-development": { sheet: "development", row: 1, steps: [
    ["Component library", "Create reusable interface components for a consistent user experience."],
    ["Responsive layouts", "Adapt your interface to different screen sizes and device types."],
    ["Accessibility checks", "Review keyboard navigation, contrast and accessible interface behavior."],
    ["Performance budget", "Define performance targets and review page speed and asset size."],
  ] },
  "backend-development": { sheet: "development", row: 2, steps: [
    ["Data model", "Plan the structure and relationships of your application's data."],
    ["Documented API", "Provide clear endpoint documentation for reliable integrations."],
    ["Authentication and roles", "Define secure access and permissions for different user roles."],
    ["Automated tests", "Validate important backend behavior with repeatable test coverage."],
  ] },
  "mobile-app-development": { sheet: "delivery", row: 0, steps: [
    ["Clickable prototype", "Explore the app's screens and key user journeys before development."],
    ["Android and iOS builds", "Prepare mobile builds for the agreed platforms and requirements."],
    ["Store submission support", "Assist with the app listing, release preparation and submission process."],
    ["Update plan", "Plan future improvements, maintenance and compatibility updates."],
  ] },
  "game-development": { sheet: "delivery", row: 1, steps: [
    ["Game design outline", "Define the game concept, mechanics, progression and player experience."],
    ["Playable prototype", "Test core gameplay and gather feedback on an early playable build."],
    ["Art and UI assets", "Prepare the agreed visual assets, game screens and interface elements."],
    ["Release builds", "Package and test the game for the agreed release platforms."],
  ] },
  "devops-cloud": { sheet: "delivery", row: 2, steps: [
    ["Infrastructure plan", "Define the cloud architecture, environments and deployment requirements."],
    ["Automated deployment pipeline", "Streamline builds and releases with repeatable deployment workflows."],
    ["Monitoring and alerts", "Track system health and configure meaningful operational alerts."],
    ["Runbook", "Document common operational procedures and recovery steps."],
  ] },
  "wordpress-development": { sheet: "experience", row: 0, steps: [
    ["Theme or builder setup", "Configure the WordPress theme or page builder around your requirements."],
    ["Editor training", "Explain how to manage content and make day-to-day website updates."],
    ["Speed and security pass", "Review performance and essential WordPress security settings."],
    ["Backup routine", "Plan a repeatable backup and recovery routine for your site."],
  ] },
  "ui-ux-design": { sheet: "experience", row: 1, steps: [
    ["User flows", "Map the key journeys people take to complete their tasks."],
    ["Wireframes", "Lay out content and interactions before refining the visual design."],
    ["High-fidelity screens", "Develop polished, consistent interface designs for the agreed screens."],
    ["Design handover", "Provide design assets and specifications for implementation."],
  ] },
  "ecommerce-automation": { sheet: "experience", row: 2, steps: [
    ["Process map", "Understand current business workflows and identify automation opportunities."],
    ["Role-based system", "Organize system features and access around business responsibilities."],
    ["Integrations", "Connect relevant systems to support smoother business operations."],
    ["Reports", "Present useful operational data to support business decisions."],
  ] },
  "ai-automation": { sheet: "growth", row: 0, steps: [
    ["Use-case assessment", "Identify practical opportunities and define the problem to solve."],
    ["Prototype with evaluation set", "Build an initial solution and assess it against relevant examples."],
    ["Guardrails and review steps", "Define appropriate safeguards and human review for AI workflows."],
    ["Usage and cost monitoring", "Track system usage, performance and operating costs."],
  ] },
  "seo-digital-marketing": { sheet: "growth", row: 1, steps: [
    ["Baseline audit", "Assess your current setup, performance and opportunities."],
    ["Prioritised action plan", "A clear, actionable plan focused on high-impact improvements."],
    ["Tracking setup", "Set up the right tracking to measure progress and results."],
    ["Regular reporting", "Ongoing updates with key insights and recommendations."],
  ] },
  "software-enterprise": { sheet: "growth", row: 2, steps: [
    ["Requirements specification", "Document the business goals, functional requirements and agreed scope."],
    ["Phased releases", "Deliver the software in manageable stages with regular review."],
    ["Test coverage", "Verify important workflows and agreed quality requirements."],
    ["Documentation", "Provide clear technical and user guidance for the delivered solution."],
  ] },
};

function titleCase(label: string) {
  const minor = new Set(["and", "or", "with", "for", "of", "to", "the", "a", "an", "in"]);
  return label.split(" ").map((word, index) =>
    /^[a-z][a-z-]*$/.test(word) && (index === 0 || !minor.has(word))
      ? word.charAt(0).toUpperCase() + word.slice(1)
      : word
  ).join(" ");
}

export default function ServiceEngagement({ category }: { category: Category }) {
  const group = artwork[category.slug];
  if (!category.deliverables.length) return null;
  const subtitle = category.slug === "seo-digital-marketing"
    ? "A clear, structured approach from assessment to ongoing insights."
    : "A clear, structured approach from planning to delivery.";

  return (
    <section className={styles.section} aria-labelledby="engagement-heading" data-engagement-category={category.slug}>
      <div className={styles.inner}>
        <header className={styles.header} data-motion-section>
          <span className={styles.eyebrow}><Icon name="bolt"/>Our Engagement Process</span>
          <h2 className={styles.heading} id="engagement-heading">
            What a Typical Engagement <span>Includes</span>
          </h2>
          <p className={styles.subtitle}>{subtitle}</p>
        </header>
        <ol className={styles.grid}>
          {category.deliverables.map((label, index) => {
            const column = group?.steps.findIndex(([item]) => item.trim().toLowerCase() === label.trim().toLowerCase()) ?? -1;
            const description = column >= 0 ? group?.steps[column][1] : undefined;
            return (
              <li className={styles.card} key={`${label}-${index}`} data-motion-card>
                <div className={styles.surface}>
                  <span className={styles.number} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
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
                  <div className={styles.copy}>
                    <h3 className={styles.label}>{titleCase(label)}</h3>
                    {description && <p className={styles.description}>{description}</p>}
                  </div>
                </div>
                {index < category.deliverables.length - 1 && (
                  <span className={styles.connector} data-engagement-connector aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" focusable="false"><path d="m9 5 7 7-7 7" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
