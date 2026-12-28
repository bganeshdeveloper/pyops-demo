import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "./Icon";
import { TechnologyLogo } from "./TechnologyLogo";

export type StackTool = { name: string; logo?: string; svg?: string; visual?: ReactNode; href?: string };
type Tool = StackTool;
export type StackGroup = { title: string; icon: string; tone: string; tools: Tool[] };

// Reuse the supplied technology artwork wherever an exact matching logo exists.
// Additional SVGs come from the supplied archive; development practices use original vector illustrations.
const tool = (name: string, logo = name): Tool => ({ name, logo });
const svg = (name: string, filename: string): Tool => ({ name, svg: filename });

const defaultGroups: StackGroup[] = [
  { title: "Languages & Frameworks", icon: "code", tone: "purple", tools: [tool("Python"), tool("Node.js"), svg(".NET", "dotnet"), tool("React"), tool("Angular"), tool("Vue.js"), tool("TypeScript")] },
  { title: "Database & Storage", icon: "database", tone: "blue", tools: [tool("PostgreSQL"), tool("MySQL"), tool("MongoDB"), tool("Redis"), tool("Elasticsearch"), svg("Cassandra", "cassandra"), svg("Amazon S3", "amazon-s3")] },
  { title: "Cloud & Infrastructure", icon: "cloud", tone: "teal", tools: [tool("AWS"), tool("Azure"), tool("GCP", "Google Cloud"), tool("Docker"), tool("Kubernetes"), svg("Terraform", "terraform"), svg("Serverless", "serverless")] },
  { title: "AI/ML & Data", icon: "cube", tone: "orange", tools: [tool("TensorFlow"), tool("PyTorch"), tool("scikit-learn"), tool("Pandas"), tool("NumPy"), svg("Apache Spark", "apache-spark"), svg("Airflow", "airflow")] },
  { title: "APIs & Messaging", icon: "link", tone: "pink", tools: [svg("REST", "rest-api"), tool("GraphQL"), svg("gRPC", "grpc"), svg("RabbitMQ", "rabbitmq"), svg("Kafka", "kafka")] },
  { title: "DevOps & Quality", icon: "infinity", tone: "purple", tools: [tool("Jenkins"), svg("GitLab CI", "gitlab-ci"), tool("GitHub Actions", "CI/CD"), svg("Prometheus", "prometheus"), svg("Grafana", "grafana"), svg("Selenium", "selenium"), svg("Cypress", "cypress")] },
  { title: "Way of Working", icon: "refresh", tone: "blue", tools: [svg("Scrum", "scrum"), svg("Kanban", "kanban"), svg("Extreme Programming (XP)", "extreme-programming"), svg("DevOps", "devops"), svg("TDD", "tdd"), svg("BDD", "bdd"), svg("Agile", "agile")] },
];

function StackIcon({ name }: { name: string }) {
  const paths: Record<string, string> = {
    database: "M3 6c0-5 18-5 18 0s-18 5-18 0zM3 6v12c0 5 18 5 18 0V6M3 12c0 5 18 5 18 0",
    link: "M12 6v6m0 0-7 6m7-6 7 6M12 2a2 2 0 1 0 0 4 2 2 0 1 0 0-4zM5 18a2 2 0 1 0 0 4 2 2 0 1 0 0-4zM19 18a2 2 0 1 0 0 4 2 2 0 1 0 0-4z",
    infinity: "M12 12C9 8 7 6 4.5 8.5S2 17 7 17c2 0 3.5-2 5-5s3.5-5 5.5-5c5 0 5 6 2 8.5S15 16 12 12z",
    refresh: "M20 7v5h-5M4 17v-5h5M20 12a8 8 0 0 0-14-5M4 12a8 8 0 0 0 14 5",
  };
  return paths[name] ? <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]}/></svg> : <Icon name={name}/>;
}

export default function WebTechStack({service = "Web App Development", groups = defaultGroups}: {service?: string; groups?: StackGroup[]}) {
  return (
    <section className="wts-section" aria-labelledby="wts-heading">
      <div className="wrap wts-wrap">
        <header className="wts-heading">
          <p className="wts-label"><Icon name="stack"/>Our Tech Stack</p>
          <h2 id="wts-heading">Tech Stack for <span>{service}</span></h2>
          <p>We choose the right technologies and development practices for your project's requirements, performance and long-term growth.</p>
        </header>
        <div className="wts-table">
          {groups.map(group => (
            <section className="wts-row" data-tone={group.tone} key={group.title} aria-label={group.title}>
              <h3 className="wts-group"><span className="wts-group-icon"><StackIcon name={group.icon}/></span><span>{group.title}</span></h3>
              <ul className="wts-tools">
                {group.tools.map(item => {
                  const content = <>{item.visual ?? (item.logo ? <TechnologyLogo name={item.logo}/> : item.svg ? <img className="technology-logo" src={`/technology-icons/${item.svg}.svg`} alt="" aria-hidden="true" width={32} height={32} decoding="async"/> : <span className="wts-mark"><StackIcon name="code"/></span>)}<span>{item.name}</span></>;
                  return <li key={item.name}>{item.href ? <Link className="wts-tool-link" href={item.href}>{content}</Link> : content}</li>;
                })}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
