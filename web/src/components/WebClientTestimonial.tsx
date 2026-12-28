import Link from "next/link";
import { getTestimonials } from "@/lib/content";
import { Icon } from "./Icon";

function mediaUrl(value?: string) {
  const url = value?.trim();
  if (!url) return undefined;
  if (/^\/(?!\/)[^\\]*$/.test(url)) return url;
  try { return new URL(url).protocol === "https:" ? url : undefined; } catch { return undefined; }
}

export default async function WebClientTestimonial({contactHref="#web-talk"}: {contactHref?:string} = {}) {
  const testimonials = await getTestimonials();
  const featured = testimonials.find(t => t.client_name?.trim() && t.quote?.trim());
  // A configured video must be the owner-approved client recording for the displayed quote.
  const video = featured ? mediaUrl(process.env.WEB_TESTIMONIAL_VIDEO_URL) : undefined;
  const poster = video ? mediaUrl(process.env.WEB_TESTIMONIAL_POSTER_URL) : undefined;
  return (
    <section className="wct-section" aria-labelledby="wct-heading">
      <div className="wrap wce-wrap">
        <header className="wce-heading">
          <p className="wce-label"><Icon name="people"/> Client Testimonials</p>
          <h2 id="wct-heading">Hear From <span>Our Clients</span></h2>
          <p>Client feedback on working with PyOps and building digital solutions together.</p>
        </header>
        <div className="wct-card">
          <div className="wct-copy">
            <span className="wct-quote-icon" aria-hidden="true">“</span>
            {featured ? <>
              <blockquote>{featured.quote}</blockquote>
              <div className="wct-author"><span className="wct-avatar" aria-hidden="true"><Icon name="people"/></span><div><strong>{featured.client_name}</strong><p>{featured.client_role}</p></div><span className="wct-author-quote" aria-hidden="true">”</span></div>
            </> : <>
              <h3>Client feedback</h3>
              <p>Client testimonials and approved video recordings will appear here when available.</p>
              <Link className="wct-cta" href={contactHref}>Discuss your project <span aria-hidden="true">→</span></Link>
            </>}
          </div>
          <div className="wct-visual">
            {video ? <video controls preload="metadata" poster={poster} aria-label="Client testimonial video" src={video}/> : <div className="wct-brand-visual" aria-hidden="true"><div className="wct-brand-orbit"/><div className="wct-brand-icon"><Icon name="handshake"/></div><span className="wct-brand-title">PyOps<span>.</span></span><small>TECH SOLUTIONS</small></div>}
          </div>
        </div>
      </div>
    </section>
  );
}
