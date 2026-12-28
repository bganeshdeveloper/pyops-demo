const express = require("express");
const crypto = require("node:crypto");
const rateLimit = require("express-rate-limit");
const { z } = require("zod");
const { q } = require("./db");
const { notify } = require("./mail");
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
  phone: text(30), company: text(150), service: text(150), budget: text(80), timeline: text(80),
  message: z.string().trim().min(10).max(4000), consent: z.literal("yes"), website: text(200),
}).superRefine((d,ctx)=>{
  // The service-page form has no phone input; enforce exactly the fields it exposes.
  const required = d.type === "quote" ? ["service","budget","timeline","phone","company"]
    : d.source === "service" ? ["service","budget","company"] : ["phone","company"];
  required.forEach(key=>{if(!d[key])ctx.addIssue({code:"custom",path:[key],message:"Required"});});
});
const safeEqual = (a, b) => a.length === b.length && crypto.timingSafeEqual(Buffer.from(a), Buffer.from(b));
const internalOnly = (req, res, next) => safeEqual(Buffer.from(req.get("x-internal-key") || "").toString("hex"), Buffer.from(process.env.INTERNAL_KEY).toString("hex")) ? next() : res.status(401).json({ error: "Unauthorized" });
const limiter = rateLimit({ windowMs: 15 * 60_000, limit: 5, standardHeaders: true, legacyHeaders: false, validate: false, keyGenerator: (req) => req.get("x-client-ip") || req.ip, message: { error: "Too many enquiries. Please try again later." } });

r.post("/leads", internalOnly, limiter, express.json({ limit: "20kb" }), async (req, res) => {
  const p = lead.safeParse(req.body);
  if (!p.success) return res.status(422).json({ error: `Please check: ${[...new Set(p.error.issues.map((i) => i.path[0]))].join(", ")}` });
  const d = p.data;
  if (d.website) return res.status(201).json({ ok: true }); // honeypot
  await q("INSERT INTO leads (type,name,email,phone,company,service,budget,timeline,message) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)", [d.type, d.name, d.email, d.phone, d.company, d.service, d.budget, d.timeline, d.message]);
  notify(d).catch((e) => console.error("Lead notification failed:", e.message));
  res.status(201).json({ ok: true });
});
module.exports = r;
