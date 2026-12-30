"use client";
import Link from "next/link";
import { useEffect, useState, useRef } from "react";
import NumericLeadInput, { isValidBudget, isValidPhone } from "./NumericLeadInput";

const emptyCategories:string[]=[];
const fileLimit=2*1024*1024;
const fileTypes=/\.(pdf|doc|docx|ppt|pptx|zip)$/i;
function readAttachment(file:File):Promise<string>{
 return new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(String(reader.result).split(",")[1]||"");reader.onerror=reject;reader.readAsDataURL(file);});
}
export default function LeadForm({type,services=[],categories=emptyCategories}:{type:"contact"|"quote";services?:string[];categories?:string[]}) {
 const [state,setState]=useState<"idle"|"sending"|"sent">("idle");
 const [error,setError]=useState("");
 const [selected,setSelected]=useState<string[]>([]);
 const [extra,setExtra]=useState("");
 const [file,setFile]=useState<File|null>(null);
 const [fileInvalid,setFileInvalid]=useState(false);
 const fileInput=useRef<HTMLInputElement>(null);
 const quote=type==="quote";
 useEffect(()=>{
  const initial=new URLSearchParams(window.location.search).get("service");
  if(initial){ // Preserve deep links from service and pricing pages.
   if(quote&&categories.includes(initial))setSelected([initial]);
   else setExtra(initial);
  }
 },[quote,categories]);
 function toggle(s:string){setSelected(prev=>prev.includes(s)?prev.filter(v=>v!==s):[...prev,s]);setError("");}
 function attach(f:File|undefined){if(!f){setFile(null);setFileInvalid(false);return;}if(f.size>fileLimit||f.size===0||!fileTypes.test(f.name)){setError("Choose a PDF, DOC, DOCX, PPT, PPTX or ZIP file up to 2 MB.");setFileInvalid(true);setFile(null);if(fileInput.current)fileInput.current.value="";return;}setError("");setFileInvalid(false);setFile(f);}
 async function submit(e:React.FormEvent<HTMLFormElement>){
  e.preventDefault();if(state==="sending")return;
  if(fileInvalid){setError("Choose a valid attachment or clear the invalid selection.");return;}
  const data=Object.fromEntries(Array.from(new FormData(e.currentTarget),([key,value])=>[key,typeof value==="string"?value.trim():""]));
  delete data.attachment;
  const service=quote?Array.from(new Set([...selected,...(extra?[extra]:[])])).join(", "):extra;
  if(!isValidPhone(data.phone||"")){setError("Enter a phone number with exactly 10 digits, without spaces or symbols.");return;}
  if(quote&&!isValidBudget(data.budget||"")){setError("Enter a positive whole-number budget in INR (up to 12 digits).");return;}
  if(!service||service.length>150||!data.name||!data.email||data.message.length<10||data.consent!=="yes"||(quote&&!data.timeline)){setError(service.length>150?"Please select fewer services (150 characters maximum).":"Please complete all required fields, select a service and confirm your consent.");return;}
  setState("sending");setError("");
  try {
   const attachment=file?{name:file.name,base64:await readAttachment(file)}:undefined;
   const r=await fetch("/api/lead",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...data,service,type,attachment})});
   if(r.ok){setState("sent");return;}
   setError((await r.json()).error||"Something went wrong.");
  }catch{setError("Network error. Please try again.");}
  setState("idle");
 }
 const input=(name:string,label:string,props:React.InputHTMLAttributes<HTMLInputElement>={})=><label className="rp-field">{label}<input name={name} {...props}/></label>;
 if(state==="sent")return <div className="rp-form rp-form-success" role="status"><h2>Thank you!</h2><p>Your enquiry has been received.</p><button className="rp-button" onClick={()=>{setState("idle");setFile(null);setFileInvalid(false);setSelected([]);setExtra("")}}>Send another enquiry</button></div>;
 return <form className="rp-form" onSubmit={submit}>
 <header><h2>{quote?"Request a Project Quote":"Send Us a Message"}</h2>{quote&&<p>Fill in the details below and our team will get back to you with a tailored estimate.</p>}</header>
 <div className="rp-form-grid">
 {input("name","Full Name *",{required:true,minLength:2,maxLength:100,autoComplete:"name",placeholder:"Enter your full name"})}
 {input("email","Work Email *",{required:true,type:"email",maxLength:200,autoComplete:"email",placeholder:"Enter your work email"})}
 <label className="rp-field rp-field-wide">Phone Number *<NumericLeadInput name="phone" autoComplete="tel-national" placeholder="Enter your 10-digit phone number"/></label>
 {quote?<fieldset className="rp-field-wide rp-service-options"><legend>Select Services *</legend><div>{categories.map(s=><label key={s} className="rp-option"><input type="checkbox" checked={selected.includes(s)} onChange={()=>toggle(s)}/>{s}</label>)}</div>
 <label className="rp-field rp-extra-service">Specific service (optional if selected above)<select value={extra} onChange={e=>setExtra(e.target.value)}><option value="">Choose a specific service</option>{extra&&!services.includes(extra)&&<option>{extra}</option>}{services.map(s=><option key={s}>{s}</option>)}{!services.includes("Not sure yet")&&<option>Not sure yet</option>}</select></label></fieldset>:<label className="rp-field rp-field-wide">Select a Service *<select required value={extra} onChange={e=>setExtra(e.target.value)}><option value="">Choose a service</option>{extra&&!services.includes(extra)&&<option>{extra}</option>}{services.map(s=><option key={s}>{s}</option>)}<option>General questions</option><option>Support</option></select></label>}
 {quote&&<><label className="rp-field">Estimated Budget (INR) *<NumericLeadInput name="budget" placeholder="Enter amount in INR"/></label><label className="rp-field">Project Timeline *<select name="timeline" required defaultValue=""><option value="" disabled>Select timeline</option>{["Within 2 weeks","1 month","1–3 months","3–6 months","6+ months","Flexible / to be discussed"].map(s=><option key={s}>{s}</option>)}</select></label></>}
 <label className="rp-field rp-field-wide">{quote?"Project Requirements *":"Your Message *"}<textarea name="message" required minLength={10} maxLength={4000} rows={quote?4:5} placeholder={quote?"Tell us about your project, including your goals, key features, and any specific requirements.":"Tell us about your project, question, or support need…"}/></label>
 {quote&&<div className="rp-field rp-field-wide"><label htmlFor="rp-attachment">Attach File (optional)</label><div className="rp-attachment" onDragOver={e=>e.preventDefault()} onDrop={e=>{e.preventDefault();attach(e.dataTransfer.files[0]);}}><span>{file?file.name:"Choose a file or drag and drop here"}</span><input id="rp-attachment" ref={fileInput} type="file" name="attachment" accept=".pdf,.doc,.docx,.ppt,.pptx,.zip" onChange={e=>attach(e.target.files?.[0])}/><button type="button" onClick={()=>fileInput.current?.click()}>Browse</button>{(file||fileInvalid)&&<button type="button" aria-label="Remove attachment" onClick={()=>{setFile(null);setFileInvalid(false);setError("");if(fileInput.current)fileInput.current.value=""}}>Remove</button>}</div><small>PDF, DOC, DOCX, PPT, PPTX or ZIP, maximum 2 MB.</small></div>}
 <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute left-0 top-0 h-px w-px opacity-0 pointer-events-none"/>
 <label className="rp-consent rp-field-wide"><input type="checkbox" name="consent" value="yes" required/><span>I agree to the <Link href="/privacy-policy">Privacy Policy</Link> and consent to being contacted about this enquiry. *</span></label>
 {error&&<p className="rp-error rp-field-wide" role="alert">{error}</p>}
 <button type="submit" className="rp-button rp-submit rp-field-wide" disabled={state==="sending"}>{state==="sending"?"Sending…":quote?"Request a Quote":"Send Message"}</button>
 </div></form>;
}
