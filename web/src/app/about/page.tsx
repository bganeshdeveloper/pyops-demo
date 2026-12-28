import { Cta, Icon } from "@/components/ui";
import { BenefitStrip, CompanyHeading, CompanyHero, CompanyOverview } from "@/components/CompanyPageSections";
import HomeCapabilities from "@/components/HomeCapabilities";
import TechnologyStack from "@/components/TechnologyStack";
import WebDevelopmentProcess from "@/components/WebDevelopmentProcess";
import { getServices } from "@/lib/content";
import { technologies } from "@/lib/site";
import { meta } from "@/lib/seo";
export const generateMetadata = () => meta("/about", "About Us", "About PyOps Tech Solutions, a technology partner for digital innovation.");
const values:[string,string][]=[["people","Customer First"],["shield","Quality & Excellence"],["stack","Innovation & Learning"],["handshake","Transparency & Trust"],["people","Team Collaboration"],["headset","Long-Term Partnership"]];
const principles=[["target","Our Purpose","To empower businesses with technology that creates real and lasting value."],["eye","Our Vision","To be a trusted technology partner for businesses of all sizes."],["rocket","Our Mission","To deliver innovative, reliable and scalable solutions with a focus on quality and customer success."]];
export default async function Page() {
 const cats=await getServices();
 return <>
  <div className="fd-page company-page">
   <CompanyHero title="About" accent="PyOps" label="About Us" path="/about" intro="A technology partner helping businesses build, automate and scale with modern, reliable and future-ready solutions." art={{file:"about",crop:[468,50,550,236],label:"Illustrative modern office building"}} actions={[{label:"Get in Touch",href:"/contact"},{label:"Our Services",href:"/services"}]}/>
   <CompanyOverview label="Who We Are" title={<>A Team of Technologists, <span>Problem Solvers & Builders</span></>} description="PyOps Tech Solutions helps startups, businesses, enterprises and individuals build, launch and scale digital products. We combine technical expertise and a business-first approach to web, cloud and automation solutions." points={["Structured and collaborative development","End-to-end digital and cloud solutions","Long-term support and partnership"]} art={{file:"about",crop:[33,324,396,211],label:"Illustrative office interior"}}/>
   <section className="wrap fd-wrap company-block" aria-label="Our purpose, vision and mission"><div className="company-principles">{principles.map(([icon,title,description])=><article key={title}><Icon name={icon}/><div><h3>{title}</h3><p>{description}</p></div></article>)}</div></section>
   <section className="wrap fd-wrap company-block"><CompanyHeading label="Our Core Values" title="The Principles That Drive Us"/><BenefitStrip items={values}/></section>
   <section className="wrap fd-wrap company-block" aria-label="Our technology capabilities"><div className="company-metrics">{[["stack",cats.length,"Service Categories"],["code",cats.reduce((n,c)=>n+c.services.length,0),"Specialized Services"],["monitor",Object.values(technologies).flat().length,"Technology Tools"],["cloud",Object.keys(technologies).length,"Technology Domains"]].map(([icon,n,label])=><div key={label}><Icon name={String(icon)}/><div><strong>{n}</strong><span>{label}</span></div></div>)}</div></section>
  </div>
  <HomeCapabilities cats={cats}/>
  <TechnologyStack/>
  <WebDevelopmentProcess/>
  <Cta/>
 </>;
}
