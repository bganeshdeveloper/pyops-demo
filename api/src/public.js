const express = require("express");
const crypto = require("node:crypto");
const rateLimit = require("express-rate-limit");
const { z } = require("zod");
const { q } = require("./db");
const { notify } = require("./mail");
const { validateLeadNumbers } = require("./lead-numbers");
const { validateAttachment } = require("./lead-attachment");
const r = express.Router();

r.get("/services", async (_req, res) => {
  const cats = await q("SELECT * FROM categories ORDER BY position");
  const services = await q("SELECT category_id,slug,name,summary,body,seo_title,seo_description FROM services WHERE published ORDER BY id");
  res.json(cats.map(({ id, position, ...c }) => ({ ...c, services: services.filter((s) => s.category_id === id).map(({ category_id, ...s }) => s) })));
});
for (const t of ["projects", "posts", "testimonials", "jobs", "seo"]) {
  const cols = t === "testimonials" ? "client_name,client_role,quote" : "*";
  const where = t === "seo" ? "" : "WHERE published";
  r.get(`/${t}`, async (_req, res) => res.json(await q(`SELECT ${cols} FROM ${t} ${where} ORDER BY id DESC`)));
}

const text = (max) => z.string().trim().max(max).default("");
const lead = z.object({
  type: z.enum(["contact", "quote"]), source: z.enum(["general", "service"]).default("general"), name: z.string().trim().min(2).max(100), email: z.string().trim().email().max(200),
  phone: z.string().max(10).default(""), company: text(150), service: text(150), budget: z.string().max(12).default(""), timeline: text(80),
  attachment: z.object({name:z.string().min(1).max(200),base64:z.string().min(1).max(2800000)}).optional(),
  message: z.string().trim().min(10).max(4000), consent: z.literal("yes"), website: text(200),
}).superRefine((d,ctx)=>{
  const required = d.type === "quote" ? ["service","timeline"]
    : d.source === "service" ? ["service"] : [];
  required.forEach(key=>{if(!d[key])ctx.addIssue({code:"custom",path:[key],message:"Required"});});
  for (const issue of validateLeadNumbers(d)) ctx.addIssue({code:"custom",path:[issue.field],message:issue.message});
});
const safeEqual = (a, b) => a.length === b.length && crypto.timingSafeEqual(Buffer.from(a), Buffer.from(b));
const internalOnly = (req, res, next) => safeEqual(Buffer.from(req.get("x-internal-key") || "").toString("hex"), Buffer.from(process.env.INTERNAL_KEY).toString("hex")) ? next() : res.status(401).json({ error: "Unauthorized" });
const limiter = rateLimit({ windowMs: 15 * 60_000, limit: 5, standardHeaders: true, legacyHeaders: false, validate: false, keyGenerator: (req) => req.get("x-client-ip") || req.ip, message: { error: "Too many enquiries. Please try again later." } });

r.post("/leads", internalOnly, limiter, express.json({ limit: "3mb" }), async (req, res) => {
  const p = lead.safeParse(req.body);
  if (!p.success) {
    const issues = p.error.issues;
    const numeric = issues.find((i) => i.path[0] === "phone" || i.path[0] === "budget");
    if (numeric) return res.status(422).json({ error: numeric.path[0] === "phone"
      ? "Enter a phone number with exactly 10 digits, without spaces or symbols."
      : "Enter a positive whole-number budget in INR (up to 12 digits)." });
    return res.status(422).json({ error: `Please check: ${[...new Set(issues.map((i) => i.path[0]))].join(", ")}` });
  }
  const d = p.data;
  if (d.website) return res.status(201).json({ ok: true }); // honeypot
  let attachment;
  try { attachment=validateAttachment(d.attachment,d.type); }
  catch (error) { return res.status(422).json({error:error.message}); }
  const params = [d.type,d.name,d.email,d.phone,d.company,d.service,d.budget,d.timeline,d.message];
  if (attachment) {
    await q("WITH new_lead AS (INSERT INTO leads (type,name,email,phone,company,service,budget,timeline,message) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING id) INSERT INTO lead_attachments (lead_id,name,content) SELECT id,$10,$11 FROM new_lead", [...params,attachment.name,attachment.bytes]);
  } else {
    await q("INSERT INTO leads (type,name,email,phone,company,service,budget,timeline,message) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)",params);
  }
  notify(d).catch((e) => console.error("Lead notification failed:", e.message));
  res.status(201).json({ ok: true });
});
const subscribeLimiter = rateLimit({ windowMs: 15 * 60_000, limit: 6, standardHeaders: true, legacyHeaders: false, validate: false, keyGenerator: (req) => req.get("x-client-ip") || req.ip, message: { error: "Too many attempts. Please try again later." } });
r.post("/newsletter", internalOnly, subscribeLimiter, express.json({limit:"4kb"}), async (req,res)=>{
  const parsed=z.object({email:z.string().trim().email().max(200)}).safeParse(req.body);
  if(!parsed.success)return res.status(422).json({error:"Enter a valid email address."});
  await q("INSERT INTO newsletter (email) VALUES ($1) ON CONFLICT (email) DO NOTHING",[parsed.data.email.toLowerCase()]);
  res.status(201).json({ok:true});
});
module.exports = r;
