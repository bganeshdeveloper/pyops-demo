export type IndustrySector = {
  name:string; icon:string; illustration:string; accent:string;
  intro:string; features: string[][];
};

// Practical examples of industry workflows, not claims about existing clients.
const workflows:Record<string,[string,string,string,string]> = {
  "retail & e-commerce":["cart","product discovery and checkout","catalogue and order management","customer engagement"],
  "e-commerce":["cart","product discovery and checkout","catalogue and order management","customer engagement"],
  "retail":["cart","product discovery","stock and order management","customer engagement"],
  "education":["graduation","learning and course access","enrolment and progress tracking","student communication"],
  "healthcare":["heart","appointment access","patient-facing workflows","care-team coordination"],
  "finance":["finance","secure customer access","transaction reporting","account and service workflows"],
  "logistics":["truck","shipment visibility","dispatch and delivery tracking","operational coordination"],
  "manufacturing":["factory","production visibility","inventory and asset management","operational reporting"],
  "real estate":["building","property discovery","listing and enquiry management","client communication"],
  "corporate":["briefcase","employee-facing services","internal workflows","business reporting"],
  "professional services":["briefcase","service discovery and booking","client and document workflows","customer communication"],
  "non-profit":["heart","cause awareness","donor and volunteer coordination","campaign communication"],
  "fashion":["cart","collection discovery","product and stock management","customer engagement"],
  "electronics":["cube","product comparison","catalogue and inventory management","customer support"],
  "grocery":["cart","product browsing","stock and fulfilment workflows","repeat purchases"],
  "health & beauty":["heart","product discovery","catalogue and booking workflows","customer engagement"],
  "home & furniture":["home","product browsing","catalogue and delivery workflows","customer enquiries"],
  "marketing":["chart","brand discovery","campaign engagement","audience insights"],
  "entertainment":["game","interactive experiences","content and engagement","audience interaction"],
};
type Profile = { headline:string; intro:string; features: [string,string,string][] };
const profiles:Record<string,Profile> = {
  "frontend-development":{headline:"Frontend Experiences",intro:"responsive, accessible interfaces",features:[["layout","Intuitive user interfaces","Design clear, responsive experiences for"],["bolt","Performance optimisation","Optimise interface performance and accessibility for"],["link","Connected experiences","Integrate frontend components and APIs for"]]},
  "backend-development":{headline:"Backend Solutions",intro:"secure APIs, data models and scalable backend systems",features:[["shield","Secure business logic","Build permission-aware services for"],["server","Reliable data architecture","Design data models and API endpoints for"],["link","System integration","Connect services and automate data flow for"]]},
  "mobile-app-development":{headline:"Mobile Apps",intro:"intuitive mobile applications for Android and iOS",features:[["phone","Mobile-first experiences","Create accessible mobile journeys for"],["cloud","Connected app features","Integrate app services and notifications for"],["shield","Reliable mobile workflows","Plan secure, maintainable app features for"]]},
  "game-development":{headline:"Game Experiences",intro:"interactive game and simulation experiences",features:[["game","Engaging game mechanics","Design interactive experiences around"],["design","Purpose-built experiences","Create visual and gameplay systems that support"],["chart","Feedback and progression","Plan relevant game analytics and feedback for"]]},
  "devops-cloud":{headline:"Cloud & DevOps Solutions",intro:"automated, resilient cloud infrastructure",features:[["cloud","Cloud infrastructure","Plan scalable infrastructure to support"],["rocket","Automated deployments","Create repeatable deployment workflows for"],["shield","Monitoring and resilience","Set up monitoring and recovery practices for"]]},
  "wordpress-development":{headline:"WordPress Solutions",intro:"easy-to-manage, responsive WordPress websites",features:[["layout","Custom WordPress experiences","Create content experiences for"],["stack","Content and workflow tools","Configure suitable WordPress integrations for"],["shield","Maintainable websites","Plan performance, security and ongoing updates for"]]},
  "ui-ux-design":{headline:"UI/UX Experiences",intro:"research-led, user-centred design",features:[["people","User research","Understand the needs of people involved in"],["design","UI design and prototypes","Design and validate intuitive experiences for"],["chart","Usability improvement","Review accessibility and usability for"]]},
  "ecommerce-automation":{headline:"E-commerce Automation",intro:"connected e-commerce operations and integrations",features:[["cart","Storefront workflows","Connect commerce tools to simplify"],["stack","Operational automation","Automate appropriate processes for"],["chart","Customer and reporting tools","Connect customer engagement and reporting for"]]},
  "ai-automation":{headline:"AI & Automation Solutions",intro:"practical AI-enabled workflows with appropriate human oversight",features:[["spark","AI-assisted experiences","Explore suitable AI assistance for"],["stack","Workflow automation","Connect tools and automate routine tasks for"],["shield","Monitoring and human review","Plan accuracy checks and oversight for"]]},
  "seo-digital-marketing":{headline:"Digital Marketing Solutions",intro:"data-informed SEO and digital marketing strategies",features:[["search","Search visibility","Improve discoverability with relevant content around"],["globe","Targeted marketing","Plan appropriate campaigns to support"],["chart","Measurement and optimisation","Track useful engagement and conversion metrics for"]]},
  "software-enterprise":{headline:"Enterprise Software",intro:"scalable, integrated business software",features:[["layout","Custom business applications","Develop practical tools for"],["stack","Process and system integration","Connect enterprise workflows for"],["chart","Reporting and management","Build useful dashboards and operational tools for"]]},
};
const generic:Profile={headline:"Digital Solutions",intro:"practical digital solutions",features:[["layout","Tailored experiences","Design solutions for"],["stack","Business workflows","Plan connected tools for"],["chart","Continuous improvement","Review and improve solutions for"]]};

export function serviceIndustryHeadline(slug:string) {return profiles[slug]?.headline ?? generic.headline;}
export function makeIndustrySectors(slug:string, names:string[], service:string):IndustrySector[] {
  const profile=profiles[slug] ?? generic;
  return names.map(name=>{
    const [icon,...tasks] = workflows[name.toLowerCase()] ?? ["briefcase","user-facing experiences","day-to-day workflows","business operations"];
    return {name,icon,illustration:icon==="finance"?"bank":icon,accent:profile.features[0][0],
      intro:`Explore how ${profile.intro} can support the specific workflows and goals of ${name.toLowerCase()} organisations through a tailored ${service.toLowerCase()} project.`,
      features:profile.features.map(([featureIcon,title,description],i)=>[featureIcon,title,`${description} ${tasks[i]}.`]),
    };
  });
}
