import type { ReactNode } from "react";
import { Icon } from "./Icon";

export type ProcessStep = {title:string; description:string; icon:string; tone:string; visual?:ReactNode};
const defaultSteps: ProcessStep[] = [
  { title: "Discovery Workshops", description: "Collaborative sessions define your business goals, user stories, project scope and technical requirements before development begins.", icon: "search", tone: "blue" },
  { title: "Design & Prototyping", description: "Create intuitive interfaces and validate key ideas early with wireframes, prototypes and a clear plan for scalability and security.", icon: "design", tone: "violet" },
  { title: "Iterative Development with Sprints", description: "Build in manageable increments, review progress regularly and refine the solution using feedback from each sprint.", icon: "code", tone: "green" },
  { title: "Continuous Integration & Delivery", description: "Use automated build and testing workflows where appropriate to support consistent releases and reduce integration risks.", icon: "stack", tone: "orange" },
  { title: "Proactive Quality Assurance", description: "Check functionality, responsiveness, performance and security throughout the project, not just before launch.", icon: "shield", tone: "violet" },
  { title: "Smooth Deployment & Handover", description: "Deploy to your agreed hosting environment, provide documentation and hand over the source code and maintenance guidance as agreed.", icon: "rocket", tone: "blue" },
];

export default function WebDevelopmentProcess({steps = defaultSteps, service, label = "Our Development Process", title, description}: {steps?: ProcessStep[]; service?: string; label?:string; title?:ReactNode; description?:string}) {
  return (
    <section className="wdp-section" aria-labelledby="wdp-heading">
      <div className="wrap wdp-wrap">
        <header className="wdp-heading">
          <p className="wdp-label"><Icon name="stack"/>{label}</p>
          <h2 id="wdp-heading">{title ?? <>How <span>We Work</span></>}</h2>
          <p>{description ?? (service ? `Our structured approach to ${service} combines clear milestones, collaboration and quality checks from discovery to delivery.` : "At PyOps, we combine Agile flexibility with engineering discipline and clear communication throughout the development process.")}</p>
        </header>
        <ol className="wdp-timeline">
          {steps.map((step, index) => (
            <li className="wdp-step" key={step.title} data-tone={step.tone}>
              <span className="wdp-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <div className="wdp-card">
                <div className="wdp-art" aria-hidden="true"><span className="wdp-art-main">{step.visual ?? <Icon name={step.icon}/>}</span><span className="wdp-art-spark"><Icon name={index === 0 || index === 4 ? "shield" : "spark"}/></span></div>
                <div className="wdp-copy"><h3>{step.title}</h3><p>{step.description}</p></div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
