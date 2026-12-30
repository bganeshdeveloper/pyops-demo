// Additional technologies already represented in the site's service-specific stacks.
// Keep the featured cards and the scrolling technology strip unchanged.
export type CatalogTool = {
  name: string;
  svg?: string;
  sprite?: string;
};

const svg = (name: string, file: string): CatalogTool => ({ name, svg: file });
const primary = (name: string): CatalogTool => ({ name });
const ai = (name: string, sprite: string): CatalogTool => ({ name, sprite });

export const extraTechnologyTools: Record<string, CatalogTool[]> = {
  Frontend: [
    svg("CSS3", "css3"), svg("Bootstrap", "bootstrap"),
  ],
  Backend: [
    svg("Java", "java"), svg(".NET", "dotnet"), svg("REST APIs", "rest-api"),
    svg("gRPC", "grpc"), svg("RabbitMQ", "rabbitmq"), svg("Kafka", "kafka"),
  ],
  "Mobile & games": [
    svg("Java", "java"), svg("Dart", "dart"), svg("Unreal Engine", "unreal-engine"),
    svg("C#", "csharp"), svg("C++", "cplusplus"), svg("C", "c-language"),
    primary("Firebase"), svg("Blender", "blender"), svg("Maya", "maya"),
    svg("Substance", "substance"), svg("Photoshop", "photoshop"),
    svg("Visual Studio", "visual-studio"),
  ],
  Data: [
    svg("Cassandra", "cassandra"), svg("Amazon S3", "amazon-s3"),
    svg("Apache Spark", "apache-spark"), svg("Airflow", "airflow"),
  ],
  "Cloud & DevOps": [
    primary("GitHub"), svg("GitLab CI", "gitlab-ci"), svg("Terraform", "terraform"),
    svg("Ansible", "devops/ansible"), svg("Prometheus", "prometheus"),
    svg("Grafana", "grafana"), svg("Serverless", "serverless"),
    svg("Selenium", "selenium"), svg("Cypress", "cypress"),
  ],
  CMS: [
    svg("Gutenberg", "wordpress/gutenberg"), svg("ACF", "wordpress/acf"),
    svg("Yoast SEO", "wordpress/yoast-seo"), primary("Rank Math"),
    svg("BigCommerce", "ecommerce/bigcommerce"),
  ],
  "AI & Machine Learning": [
    primary("Python"), ai("OpenAI", "openai"), ai("Claude", "claude"),
    ai("Gemini", "gemini"), ai("Meta Llama", "llama"),
    svg("Microsoft Azure AI", "ai/azure"), svg("AWS AI", "ai/aws"),
    ai("LangChain", "langchain"), ai("n8n", "n8n"), ai("Zapier", "zapier"),
  ],
};

export function fullTechnologyList(group: string, featured: string[]): CatalogTool[] {
  const tools = [...featured.map(primary), ...(extraTechnologyTools[group] || [])];
  return tools.filter((tool, index) => tools.findIndex(item => item.name === tool.name) === index);
}
