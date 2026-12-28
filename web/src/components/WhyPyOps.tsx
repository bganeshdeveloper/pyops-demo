import Link from "next/link";
import { Icon } from "./ui";

const why = [
  ["Structured development approach", "Clear requirements, milestones and demos from start to launch."],
  ["Scalable architecture", "Modular systems that can grow without a rewrite."],
  ["Security-first development", "Validation, access control and secret handling planned from day one."],
  ["Modern technologies", "Well-supported tools chosen for your requirement, not for fashion."],
  ["Transparent communication", "You see progress, risks and decisions as they happen."],
  ["Reliable technical support", "Maintenance options after launch."],
];
export default function WhyPyOps() {
  return (
    <section className="pyops-why pw-reference" aria-labelledby="why-pyops-title">
        <svg className="pw-wave" viewBox="0 0 1440 110" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="pw-wave-fill" x2="0" y2="1"><stop stopColor="#0879cf" stopOpacity=".65"/><stop offset="1" stopColor="#06234e"/></linearGradient></defs><path d="M0 58Q120 -32 245 42T510 100Q680 38 810 60T1050 85Q1150 75 1260 36T1440 26V110H0Z" fill="url(#pw-wave-fill)" stroke="#238ee0" strokeOpacity=".5"/></svg>
        <div className="wrap pw-layout">
          <div className="pw-intro">
            <div className="pw-label"><Icon name="stack"/> WHY PYOPS</div>
            <h2 id="why-pyops-title">Built on Trust.<br/><span>Driven by Engineering.</span></h2>
            <p>Good software starts with understanding your business. Our approach brings together thoughtful engineering, clear communication and support beyond launch.</p>
            <div className="pw-values"><span><Icon name="shield"/>Reliable</span><span><Icon name="people"/>Collaborative</span><span><Icon name="bolt"/>Result-Driven</span></div>
            <div className="pw-callout"><span className="pw-call-icon"><Icon name="handshake"/></span><div><h3>Let’s build with purpose.</h3><p>Tell us about your goals and explore the right next step.</p></div></div>
            <Link href="/quote" className="pw-link">Discuss Your Project <span aria-hidden="true">→</span></Link>
            <img className="pw-art" src="/why-engineering.svg" alt="" width="360" height="210"/>
          </div>
          <ul className="pw-benefits" aria-label="Our engineering principles">
            {why.map(([title, description], i) => <li key={title} className={`pw-benefit pw-tone-${i}`}>
              <span className="pw-icon" aria-hidden="true"><Icon name={["stack", "cube", "shield", "code", "people", "headset"][i]}/></span>
              <div><h3>{title}</h3><p>{description}</p></div>
              <span className="pw-index" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
            </li>)}
          </ul>
        </div>
      </section>
  );
}
