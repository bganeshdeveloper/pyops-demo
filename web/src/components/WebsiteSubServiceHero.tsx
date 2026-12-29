import Link from "next/link";
import { Icon, JsonLd } from "./ui";
import { site } from "@/lib/site";
import type { Category, Service } from "@/lib/content";

type Benefit = [icon: string, label: string];
type HeroDesign = {
  label: string;
  title: string;
  accent: string;
  ending?: string;
  description: string;
  primary: string;
  secondary: string;
  secondaryHref?: string;
  labelIcon?: string;
  benefits: Benefit[];
  placement: "inline" | "strip";
  mockup?: string;
  artSize?: [width: number, height: number];
};

// The ten hero designs from the supplied Website Development PDF.
const designs: Record<string, HeroDesign> = {
  "custom-website-development": {
    artSize:[812,379],
    label: "Custom Website Development", labelIcon: "code",
    title: "Custom Website", accent: "Development",
    description: "Tailor-made, scalable and high-performance websites built to match your business goals.",
    primary: "Start Your Project", secondary: "See Our Work", secondaryHref: "/portfolio", placement: "strip",
    benefits: [["stack","Fully Customized"],["rocket","Scalable & Future-Ready"],["shield","Secure & Reliable"],["monitor","Responsive on All Devices"],["chart","High Performance"],["headset","Ongoing Technical Support"]],
  },
  "business-and-corporate-websites": {
    artSize:[853,517],
    label:"Our Service", title:"Business and", accent:"Corporate Websites",
    description:"Professional, scalable and brand-focused websites for businesses and enterprises to build credibility, showcase their offerings and generate real growth.",
    primary:"Get Started Today", secondary:"Discuss Your Requirements", placement:"strip",
    benefits:[["building","Build Brand Credibility"],["monitor","Showcase Services & Products"],["chart","Generate Business Leads"],["shield","Secure & Reliable"],["stack","Scalable for Future Growth"]],
  },
  "e-commerce-website-development": {
    artSize:[858,621],
    label:"E-commerce Website Development", labelIcon:"cart", title:"Build, Launch & Grow Your", accent:"Online Store",
    description:"Custom, secure and high-performing e-commerce websites that help you sell products, manage orders and grow your business online.",
    primary:"Get Your Online Store", secondary:"Talk to Our Experts", placement:"inline",
    benefits:[["cart","Modern Storefront"],["shield","Secure Payments"],["stack","Easy Management"],["chart","Scalable & High-Performance"]],
  },
  "dynamic-website-development": {
    artSize:[853,677],
    label:"Service", labelIcon:"code", title:"Dynamic Website", accent:"Development",
    description:"Build powerful, feature-rich and scalable websites with real-time content management, dynamic functionality and a seamless user experience.",
    primary:"Get Started Today", secondary:"Discuss Your Project", placement:"inline",
    benefits:[["stack","Custom Features"],["layout","Admin Panel"],["monitor","Responsive & SEO Ready"],["shield","Secure & Scalable"]],
  },
  "landing-page-development": {
    artSize:[829,686],
    label:"Landing Page Development", labelIcon:"monitor", title:"High-Converting", accent:"Landing Page", ending:"Development",
    description:"We design and develop fast, visually stunning and conversion-focused landing pages that turn visitors into leads, customers and real business growth.",
    primary:"Get Your Landing Page", secondary:"Talk to Our Experts", placement:"inline",
    benefits:[["bolt","Fast & Lightweight"],["target","Conversion Focused"],["monitor","Fully Responsive"],["chart","SEO Ready"]],
  },
  "custom-cms-development": {
    artSize:[869,485],
    label:"Service", title:"Custom CMS", accent:"Development",
    description:"A powerful, secure and easy-to-manage Content Management System tailored to your business needs.",
    primary:"Get a Custom CMS Quote", secondary:"See How It Works", secondaryHref:"#wdp-heading", placement:"strip",
    benefits:[["stack","Fully Customizable"],["shield","Secure & Scalable"],["monitor","User-Friendly Admin Panel"],["layout","Feature-Rich & Flexible"],["rocket","Ongoing Support"]],
  },
  "web-application-development": {
    label:"Website Development", title:"Build powerful", accent:"Web Applications",
    description:"Custom applications designed around your workflows.",
    primary:"Start Your Project", secondary:"Talk to Our Experts", placement:"strip", mockup:"Dashboard",
    benefits:[["stack","Scalable architecture"],["code","API integration"],["shield","Secure access"]],
  },
  "progressive-web-applications-pwa": {
    label:"Website Development", title:"App-like experiences.", accent:"Built for the Web.",
    description:"Fast, installable web apps with offline capabilities.",
    primary:"Start Your Project", secondary:"Talk to Our Experts", placement:"strip", mockup:"Mobile app",
    benefits:[["bolt","Offline ready"],["phone","Installable"],["monitor","Responsive"]],
  },
  "website-redesign-and-modernization": {
    label:"Website Development", title:"Transform your", accent:"Digital Experience",
    description:"Modernize your website with better design and performance.",
    primary:"Start Your Project", secondary:"Talk to Our Experts", placement:"strip", mockup:"Before / After",
    benefits:[["design","Modern UI"],["chart","Performance"],["eye","Accessibility"]],
  },
  "website-maintenance-and-support": {
    label:"Website Development", title:"Keep your website", accent:"Running at its Best",
    description:"Reliable maintenance, updates and technical support.",
    primary:"Start Your Project", secondary:"Talk to Our Experts", placement:"strip", mockup:"Site health",
    benefits:[["chart","Monitoring"],["shield","Security updates"],["headset","Ongoing support"]],
  },
};


// Frontend Development hero designs from the supplied 10-page PDF.
const frontendDesigns: Record<string, HeroDesign> = {
  "reactjs-development": {
    label:"", title:"React.js", accent:"Development",
    description:"Build fast, interactive and scalable web applications with reusable React components and seamless API integrations.",
    primary:"Start Your Project", secondary:"Talk to Our Experts", placement:"strip", artSize:[846,542],
    benefits:[["stack", "Reusable|Components"], ["chart", "High-Performance|Interfaces"], ["design", "Seamless API|Integration"], ["monitor", "Responsive|Experiences"]],
  },
  "nextjs-development": {
    label:"", title:"Next.js", accent:"Development",
    description:"Create scalable web experiences with server-side rendering, static generation and search-friendly architecture.",
    primary:"Start Your Project", secondary:"Talk to Our Experts", placement:"strip", artSize:[846,542],
    benefits:[["chart", "Fast Page|Rendering"], ["search", "SEO-Friendly|Architecture"], ["stack", "Scalable|Applications"], ["cloud", "Flexible|Deployment"]],
  },
  "vuejs-development": {
    label:"", title:"Vue.js", accent:"Development",
    description:"Develop lightweight, responsive web applications with intuitive interfaces, reactive components and flexible architecture.",
    primary:"Start Your Project", secondary:"Talk to Our Experts", placement:"strip", artSize:[846,542],
    benefits:[["stack", "Reactive|Components"], ["chart", "Lightweight|Framework"], ["design", "Flexible|Integration"], ["monitor", "Responsive|UI"]],
  },
  "angular-development": {
    label:"", title:"Angular", accent:"Development",
    description:"Engineering structured, maintainable frontend solutions for complex enterprise applications and business workflows.",
    primary:"Start Your Project", secondary:"Talk to Our Experts", placement:"strip", artSize:[846,542],
    benefits:[["stack", "Modular|Architecture"], ["shield", "Type-Safe|Development"], ["design", "Enterprise|Integration"], ["chart", "Scalable|Performance"]],
  },
  "javascript-development": {
    label:"", title:"JavaScript", accent:"Development",
    description:"Build engaging web experiences with dynamic functionality, interactive interfaces and reliable browser-side logic.",
    primary:"Start Your Project", secondary:"Talk to Our Experts", placement:"strip", artSize:[846,542],
    benefits:[["code", "Modern|JavaScript"], ["spark", "Interactive|Interfaces"], ["design", "API|Integration"], ["monitor", "Cross-Browser|Compatibility"]],
  },
  "typescript-development": {
    label:"", title:"TypeScript", accent:"Development",
    description:"Create maintainable frontend applications with strong typing, more predictable code and scalable development practices.",
    primary:"Start Your Project", secondary:"Talk to Our Experts", placement:"strip", artSize:[846,542],
    benefits:[["shield", "Static Type|Checking"], ["code", "Maintainable|Codebase"], ["stack", "Scalable|Architecture"], ["design", "Framework|Integration"]],
  },
  "html5-and-css3": {
    label:"", title:"HTML5 & CSS3", accent:"Development",
    description:"Craft clean, accessible and responsive websites using semantic HTML, modern CSS and thoughtful visual design.",
    primary:"Start Your Project", secondary:"Talk to Our Experts", placement:"strip", artSize:[846,542],
    benefits:[["code", "Semantic|Markup"], ["monitor", "Responsive|Layouts"], ["shield", "Accessible|Interfaces"], ["chart", "Lightweight|Pages"]],
  },
  "tailwind-css": {
    label:"", title:"Tailwind CSS", accent:"Development",
    description:"Build polished, responsive interfaces with a utility-first approach, consistent styling and reusable UI patterns.",
    primary:"Start Your Project", secondary:"Talk to Our Experts", placement:"strip", artSize:[846,542],
    benefits:[["stack", "Utility-First|Styling"], ["spark", "Custom Design|Systems"], ["monitor", "Responsive|Interfaces"], ["chart", "Streamlined|CSS"]],
  },
  "bootstrap": {
    label:"", title:"Bootstrap", accent:"Development",
    description:"Deliver responsive websites and business applications with flexible grids, reusable components and consistent layouts.",
    primary:"Start Your Project", secondary:"Talk to Our Experts", placement:"strip", artSize:[846,542],
    benefits:[["layout", "Flexible|Grid System"], ["stack", "Reusable|Components"], ["monitor", "Mobile-First|Layouts"], ["chart", "Efficient UI|Development"]],
  },
  "responsive-ui-ux-implementation": {
    label:"", title:"Responsive UI/UX", accent:"Implementation",
    description:"Turn thoughtful designs into pixel-accurate, accessible interfaces that adapt seamlessly across desktop, tablet and mobile.",
    primary:"Start Your Project", secondary:"Talk to Our Experts", placement:"strip", artSize:[846,542],
    benefits:[["monitor", "Multi-Device|Responsive UI"], ["spark", "Design-to-Code|Precision"], ["shield", "Accessible|Experiences"], ["chart", "Performance|Focused"]],
  },
};

// Backend Development hero designs from the supplied 10-page PDF.
const backendDesigns: Record<string, HeroDesign> = {
  "php-development": {
    label:"", title:"PHP", accent:"Development",
    description:"Build reliable, dynamic web applications with maintainable PHP code, database integration and scalable server-side architecture.",
    primary:"Start Your Project", secondary:"Talk to Our Experts", placement:"strip", artSize:[846,542],
    benefits:[["code", "Custom PHP|Development"], ["database", "Database|Integration"], ["shield", "Secure|Architecture"], ["gauge", "Optimized|Performance"]],
  },
  "laravel-development": {
    label:"", title:"Laravel", accent:"Development",
    description:"Develop modern backend applications with Laravel, structured MVC architecture, powerful APIs and streamlined business workflows.",
    primary:"Start Your Project", secondary:"Talk to Our Experts", placement:"strip", artSize:[846,542],
    benefits:[["stack", "MVC|Architecture"], ["network", "REST API|Development"], ["database", "Eloquent ORM|Integration"], ["shield", "Secure|Applications"]],
  },
  "nodejs-development": {
    label:"", title:"Node.js", accent:"Development",
    description:"Create scalable, event-driven backend services with Node.js, asynchronous processing and dependable real-time API integrations.",
    primary:"Start Your Project", secondary:"Talk to Our Experts", placement:"strip", artSize:[846,542],
    benefits:[["gauge", "Asynchronous|Processing"], ["network", "Real-Time|Communication"], ["code", "API-Driven|Development"], ["stack", "Scalable|Architecture"]],
  },
  "python-development": {
    label:"", title:"Python", accent:"Development",
    description:"Engineer flexible Python backends, automation workflows and data-driven applications with clean, maintainable server-side code.",
    primary:"Start Your Project", secondary:"Talk to Our Experts", placement:"strip", artSize:[846,542],
    benefits:[["code", "Custom Python|Development"], ["spark", "Workflow|Automation"], ["network", "API & Data|Integration"], ["stack", "Modular|Architecture"]],
  },
  "rest-api-development": {
    label:"", title:"REST API", accent:"Development",
    description:"Build well-structured REST APIs that connect applications, support integration and exchange data reliably across platforms.",
    primary:"Start Your Project", secondary:"Talk to Our Experts", placement:"strip", artSize:[846,542],
    benefits:[["network", "RESTful|Endpoints"], ["shield", "Secure API|Access"], ["code", "Structured|Responses"], ["gauge", "Optimized|API Performance"]],
  },
  "graphql-api-integration": {
    label:"", title:"GraphQL API", accent:"Integration",
    description:"Connect applications through flexible GraphQL schemas and efficient queries that deliver the data each interface needs.",
    primary:"Start Your Project", secondary:"Talk to Our Experts", placement:"strip", artSize:[846,542],
    benefits:[["network", "GraphQL|Queries"], ["code", "Typed|Schemas"], ["database", "Data Source|Integration"], ["gauge", "Efficient Data|Fetching"]],
  },
  "database-architecture": {
    label:"", title:"Database", accent:"Architecture",
    description:"Design dependable database structures with clear data relationships, efficient queries and scalable storage for business applications.",
    primary:"Start Your Project", secondary:"Talk to Our Experts", placement:"strip", artSize:[846,542],
    benefits:[["database", "Data Modeling|& Design"], ["gauge", "Query|Optimization"], ["shield", "Data Integrity|& Security"], ["stack", "Scalable|Architecture"]],
  },
  "mysql-and-postgresql": {
    label:"", title:"MySQL &", accent:"PostgreSQL",
    description:"Build and optimize relational database solutions using MySQL and PostgreSQL, from schema design to reliable data management.",
    primary:"Start Your Project", secondary:"Talk to Our Experts", placement:"strip", artSize:[846,542],
    benefits:[["database", "Relational|Data Design"], ["code", "SQL Query|Development"], ["gauge", "Indexing &|Optimization"], ["shield", "Reliable Data|Management"]],
  },
  "authentication-and-authorization": {
    label:"", title:"Authentication &", accent:"Authorization",
    description:"Protect applications with secure identity verification, well-defined permissions and access controls tailored to business requirements.",
    primary:"Start Your Project", secondary:"Talk to Our Experts", placement:"strip", artSize:[846,542],
    benefits:[["key", "Secure|Authentication"], ["shield", "Role-Based|Access Control"], ["network", "Token-Based|Sessions"], ["code", "Permission|Management"]],
  },
  "custom-backend-systems": {
    label:"", title:"Custom Backend", accent:"Systems",
    description:"Build tailored backend systems that connect services, manage data and support complex business workflows as your application grows.",
    primary:"Start Your Project", secondary:"Talk to Our Experts", placement:"strip", artSize:[846,542],
    benefits:[["stack", "Custom|Architecture"], ["network", "System & API|Integration"], ["database", "Business Data|Management"], ["gauge", "Scalable|Backend Services"]],
  },
};

// Mobile App Development: the ten supplied hero reference pages.
const mobileDesigns: Record<string, HeroDesign> = {
  "flutter-app-development": {
    label:"", title:"Flutter App", accent:"Development",
    description:"Build polished, high-performance mobile apps with Flutter, a shared codebase and consistent experiences across Android and iOS.",
    primary:"Start Your Project", secondary:"Talk to Our Experts", placement:"strip", artSize:[512,314],
    benefits:[["mobile-layers","Shared|Codebase"],["mobile-phone","Android & iOS|Support"],["mobile-spark","Custom UI|Experiences"],["mobile-speed","Smooth|Performance"]],
  },
  "android-app-development": {
    label:"", title:"Android App", accent:"Development",
    description:"Create reliable native Android apps with intuitive interfaces, platform-specific features and scalable mobile architecture.",
    primary:"Start Your Project", secondary:"Talk to Our Experts", placement:"strip", artSize:[512,314],
    benefits:[["code","Native Android|Development"],["mobile-phone","Device|Compatibility"],["shield","Secure|Architecture"],["mobile-speed","Optimized|Performance"]],
  },
  "ios-app-development": {
    label:"", title:"iOS App", accent:"Development",
    description:"Develop refined native iOS apps with accessible interfaces, Apple platform capabilities and a focus on performance and reliability.",
    primary:"Start Your Project", secondary:"Talk to Our Experts", placement:"strip", artSize:[512,314],
    benefits:[["code","Native iOS|Development"],["mobile-spark","Intuitive|User Experience"],["shield","Data & Privacy|Controls"],["mobile-phone","iPhone & iPad|Support"]],
  },
  "cross-platform-applications": {
    label:"", title:"Cross-Platform", accent:"Applications",
    description:"Reach users on multiple platforms with a shared development approach, cohesive designs and flexible application architecture.",
    primary:"Start Your Project", secondary:"Talk to Our Experts", placement:"strip", artSize:[512,314],
    benefits:[["mobile-layers","Shared|Codebase"],["mobile-phone","Multi-Platform|Compatibility"],["mobile-spark","Consistent|User Experience"],["mobile-speed","Efficient|Development"]],
  },
  "e-commerce-mobile-apps": {
    label:"", title:"E-commerce", accent:"Mobile Apps",
    description:"Create convenient mobile shopping experiences with product discovery, streamlined checkout and integrated order management.",
    primary:"Start Your Project", secondary:"Talk to Our Experts", placement:"strip", artSize:[512,314],
    benefits:[["cart","Product|Catalog"],["shield","Payment|Integration"],["mobile-checklist","Order|Management"],["mobile-phone","Mobile Shopping|Experience"]],
  },
  "educational-applications": {
    label:"", title:"Educational", accent:"Applications",
    description:"Deliver engaging mobile learning experiences with interactive lessons, structured courses and tools to track learner progress.",
    primary:"Start Your Project", secondary:"Talk to Our Experts", placement:"strip", artSize:[512,314],
    benefits:[["mobile-video","Interactive|Learning"],["mobile-layers","Course & Content|Management"],["mobile-checklist","Assessment &|Progress"],["mobile-phone","Mobile Learning|Experience"]],
  },
  "business-management-apps": {
    label:"", title:"Business", accent:"Management Apps",
    description:"Streamline business operations with mobile tools for managing workflows, tracking performance and accessing essential business data.",
    primary:"Start Your Project", secondary:"Talk to Our Experts", placement:"strip", artSize:[512,314],
    benefits:[["mobile-checklist","Workflow|Management"],["chart","Business|Analytics"],["network","Team & System|Integration"],["shield","Role-Based|Access"]],
  },
  "on-demand-service-apps": {
    label:"", title:"On-Demand", accent:"Service Apps",
    description:"Connect customers and service providers through convenient booking, location-aware features and real-time status updates.",
    primary:"Start Your Project", secondary:"Talk to Our Experts", placement:"strip", artSize:[512,314],
    benefits:[["mobile-pin","Location-Based|Services"],["mobile-checklist","Service|Booking"],["network","Real-Time|Status Updates"],["shield","Payment|Integration"]],
  },
  "api-integration": {
    label:"", title:"Mobile API", accent:"Integration",
    description:"Connect mobile applications to backend systems, payment services and third-party tools through structured, reliable API integrations.",
    primary:"Start Your Project", secondary:"Talk to Our Experts", placement:"strip", artSize:[512,314],
    benefits:[["network","REST & GraphQL|Integration"],["cloud","Third-Party|Services"],["shield","Secure API|Access"],["mobile-speed","Data Sync &|Performance"]],
  },
  "app-maintenance-and-updates": {
    label:"", title:"App Maintenance", accent:"& Updates",
    description:"Keep mobile applications running reliably with planned updates, bug fixes and performance improvements as user needs evolve.",
    primary:"Start Your Project", secondary:"Talk to Our Experts", placement:"strip", artSize:[512,314],
    benefits:[["mobile-refresh","App Updates|& Enhancements"],["shield","Security|Improvements"],["mobile-speed","Performance|Monitoring"],["mobile-checklist","Bug Fixes &|Support"]],
  },
};

// Game Development: the seven supplied hero reference pages.
const gameDesigns: Record<string, HeroDesign> = {
  "2d-game-development": {
    label:"", title:"2D Game", accent:"Development",
    description:"Bring original game ideas to life with engaging 2D gameplay, custom sprites, intuitive controls and responsive performance.",
    primary:"Start Your Project", secondary:"Talk to Our Experts", placement:"strip", artSize:[512,409],
    benefits:[["game","Engaging|Gameplay"],["mobile-spark","Custom 2D|Art & Animation"],["mobile-layers","Level|Design"],["mobile-speed","Optimized|Performance"]],
  },
  "3d-game-development": {
    label:"", title:"3D Game", accent:"Development",
    description:"Create immersive 3D game experiences with original environments, expressive characters and carefully crafted gameplay mechanics.",
    primary:"Start Your Project", secondary:"Talk to Our Experts", placement:"strip", artSize:[512,409],
    benefits:[["cube","3D Worlds|& Environments"],["mobile-spark","Character|Animation"],["game","Gameplay|Mechanics"],["mobile-speed","Graphics|Optimization"]],
  },
  "mobile-game-development": {
    label:"", title:"Mobile Game", accent:"Development",
    description:"Develop original, engaging mobile games with touch-friendly controls, compelling visuals and experiences designed for Android and iOS.",
    primary:"Start Your Project", secondary:"Talk to Our Experts", placement:"strip", artSize:[512,393],
    benefits:[["mobile-phone","Android & iOS|Compatibility"],["game","Touch-Friendly|Controls"],["mobile-spark","Mobile Game|Design"],["mobile-speed","Device|Optimization"]],
  },
  "web-based-games": {
    label:"", title:"Web-Based", accent:"Games",
    description:"Build accessible, browser-based games with interactive gameplay, responsive layouts and experiences that work across supported devices.",
    primary:"Start Your Project", secondary:"Talk to Our Experts", placement:"strip", artSize:[512,393],
    benefits:[["globe","Browser-Based|Gameplay"],["code","Web Game|Development"],["mobile-phone","Responsive|Experiences"],["mobile-speed","Lightweight|Performance"]],
  },
  "interactive-applications": {
    label:"", title:"Interactive", accent:"Applications",
    description:"Design engaging interactive experiences, simulations and gamified applications that make learning and exploration more intuitive.",
    primary:"Start Your Project", secondary:"Talk to Our Experts", placement:"strip", artSize:[512,373],
    benefits:[["game","Interactive|Experiences"],["cube","Simulations|& Visualizations"],["mobile-spark","Gamified|User Journeys"],["mobile-phone","Multi-Device|Compatibility"]],
  },
  "game-ui-ux-design": {
    label:"", title:"Game UI/UX", accent:"Design",
    description:"Design clear, immersive game interfaces with intuitive navigation, cohesive visual systems and player-focused HUDs and menus.",
    primary:"Start Your Project", secondary:"Talk to Our Experts", placement:"strip", artSize:[512,373],
    benefits:[["mobile-layers","Game Menus|& HUD Design"],["mobile-spark","Visual Design|Systems"],["game","Player-Centric|Controls"],["mobile-checklist","Usability|Testing"]],
  },
  "game-backend-integration": {
    label:"", title:"Game Backend", accent:"Integration",
    description:"Connect game clients to backend services for player profiles, multiplayer features, data persistence and scalable API integrations.",
    primary:"Start Your Project", secondary:"Talk to Our Experts", placement:"strip", artSize:[512,361],
    benefits:[["network","Game & API|Integration"],["database","Player Data|Management"],["game","Multiplayer|Services"],["shield","Secure|Access Controls"]],
  },
};

// DevOps & Cloud: the twelve supplied hero reference pages.
const devopsDesigns: Record<string, HeroDesign> = {
  "aws-cloud-solutions": {
    label:"", title:"AWS Cloud", accent:"Solutions",
    description:"Build scalable cloud environments on AWS with tailored architecture, secure access controls and infrastructure designed around your workloads.",
    primary:"Start Your Project", secondary:"Talk to Our Experts", placement:"strip", artSize:[627,421],
    benefits:[["cloud","AWS Cloud|Architecture"],["network","Scalable|Infrastructure"],["shield","Secure|Access Controls"],["mobile-speed","Cost & Resource|Optimization"]],
  },
  "cloud-infrastructure-setup": {
    label:"", title:"Cloud Infrastructure", accent:"Setup",
    description:"Establish a dependable cloud foundation with compute, networking and storage configured for your application and deployment needs.",
    primary:"Start Your Project", secondary:"Talk to Our Experts", placement:"strip", artSize:[627,421],
    benefits:[["server","Compute &|Infrastructure"],["network","Cloud|Networking"],["database","Storage &|Databases"],["shield","Secure|Configuration"]],
  },
  "cloud-migration": {
    label:"", title:"Cloud", accent:"Migration",
    description:"Move applications, data and workloads to cloud infrastructure with careful planning, compatibility checks and a controlled migration process.",
    primary:"Start Your Project", secondary:"Talk to Our Experts", placement:"strip", artSize:[627,404],
    benefits:[["mobile-checklist","Migration|Assessment"],["cloud","Workload|Migration"],["database","Data|Transfer"],["shield","Risk & Downtime|Planning"]],
  },
  "aws-s3-integration": {
    label:"", title:"AWS S3", accent:"Integration",
    description:"Integrate Amazon S3 object storage into your applications for managing files, media, backups and secure access to stored content.",
    primary:"Start Your Project", secondary:"Talk to Our Experts", placement:"strip", artSize:[627,404],
    benefits:[["database","Object|Storage"],["code","Application|Integration"],["shield","Access &|Permissions"],["cloud","File & Media|Management"]],
  },
  "server-configuration": {
    label:"", title:"Server", accent:"Configuration",
    description:"Configure reliable server environments for your applications, with suitable runtime settings, networking, permissions and deployment readiness.",
    primary:"Start Your Project", secondary:"Talk to Our Experts", placement:"strip", artSize:[627,429],
    benefits:[["server","Server|Provisioning"],["code","Runtime|Configuration"],["network","Network &|DNS Setup"],["shield","Access &|Security"]],
  },
  "linux-server-management": {
    label:"", title:"Linux Server", accent:"Management",
    description:"Manage Linux server environments with system administration, planned updates, troubleshooting and resource management for reliable applications.",
    primary:"Start Your Project", secondary:"Talk to Our Experts", placement:"strip", artSize:[627,429],
    benefits:[["code","Linux|Administration"],["mobile-refresh","System|Updates"],["mobile-speed","Resource|Monitoring"],["shield","Server|Hardening"]],
  },
  "ci-cd-pipeline-automation": {
    label:"", title:"CI/CD Pipeline", accent:"Automation",
    description:"Streamline software delivery with automated build, test and deployment workflows that support consistent, repeatable application releases.",
    primary:"Start Your Project", secondary:"Talk to Our Experts", placement:"strip", artSize:[627,414],
    benefits:[["code","Automated|Builds"],["mobile-checklist","Continuous|Testing"],["network","Pipeline|Integration"],["cloud","Automated|Deployments"]],
  },
  "docker-and-containerization": {
    label:"", title:"Docker &", accent:"Containerization",
    description:"Package applications into portable Docker containers with consistent environments, dependable configuration and simplified deployment workflows.",
    primary:"Start Your Project", secondary:"Talk to Our Experts", placement:"strip", artSize:[627,414],
    benefits:[["cube","Docker|Containers"],["mobile-layers","Environment|Consistency"],["network","Service|Isolation"],["cloud","Portable|Deployment"]],
  },
  "application-deployment": {
    label:"", title:"Application", accent:"Deployment",
    description:"Launch applications into configured hosting and cloud environments with planned releases, environment management and validation before go-live.",
    primary:"Start Your Project", secondary:"Talk to Our Experts", placement:"strip", artSize:[627,418],
    benefits:[["cloud","Cloud & VPS|Deployment"],["code","Environment|Configuration"],["mobile-checklist","Release|Validation"],["mobile-refresh","Rollback|Planning"]],
  },
  "server-monitoring": {
    label:"", title:"Server", accent:"Monitoring",
    description:"Gain visibility into server health with resource metrics, uptime checks, logging and configurable alerts to support timely operational response.",
    primary:"Start Your Project", secondary:"Talk to Our Experts", placement:"strip", artSize:[627,418],
    benefits:[["chart","System|Metrics"],["mobile-speed","Uptime &|Performance"],["mobile-checklist","Logs &|Health Checks"],["network","Alerts &|Monitoring"]],
  },
  "cloud-security-and-optimization": {
    label:"", title:"Cloud Security", accent:"& Optimization",
    description:"Strengthen cloud security and optimize resource usage with access controls, security reviews and performance-focused infrastructure planning.",
    primary:"Start Your Project", secondary:"Talk to Our Experts", placement:"strip", artSize:[627,422],
    benefits:[["shield","Cloud|Security"],["network","Access &|Network Controls"],["mobile-speed","Resource|Optimization"],["chart","Cost & Usage|Visibility"]],
  },
  "hosting-management": {
    label:"", title:"Hosting", accent:"Management",
    description:"Manage web application hosting with environment configuration, domain setup, planned maintenance and monitoring to support reliable online services.",
    primary:"Start Your Project", secondary:"Talk to Our Experts", placement:"strip", artSize:[627,422],
    benefits:[["server","Hosting|Administration"],["globe","Domain & DNS|Management"],["mobile-refresh","Hosting|Maintenance"],["mobile-speed","Availability|Monitoring"]],
  },
};

// WordPress Development: the nine supplied hero reference pages.
const wordpressDesigns: Record<string, HeroDesign> = {
  "custom-wordpress-websites": {
    label:"", title:"Custom WordPress", accent:"Websites",
    description:"Create tailored WordPress websites with brand-focused design, flexible content management and a responsive experience for your audience.",
    primary:"Start Your Project", secondary:"Talk to Our Experts", placement:"strip", artSize:[512,333],
    benefits:[["mobile-spark","Custom|Website Design"],["mobile-phone","Responsive|Layouts"],["mobile-layers","Content|Management"],["mobile-speed","Performance|Focused"]],
  },
  "elementor-website-development": {
    label:"", title:"Elementor Website", accent:"Development",
    description:"Build polished WordPress websites with Elementor, customizable page layouts and intuitive visual editing for ongoing content updates.",
    primary:"Start Your Project", secondary:"Talk to Our Experts", placement:"strip", artSize:[512,333],
    benefits:[["mobile-layers","Visual Page|Building"],["mobile-spark","Custom|Layouts"],["mobile-phone","Responsive|Design"],["mobile-checklist","Easy Content|Updates"]],
  },
  "woocommerce-development": {
    label:"", title:"WooCommerce", accent:"Development",
    description:"Launch a WordPress-powered online store with customized product pages, convenient checkout and integrated shopping workflows.",
    primary:"Start Your Project", secondary:"Talk to Our Experts", placement:"strip", artSize:[512,332],
    benefits:[["cart","Custom|Online Store"],["database","Product &|Inventory"],["shield","Payment|Integration"],["mobile-checklist","Order|Management"]],
  },
  "wordpress-theme-customization": {
    label:"", title:"WordPress Theme", accent:"Customization",
    description:"Make your WordPress theme reflect your brand with custom typography, colors, layouts and responsive styling tailored to your website goals.",
    primary:"Start Your Project", secondary:"Talk to Our Experts", placement:"strip", artSize:[512,332],
    benefits:[["mobile-spark","Brand-Focused|Design"],["mobile-layers","Custom|Theme Layouts"],["mobile-phone","Responsive|Styling"],["code","Theme|Customization"]],
  },
  "plugin-development": {
    label:"", title:"Plugin", accent:"Development",
    description:"Extend WordPress functionality with custom plugins, integrations and features designed to support your specific business workflows.",
    primary:"Start Your Project", secondary:"Talk to Our Experts", placement:"strip", artSize:[512,303],
    benefits:[["code","Custom Plugin|Development"],["network","API & System|Integration"],["mobile-layers","Modular|Functionality"],["shield","Secure|Code Practices"]],
  },
  "wordpress-speed-optimization": {
    label:"", title:"WordPress Speed", accent:"Optimization",
    description:"Improve website loading and responsiveness through caching, image optimization, code refinement and performance-focused configuration.",
    primary:"Start Your Project", secondary:"Talk to Our Experts", placement:"strip", artSize:[512,303],
    benefits:[["mobile-speed","Page Speed|Optimization"],["mobile-layers","Caching &|Asset Management"],["mobile-spark","Image|Optimization"],["chart","Performance|Review"]],
  },
  "website-migration": {
    label:"", title:"Website", accent:"Migration",
    description:"Move your WordPress website to a new hosting environment with planned file and database transfers, compatibility checks and launch validation.",
    primary:"Start Your Project", secondary:"Talk to Our Experts", placement:"strip", artSize:[512,286],
    benefits:[["database","Files & Database|Transfer"],["cloud","Hosting|Migration"],["mobile-checklist","Compatibility|Checks"],["shield","Backup &|Recovery Planning"]],
  },
  "wordpress-security": {
    label:"", title:"WordPress", accent:"Security",
    description:"Strengthen your WordPress website with access controls, secure configuration, planned updates and practical monitoring for security risks.",
    primary:"Start Your Project", secondary:"Talk to Our Experts", placement:"strip", artSize:[512,286],
    benefits:[["shield","Security|Hardening"],["mobile-checklist","Security|Review"],["network","Access|Controls"],["mobile-refresh","Security|Updates"]],
  },
  "website-maintenance": {
    label:"", title:"Website", accent:"Maintenance",
    description:"Keep your WordPress website dependable with planned updates, backups, troubleshooting and ongoing performance and functionality checks.",
    primary:"Start Your Project", secondary:"Talk to Our Experts", placement:"strip", artSize:[512,282],
    benefits:[["mobile-refresh","Theme & Plugin|Updates"],["database","Backup &|Recovery"],["mobile-speed","Performance|Monitoring"],["mobile-checklist","Bug Fixes &|Support"]],
  },
};

function categoryDesigns(category: string) {
  return category === "website-development" ? designs : category === "frontend-development" ? frontendDesigns : category === "backend-development" ? backendDesigns : category === "mobile-app-development" ? mobileDesigns : category === "game-development" ? gameDesigns : category === "devops-cloud" ? devopsDesigns : category === "wordpress-development" ? wordpressDesigns : undefined;
}

export function hasDesignedSubServiceHero(category: string, service: string) {
  const group = categoryDesigns(category);
  return !!group && Object.prototype.hasOwnProperty.call(group,service);
}

function HeroBenefits({items,mockup=false,detailed=false}:{items:Benefit[];mockup?:boolean;detailed?:boolean}) {
  return <ul className="wsh-benefits" aria-label="Service benefits" style={{gridTemplateColumns:`repeat(${items.length},minmax(0,1fr))`}}>
    {items.map(([icon,label])=><li key={label}>{!mockup&&(detailed?<span className="wsh-benefit-icon"><Icon name={icon}/></span>:<Icon name={icon}/>)}<span>{detailed?<><strong>{label.split("|")[0]}</strong><span>{label.split("|")[1]}</span></>:label}</span></li>)}
  </ul>;
}

function VectorMockup({label}:{label:string}) {
  return <div className="wsh-vector" aria-hidden="true"><div className="wsh-vector-screen"><strong>{label}</strong><div className="wsh-vector-tiles"><i/><i/><i/></div><div className="wsh-vector-bar"/></div><div className="wsh-vector-base"/></div>;
}

export default function WebsiteSubServiceHero({category,service,path}:{category:Category;service:Service;path:string}) {
  const mobile = category.slug === "mobile-app-development";
  const game = category.slug === "game-development";
  const devops = category.slug === "devops-cloud";
  const wordpress = category.slug === "wordpress-development";
  const detailed = category.slug === "frontend-development" || category.slug === "backend-development" || mobile || game || devops || wordpress;
  const design = categoryDesigns(category.slug)![service.slug];
  const artGroup = wordpress ? "wordpress-subservices" : devops ? "devops-subservices" : game ? "game-subservices" : mobile ? "mobile-subservices" : category.slug === "backend-development" ? "backend-subservices" : category.slug === "frontend-development" ? "frontend-subservices" : "website-subservices";
  const query = encodeURIComponent(service.name);
  const currentLabel = detailed ? `${design.title} ${design.accent}` : service.name;
  const crumbs = [["Home","/"],["Services","/services"],...(detailed?[[devops?"DevOps & Cloud":category.name,`/services/${category.slug}`]]:[]),[currentLabel,path]];
  return <section className="wsh-hero" data-placement={design.placement} data-category={category.slug} data-mockup={design.mockup?"true":"false"} data-service={service.slug} aria-labelledby="wsh-title">
    <JsonLd data={{"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[["Home","/"],["Services","/services"],[category.name,`/services/${category.slug}`],[service.name,path]].map(([name,url],i)=>({"@type":"ListItem",position:i+1,name,item:site.url+url}))}}/>
    <div className="wrap wsh-wrap">
      <nav className="wsh-crumbs" aria-label="Breadcrumb">{crumbs.map(([name,url],i)=><span key={url}>{i>0&&<span className="wsh-crumb-divider" aria-hidden="true">{detailed?"/":"›"}</span>}{i===crumbs.length-1?<span aria-current="page">{name}</span>:<Link href={url}>{name}</Link>}</span>)}</nav>
      <div className="wsh-grid">
        <div className="wsh-copy">
          {design.label&&<p className="wsh-label">{design.labelIcon&&<Icon name={design.labelIcon}/>} {design.label}</p>}
          <h1 id="wsh-title">{design.title}<span>{design.accent}</span>{design.ending&&<span className="wsh-title-ending">{design.ending}</span>}</h1>
          <p className="wsh-intro">{design.description}</p>
          {design.placement==="inline"&&<HeroBenefits items={design.benefits}/>}
          <div className="wsh-actions">
            <Link className="wsh-primary" href={`/quote?service=${query}`}>{design.primary}<span aria-hidden="true">→</span></Link>
            <Link className="wsh-secondary" href={design.secondaryHref??`/contact?service=${query}`}>{!design.mockup&&!detailed&&<Icon name={design.secondaryHref?"eye":"message"}/>} {design.secondary}</Link>
          </div>
        </div>
        {design.mockup?<VectorMockup label={design.mockup}/>:<div className="wsh-art"><img src={`/service-art/${artGroup}/${service.slug}.png`} alt="" width={design.artSize?.[0]} height={design.artSize?.[1]} fetchPriority="high" decoding="async"/></div>}
      </div>
      {design.placement==="strip"&&<HeroBenefits items={design.benefits} mockup={!!design.mockup} detailed={detailed}/>}
    </div>
  </section>;
}
