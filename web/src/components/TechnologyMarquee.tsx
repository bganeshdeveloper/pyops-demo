import { TechnologyLogo } from "./TechnologyLogo";

export default function TechnologyMarquee({ names }: { names: string[] }) {
  return (
    <div className="wrap pyops-tech-strip pyops-tech-marquee">
      <p className="pyops-marquee-label" id="hero-technologies-label">Technologies we work with:</p>
      <div className="pyops-marquee-row" role="region" aria-labelledby="hero-technologies-label" tabIndex={0}>
        <div className="pyops-marquee-track">
          {[false, true].map(duplicate => (
            <ul className="pyops-marquee-list" aria-hidden={duplicate || undefined} key={String(duplicate)}>
              {names.map(name => <li key={name}><TechnologyLogo name={name}/><span>{name}</span></li>)}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}
