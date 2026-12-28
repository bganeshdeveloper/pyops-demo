const env = (v: string | undefined) => v?.trim() || "";
export const site = {
  name: "PyOps Tech Solutions",
  tagline: "Your Technology Partner for Digital Innovation",
  url: env(process.env.NEXT_PUBLIC_SITE_URL) || "http://localhost:3000",
  email: env(process.env.NEXT_PUBLIC_EMAIL),
  phone: env(process.env.NEXT_PUBLIC_PHONE),
  whatsapp: env(process.env.NEXT_PUBLIC_WHATSAPP).replace(/\D/g, ""),
  address: env(process.env.NEXT_PUBLIC_ADDRESS),
  ga: env(process.env.NEXT_PUBLIC_GA_ID),
  socials: ([
    ["LinkedIn", env(process.env.NEXT_PUBLIC_LINKEDIN)],
    ["GitHub", env(process.env.NEXT_PUBLIC_GITHUB)],
    ["Instagram", env(process.env.NEXT_PUBLIC_INSTAGRAM)],
    ["Facebook", env(process.env.NEXT_PUBLIC_FACEBOOK)],
    ["X", env(process.env.NEXT_PUBLIC_X)],
    ["YouTube", env(process.env.NEXT_PUBLIC_YOUTUBE)],
    ["Behance", env(process.env.NEXT_PUBLIC_BEHANCE)],
  ] as const).filter(([, u]) => u),
};
export const nav = [
  ["Services", "/services"], ["Technologies", "/technologies"], ["Work", "/portfolio"],
  ["Industries", "/industries"], ["Pricing", "/pricing"], ["Insights", "/blog"], ["About", "/about"],
] as const;
export const technologies: Record<string, string[]> = {
  "Frontend": [
    "React",
    "Next.js",
    "Angular",
    "Vue.js",
    "TypeScript",
    "Tailwind CSS",
    "JavaScript",
    "HTML5"
  ],
  "Backend": [
    "PHP",
    "Laravel",
    "Node.js",
    "Python",
    "GraphQL",
    "Express.js",
    "Django",
    "Spring Boot"
  ],
  "Mobile & games": [
    "Flutter",
    "Android",
    "iOS",
    "Unity",
    "React Native",
    "Kotlin",
    "Swift",
    "Godot"
  ],
  "Data": [
    "MySQL",
    "PostgreSQL",
    "MongoDB",
    "Redis",
    "Firebase",
    "SQLite",
    "MariaDB",
    "Elasticsearch"
  ],
  "Cloud & DevOps": [
    "AWS",
    "Docker",
    "Linux",
    "CI/CD",
    "Kubernetes",
    "Azure",
    "Google Cloud",
    "Jenkins"
  ],
  "CMS": [
    "WordPress",
    "WooCommerce",
    "Elementor",
    "Drupal",
    "Joomla",
    "Shopify",
    "Magento",
    "Webflow"
  ],
  "AI & Machine Learning": [
    "TensorFlow",
    "PyTorch",
    "NumPy",
    "Pandas",
    "scikit-learn",
    "OpenCV"
  ]
};
export const industries: [string, string][] = [
  ["Education & E-learning", "Learning platforms, student portals and assessment tools."],
  ["E-commerce & Retail", "Stores, inventory, order handling and customer retention."],
  ["Healthcare", "Appointment and patient-facing systems designed with privacy in mind."],
  ["Finance & FinTech", "Secure dashboards, payment flows and audit-friendly records."],
  ["Startups", "MVPs that can be validated quickly and extended later."],
  ["Manufacturing", "Production tracking, inventory and reporting tools."],
  ["Logistics", "Shipment tracking, dispatch and route-related workflows."],
  ["Real Estate", "Listings, enquiry management and client portals."],
  ["Professional Services", "Booking, CRM, billing and document workflows."],
];
export const process_ = [
  ["Requirement Analysis", "We learn your goals, users and constraints."],
  ["Planning & Strategy", "Scope, milestones and architecture are agreed in writing."],
  ["UI/UX Design", "Wireframes and prototypes you can react to."],
  ["Development", "Iterative builds with regular demos."],
  ["Testing & QA", "Functional, responsive, performance and security checks."],
  ["Deployment", "A planned release with a rollback path."],
  ["Maintenance & Support", "Updates, monitoring and improvements."],
];
