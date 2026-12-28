import Link from "next/link";
import { Icon } from "./Icon";
import { JsonLd } from "./ui";
import WhyPyOps from "./WhyPyOps";
import ServiceUseCasePanels, { industryPanel, commonIndustryPanel, PanelIcon, type UseCasePanel } from "./ServiceUseCasePanels";
import ServiceCards, { categoryServiceCards, serviceCardTone } from "./ServiceCards";
import ServiceIndustryShowcase from "./ServiceIndustryShowcase";
import WebClientTestimonial from "./WebClientTestimonial";
import WebContact from "./WebContact";
import WebTechStack from "./WebTechStack";
import WebDevelopmentProcess from "./WebDevelopmentProcess";
import { groupServiceTools, serviceProcess } from "./ServiceSectionHelpers";
import { site } from "@/lib/site";
import type { Category } from "@/lib/content";

const technologies = [
  ["Unity","unity"],["Unreal Engine","unreal-engine"],["Godot","godot"],["C#","csharp"],["C++","cplusplus"],["C","c-language"],["Python","python"],["Blender","blender"],["Maya","maya"],["Substance","substance"],["Photoshop","photoshop"],["Visual Studio","visual-studio"],
] as const;
const benefits = [["game","End-to-End Game Development"],["stack","2D, 3D & AR/VR Games"],["gauge","High Performance"],["monitor","Multi-Platform Support"],["people","Game Design & Optimization"]];
const services = [
  {icon:"game",title:"Custom Game Development",description:"Build unique and engaging games tailored to your vision.",slug:"interactive-applications"},
  {icon:"phone",title:"Mobile Game Development",description:"High-performance games for Android & iOS.",slug:"mobile-game-development"},
  {icon:"monitor",title:"PC & Console Game Development",description:"Feature-rich games for Windows, macOS and consoles."},
  {icon:"vr",title:"AR / VR Game Development",description:"Immersive games with Augmented & Virtual Reality."},
  {icon:"stack",title:"2D & 3D Game Development",description:"Visually rich games with 2D/3D art, animation and effects.",slug:"2d-game-development"},
  {icon:"network",title:"Multiplayer Game Development",description:"Real-time, secure and scalable multiplayer experiences.",slug:"game-backend-integration"},
  {icon:"game",title:"Game Porting & Optimization",description:"Port your game to multiple platforms and enhance performance."},
  {icon:"headset",title:"Game Maintenance & Live Ops",description:"Updates, new features, bug fixes and performance monitoring."},
];
const processSteps = [
  ["search","Discover","Understand your idea, goals and requirements."],
  ["clipboard","Plan","Finalize game concept, features and roadmap."],
  ["pen","Design","Create game art, levels and user experience."],
  ["code","Develop","Build core gameplay and game mechanics."],
  ["shield","Test","Playtesting, bug fixing and performance tuning."],
  ["rocket","Launch & Support","Release the game and provide agreed updates."],
];
const genres = [["swords","Action"],["car","Racing"],["target","Strategy"],["puzzle","Puzzle"],["game","Adventure"],["ball","Sports"],["joystick","Simulation"],["skull","RPG"]];
const platforms = [["android","Android","mobile-game-development"],["apple","iOS","mobile-game-development"],["windows","PC (Windows)",""],["macos","macOS",""],["game","Console (PS / Xbox)",""],["globe","Web (HTML5)","web-based-games"],["vr","VR / AR",""]];
const industries = [["graduation","Education","Educational Games"],["heart","Healthcare","Therapy & Training Games"],["building","Corporate","Gamification & Training"],["megaphone","Marketing","Brand & Ad Games"],["game","Entertainment","Casual & AAA Games"]];
const faqs = [
  ["What types of games do you develop?","We develop original 2D, 3D, mobile, PC, web, multiplayer and immersive game concepts based on the project scope, audience and target platforms."],
  ["Which game engines do you use?","We evaluate Unity, Unreal Engine and Godot according to your gameplay, performance, graphics, platform and maintenance requirements."],
  ["Can you publish the game to app stores or gaming platforms?","We can assist with release preparation and submission through your developer accounts, subject to platform requirements and approvals."],
  ["Do you provide ongoing support after the game launch?","We can agree on a support plan for fixes, compatibility updates, performance monitoring and new features."],
];
const paths:Record<string,string> = {
  game:"M7 7h10c3 0 5 4 5 8 0 3-2 4-4 2l-3-3H9l-3 3c-2 2-4 1-4-2 0-4 2-8 5-8zM7 9v6m-3-3h6m6-1h.01m3 2h.01",
  monitor:"M3 4h18v13H3zM8 21h8m-4-4v4",
  vr:"M5 7h14a3 3 0 013 3v5a3 3 0 01-3 3h-3l-4-3-4 3H5a3 3 0 01-3-3v-5a3 3 0 013-3zM6 12h3m6 0h3",
  gauge:"M3 19a9 9 0 1118 0M12 15l5-5M5 13l2 1m5-7v2m5-1-1 2",
  network:"M6 12l12-6M6 12l12 6M6 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM18 3a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM18 15a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
  clipboard:"M8 4H5v17h14V4h-3M9 2h6v5H9zM8 11h8m-8 4h8m-8 3h5",
  message:"M21 11a9 9 0 01-9 9 9 9 0 01-4-.9L3 21l1.5-5A9 9 0 1121 11zM8 11h.01m4 0h.01m4 0h.01",
  swords:"M3 3l6 2 12 12-3 3L5 8zM21 3l-6 2-3 3m-5 5-4 4 3 3 5-5M15 18l3-3m-12 6-3-3",
  car:"M3 16v-5l3-6h12l3 6v5M3 16h18M5 16v3m14-3v3M3 11h18M6 14h2m8 0h2",
  target:"M12 3a9 9 0 109 9M12 7a5 5 0 105 5m-5 0 8-8m-4 0h4v4",
  puzzle:"M4 4h5a3 3 0 116 0h5v5a3 3 0 110 6v5h-5a3 3 0 11-6 0H4v-5a3 3 0 100-6z",
  ball:"M12 3a9 9 0 100 18 9 9 0 000-18zM5 7l14 10M5 17L19 7M12 3c-5 5-5 13 0 18",
  joystick:"M12 7a3 3 0 100-6 3 3 0 000 6zM12 7v8M5 15h14l2 5H3z",
  skull:"M5 13a7 7 0 1114 0l-3 4v4H8v-4zM9 12h.01m6 0h.01m-3 7v2",
  megaphone:"M3 9h4l12-5v16L7 15H3zM7 15l2 6h3l-2-5M22 9v6",
};
function GameIcon({name}:{name:string}) {return paths[name]?<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]}/></svg>:<Icon name={name}/>;}
function GameLogo({name}:{name:string}) {return <img className="technology-logo" src={`/technology-icons/${name}.svg`} width={36} height={36} alt="" aria-hidden="true" decoding="async"/>;}
function Heading({label,title,id}:{label:string;title:string;id:string}) {return <header className="fd-heading"><p className="fd-label">{label}</p><h2 id={id}>{title}</h2></header>;}
export function getStackGroups(_category:Category) {
  const quote=(name:string)=>`/quote?service=${encodeURIComponent(name)}`;
  return groupServiceTools(technologies.map(([name,icon])=>({name,href:quote(`${name} Game Development`),visual:<GameLogo name={icon}/>})),[{"title":"Game Engines","icon":"game","tone":"purple","start":0,"end":3},{"title":"Programming Languages","icon":"code","tone":"blue","start":3,"end":7},{"title":"Art & Development Tools","icon":"design","tone":"teal","start":7,"end":12}]);
}
export function getProcessSteps() {return serviceProcess(processSteps,name=><GameIcon name={name}/>);}

export function getUseCasePanels(category:Category):UseCasePanel[] {
  const quote=(name:string)=>`/quote?service=${encodeURIComponent(name)}`;
  const existing=new Set(category.services.map(s=>s.slug));
  const destination=(slug:string|undefined,name:string)=>slug&&existing.has(slug)?`/services/${category.slug}/${slug}`:quote(name);
  return [{title:"Game Genres",accent:"We Develop",description:"Build engaging experiences across different game genres.",icon:<PanelIcon name="game"/>,tiles:genres.map(([icon,label])=>({label,href:quote(`${label} Game Development`),icon:<GameIcon name={icon}/>}))},
    {title:"Platforms",accent:"We Support",description:"Develop games across mobile, desktop, console and immersive platforms.",icon:<PanelIcon name="layout"/>,tiles:platforms.map(([icon,label,slug])=>({label,href:destination(slug,`${label} Game Development`),icon:["android","apple","windows","macos"].includes(icon)?<GameLogo name={icon}/>:<GameIcon name={icon}/>}))},
    industryPanel(industries.map(([icon,label,description])=>({label,description,href:quote(`${label} – ${description}`),icon:<GameIcon name={icon}/>})))];
}

export default function GameDevelopment({category}:{category:Category}) {
  const path=`/services/${category.slug}`;
  const quote=(name:string)=>`/quote?service=${encodeURIComponent(name)}`;
  const existing=new Set(category.services.map(s=>s.slug));
  const destination=(slug:string|undefined,name:string)=>slug&&existing.has(slug)?`${path}/${slug}`:quote(name);
  const visible=new Set<string>([...services.flatMap(s=>s.slug?[s.slug]:[]),...platforms.map(([, ,slug])=>slug)]);
  const extraServices=category.services.filter(s=>!visible.has(s.slug));
  return <>
    <JsonLd data={{"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[["Home","/"],["Services","/services"],[category.name,path]].map(([name,url],i)=>({"@type":"ListItem",position:i+1,name,item:site.url+url}))}}/>
    <div className="fd-page bd-page gd-page">
      <section className="fd-hero" aria-labelledby="gd-title"><div className="wrap fd-wrap">
        <nav className="fd-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">›</span><Link href="/services">Services</Link><span aria-hidden="true">›</span><span aria-current="page">{category.name}</span></nav>
        <div className="fd-hero-grid"><div className="fd-hero-copy"><p className="fd-label">Service</p><h1 id="gd-title">Game <span>Development</span></h1><p>Turn your gaming ideas into immersive, high-performance and scalable games across mobile, PC, web and console platforms.</p><div className="fd-actions"><Link href={quote(category.name)} className="fd-primary">Get Started <span aria-hidden="true">→</span></Link><Link className="fd-secondary" href={`/contact?service=${encodeURIComponent(category.name)}`}><GameIcon name="message"/>Talk to Our Experts</Link></div></div><div className="gd-art gd-hero-art" aria-hidden="true"/></div>
        <ul className="fd-benefits" aria-label="Game development benefits">{benefits.map(([icon,label])=><li key={label}><GameIcon name={icon}/><span>{label}</span></li>)}</ul>
      </div></section>
      <section className="fd-overview" aria-labelledby="gd-overview-title"><div className="wrap fd-wrap fd-overview-grid"><div className="gd-art gd-overview-art" aria-hidden="true"/><div className="fd-overview-copy"><p className="fd-label">Overview</p><h2 id="gd-overview-title">Immersive Game <span className="gd-gradient">Development</span> for Modern <span className="gd-gradient">Platforms</span></h2><p>We create engaging, visually stunning and performance-driven games using proven engines and modern technologies. From concept and design to development, testing and publishing, we deliver game development solutions.</p><ul>{["Creative game concepts & engaging gameplay","High-quality graphics, animations and sound","Cross-platform, scalable and future-ready games"].map(item=><li key={item}><span aria-hidden="true">✓</span>{item}</li>)}</ul></div></div></section>
      <ServiceCards category={category} cards={[
        ...services.map((s, index)=>({title:s.title, description:s.description, href:destination(s.slug,s.title), icon:<GameIcon name={s.icon}/>, tone:serviceCardTone(s.icon,index)})),
        ...categoryServiceCards(category,extraServices),
      ]}/>
      <WebTechStack service={category.name} groups={getStackGroups(category)}/>
      <WebDevelopmentProcess service={category.name} steps={getProcessSteps()}/>
      <ServiceUseCasePanels panels={getUseCasePanels(category)}/>
      <ServiceIndustryShowcase category={category} panels={getUseCasePanels(category)}/>
    </div>
    <WhyPyOps/>
    <div className="fd-page bd-page bd-lower gd-page">
      <WebClientTestimonial/>
      <WebContact service={category.name}/>
      <section className="bd-questions" aria-labelledby="gd-faq-title"><div className="wrap fd-wrap bd-faq-layout">
        <div className="bd-faq-copy"><p className="fd-label">Frequently Asked Questions</p><h2 id="gd-faq-title">FAQs</h2><p>Find quick answers to common questions about our game development services.</p></div>
        <div className="bd-faq-list">{faqs.map(([q,a])=><details key={q} name="game-faq"><summary><span>{q}</span><span className="bd-plus" aria-hidden="true"/></summary><p>{a}</p></details>)}</div>
        <aside className="bd-consult"><div><GameIcon name="game"/><h2>Let’s Build Your Game</h2></div><p>Have a game idea? Share your requirements and get a development plan.</p><Link href={quote(category.name)}>Get a Free Consultation <span aria-hidden="true">→</span></Link></aside>
      </div></section>
    </div>
  </>;
}
