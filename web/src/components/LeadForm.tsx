"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function LeadForm({ type, services = [] }: { type: "contact" | "quote"; services?: string[] }) {
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");
  const [service, setService] = useState("");
  const [step, setStep] = useState(1);
  const quote = type === "quote";
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setService(new URLSearchParams(window.location.search).get("service") || "");
  }, []);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === "sending") return;
    const data = Object.fromEntries(Array.from(new FormData(e.currentTarget), ([key,value])=>[key,String(value).trim()]));
    if (quote && step === 1) {
      if (!data.service || !data.budget || !data.timeline) {setError("Please complete all project fields.");return;}
      setError("");setStep(2);return;
    }
    if (!data.name || !data.email || !data.phone || !data.company || (data.message?.length ?? 0)<10 || data.consent!=="yes" ||
        (quote && (!data.service || !data.budget || !data.timeline))) {
      setError("Please complete all required fields and confirm your consent.");return;
    }
    setState("sending"); setError("");
    try {
      const r = await fetch("/api/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...data, type }) });
      if (r.ok) return setState("sent");
      setError((await r.json()).error || "Something went wrong.");
    } catch { setError("Network error. Please try again."); }
    setState("idle");
  }
  if (state === "sent") return <p role="status" className="card text-lg">Thank you. Your enquiry has been received.</p>;
  const input = (name: string, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <label className="block text-sm font-medium">{label}<input name={name} className="field" {...props} /></label>
  );
  return (
    <form onSubmit={submit} className="card relative grid min-w-0 grid-cols-1 gap-4 md:grid-cols-2">
      {quote && <p className="text-sm font-semibold md:col-span-2" aria-live="polite">Step {step} of 2: {step === 1 ? "your project" : "your details"}<span className="mt-2 block h-1.5 rounded bg-paper"><span className={`block h-full rounded bg-cobalt transition-all ${step === 1 ? "w-1/2" : "w-full"}`} /></span></p>}
      {quote && (
        <div className={step === 1 ? "contents" : "hidden"}>
          <label className="block text-sm font-medium md:col-span-2">Service *
            <select name="service" required className="field" value={service} onChange={(e) => setService(e.target.value)}>
              <option value="">Select a service</option>
              <option value="Not sure yet">Not sure yet</option>
              {service && service!=="Not sure yet" && !services.includes(service) && <option>{service}</option>}
              {services.map((s) => <option key={s}>{s}</option>)}
            </select>
          </label>
          {input("budget", "Budget range *", { required: true, maxLength: 80 })}
          {input("timeline", "Timeline *", { required: true, maxLength: 80 })}
          <div className="md:col-span-2"><button type="submit" className="btn-primary">Continue to your details</button></div>
        </div>
      )}
      <fieldset disabled={quote && step === 1} className={!quote || step === 2 ? "contents min-w-0" : "hidden"}>
      {input("name", "Name *", { required: true, minLength: 2, maxLength: 100, autoComplete: "name" })}
      {input("email", "Email *", { required: true, type: "email", maxLength: 200, autoComplete: "email" })}
      {input("phone", "Phone *", { required: true, type: "tel", maxLength: 30, autoComplete: "tel" })}
      {input("company", "Company *", { required: true, maxLength: 150, autoComplete: "organization" })}
      {!quote && service && <input type="hidden" name="service" value={service} />}
      <label className="block text-sm font-medium md:col-span-2">Project details *<textarea name="message" required minLength={10} maxLength={4000} rows={6} className="field" /></label>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute left-0 top-0 h-px w-px opacity-0 pointer-events-none" />
      <label className="flex gap-2 text-sm md:col-span-2"><input type="checkbox" name="consent" value="yes" required />
        <span>I agree to be contacted about this enquiry, as described in the <Link href="/privacy-policy" className="underline">Privacy Policy</Link>.</span></label>
      <div className="flex flex-wrap gap-3 md:col-span-2">
        {quote && <button type="button" className="btn-ghost" onClick={() => setStep(1)}>Back</button>}
        <button className="btn-primary" disabled={state === "sending"}>{state === "sending" ? "Sending…" : quote ? "Request Quote" : "Send Message"}</button>
      </div>
      </fieldset>
      {error && <p role="alert" className="text-red-700 md:col-span-2">{error}</p>}
    </form>
  );
}
