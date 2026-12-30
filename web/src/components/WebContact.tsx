"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Icon } from "./Icon";
import NumericLeadInput, { isValidBudget, isValidPhone } from "./NumericLeadInput";

const paths: Record<string,string> = {
  mail:"M3 5h18v14H3zM3 5l9 8 9-8",
  user:"M12 11a4 4 0 100-8 4 4 0 000 8zM4 21v-2a8 8 0 0116 0v2z",
  message:"M21 11a9 9 0 01-9 9 9 9 0 01-4-.9L3 21l1.5-5A9 9 0 1121 11zM8 11h.01m4 0h.01m4 0h.01",
  lock:"M5 10h14v11H5zM8 10V7a4 4 0 118 0v3M12 14v3",
  budget:"M3 6h18v14H3zM3 10h18M7 15h4m5 0h2",
  send:"M2 11 22 3l-7 19-4-8-9-3zm9 3 6-6",
};
function ContactIcon({name}:{name:string}) {
  return paths[name] ? <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]}/></svg> : <Icon name={name}/>;
}

export default function WebContact({service = "Website Development"}: {service?: string}) {
  const [status,setStatus]=useState<"idle"|"sending"|"sent">("idle");
  const [error,setError]=useState("");
  async function submit(e:FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if(status==="sending") return;
    const form=new FormData(e.currentTarget);
    const read=(name:string)=>String(form.get(name)||"").trim();
    const first=read("firstName"),budget=read("budget"),phone=read("phone"),email=read("email"),message=read("message");
    if(!isValidPhone(phone)){setError("Enter a phone number with exactly 10 digits, without spaces or symbols.");return;}
    if(!isValidBudget(budget)){setError("Enter a positive whole-number budget in INR (up to 12 digits).");return;}
    if(first.length<2||!budget||!email||message.length<10||read("consent")!=="yes") {
      setError("Please complete all fields and confirm the consent checkbox.");return;
    }
    setStatus("sending");setError("");
    try{
      const response=await fetch("/api/lead",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:"contact",source:"service",name:first,email,phone,service,budget,message,consent:"yes",website:read("website")})});
      if(response.ok){setStatus("sent");return;}
      const data=await response.json().catch(()=>null);
      setError(typeof data?.error==="string"?data.error:"Unable to send your message. Please try again.");
    } catch {setError("Network error. Please try again.");}
    setStatus("idle");
  }
  return (
    <section id="web-talk" className="wlc-section" aria-labelledby="wlc-title">
      <div className="wrap wce-wrap wlc-layout">
        <div className="wlc-copy">
          <p className="wce-label"><ContactIcon name="message"/> Let’s Talk</p>
          <h2 id="wlc-title">Let’s <span>Talk</span></h2>
          <p>Schedule a conversation with our team to discuss your {service} requirements.</p>
          <ul>{[["calendar","Schedule a Call"],["people","Discuss Your Requirements"],["code","Get Expert Guidance"]].map(([icon,label])=><li key={label}><span className="wlc-benefit-icon"><ContactIcon name={icon}/></span>{label}</li>)}</ul>
        </div>
        <div className="wlc-form-card">
          <h3><span className="wlc-form-icon"><ContactIcon name="mail"/></span> <span>Send Us a <em>Message</em></span></h3>
          {status==="sent" ? <div className="wlc-success" role="status"><ContactIcon name="shield"/><strong>Thank you!</strong><p>Your enquiry has been received.</p><button type="button" onClick={()=>setStatus("idle")}>Send another message</button></div> :
            <form className="wlc-form" onSubmit={submit}>
              <label>First name*<span className="wlc-field"><ContactIcon name="user"/><input name="firstName" required minLength={2} maxLength={100} autoComplete="given-name" placeholder="Enter your first name"/></span></label>
              <label>Phone number*<span className="wlc-field"><ContactIcon name="phone"/><NumericLeadInput name="phone" autoComplete="tel-national" placeholder="Enter 10 digits"/></span></label>
              <label>Company email*<span className="wlc-field"><ContactIcon name="mail"/><input name="email" type="email" required maxLength={200} autoComplete="email" placeholder="Enter your company email"/></span></label>
              <label>Budget (INR)*<span className="wlc-field"><ContactIcon name="budget"/><NumericLeadInput name="budget" placeholder="Enter amount in INR"/></span></label>
              <label className="wlc-full">How can we help?*<span className="wlc-field wlc-textarea"><ContactIcon name="message"/><textarea name="message" rows={4} required minLength={10} maxLength={4000} placeholder="Tell us about your project, requirements or goals…"/></span></label>
              <input className="wlc-honeypot" name="website" aria-hidden="true" tabIndex={-1} autoComplete="off"/>
              <div className="wlc-privacy wlc-full"><span className="wlc-lock"><ContactIcon name="lock"/></span><div><p>We use the information you submit to respond to your enquiry. For more details, please read our <Link href="/privacy-policy">Privacy Policy</Link>.</p><label className="wlc-consent"><input name="consent" type="checkbox" value="yes" required/><span>I agree to be contacted about my enquiry.</span></label></div></div>
              {error&&<p className="wlc-error wlc-full" role="alert">{error}</p>}
              <button className="wlc-submit wlc-full" type="submit" disabled={status==="sending"}><ContactIcon name="send"/>{status==="sending"?"Sending…":"Send Message"}<span aria-hidden="true">→</span></button>
            </form>}
        </div>
      </div>
    </section>
  );
}
