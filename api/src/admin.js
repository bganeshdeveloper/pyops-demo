const express = require("express");
const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const bcrypt = require("bcryptjs");
const multer = require("multer");
const rateLimit = require("express-rate-limit");
const { q } = require("./db");

const r = express.Router();
const UPLOADS = path.resolve(process.env.UPLOAD_DIR || "uploads");
fs.mkdirSync(UPLOADS, { recursive: true });
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 2 * 1024 * 1024, files: 1, fields: 30, fieldSize: 100_000 } });

const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const can = (user, area) => user.role === "admin" || (user.role === "sales" ? ["leads","newsletter"].includes(area) : !["leads","newsletter","users"].includes(area));

// type: text | area | check | select | image | password
const F = (name, type = "text", extra = {}) => ({ name, type, ...extra });
const slug = F("slug", "text", { pattern: /^[a-z0-9-]{1,120}$/, required: true });
const seoF = [F("seo_title"), F("seo_description")];
const R = {
  leads: { title: "name", noCreate: true, fields: [F("status", "select", { options: ["new", "contacted", "qualified", "won", "lost"] }), F("notes", "area")], show: ["type", "name", "email", "phone", "company", "service", "budget", "timeline", "message", "created_at"] },
  newsletter: { title: "email", noCreate: true, fields: [F("notes", "area")], show: ["email","created_at"] },
  services: { title: "name", fields: [F("category_id", "select", { required: true }), slug, F("name", "text", { required: true }), F("summary", "area", { required: true }), F("body", "area"), ...seoF, F("published", "check")] },
  projects: { title: "title", stamp: true, fields: [slug, F("title", "text", { required: true }), F("summary", "area", { required: true }), F("body", "area", { required: true }), F("tags"), F("url", "text", { pattern: /^(https?:\/\/\S+)?$/ }), F("image", "image"), ...seoF, F("published", "check")] },
  posts: { title: "title", stamp: true, fields: [slug, F("title", "text", { required: true }), F("summary", "area", { required: true }), F("body", "area", { required: true }), F("author"), F("tags"), F("image", "image"), ...seoF, F("published", "check")] },
  testimonials: { title: "client_name", fields: [F("client_name", "text", { required: true }), F("client_role", "text", { required: true }), F("quote", "area", { required: true }), F("consent", "check", { label: "Genuine feedback, client agreed to publication" }), F("published", "check")] },
  jobs: { title: "title", fields: [slug, F("title", "text", { required: true }), F("location", "text", { required: true }), F("summary", "area", { required: true }), F("body", "area", { required: true }), F("published", "check")] },
  seo: { title: "path", fields: [F("path", "text", { required: true, pattern: /^\/[a-z0-9/-]*$/ }), F("title"), F("description", "area")] },
  users: { title: "email", fields: [F("email", "text", { required: true, pattern: /^[^@\s]+@[^@\s]+$/ }), F("name", "text", { required: true }), F("role", "select", { options: ["admin", "editor", "sales"] }), F("password", "password"), F("active", "check")] },
};

function layout(req, title, body) {
  const u = req.session.user;
  const nav = u ? Object.keys(R).filter((k) => can(u, k)).map((k) => `<a href="/admin/${k}">${k}</a>`).join("") + `<form method="post" action="/admin/logout">${token(req)}<button>Sign out</button></form>` : "";
  return `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${esc(title)} · PyOps Admin</title><link rel="stylesheet" href="/admin.css"><nav><b>PyOps Admin</b>${nav}</nav><main><h1>${esc(title)}</h1>${body}</main></html>`;
}
const token = (req) => `<input type="hidden" name="_csrf" value="${esc(req.session.csrf)}">`;
const wrap = (fn) => (req, res, next) => fn(req, res, next).catch(next);

r.use((req, res, next) => { res.set("Cache-Control", "no-store"); req.session.csrf ||= crypto.randomBytes(32).toString("hex"); next(); });
const csrf = (req, res, next) => req.body?._csrf === req.session.csrf ? next() : res.status(403).send("Invalid or expired form. Go back and reload.");
const form = express.urlencoded({ extended: false, limit: "200kb" });

r.get("/login", (req, res) => res.send(layout(req, "Sign in", `${req.query.failed ? '<p class="err">Wrong email or password.</p>' : ""}<form method="post">${token(req)}<label>Email<input name="email" type="email" required autocomplete="username"></label><label>Password<input name="password" type="password" required autocomplete="current-password"></label><button>Sign in</button></form>`)));
const DUMMY = bcrypt.hashSync("not-a-real-password", 12);
r.post("/login", rateLimit({ windowMs: 15 * 60_000, limit: 10, skipSuccessfulRequests: true }), form, csrf, wrap(async (req, res, next) => {
  const [u] = await q("SELECT * FROM users WHERE email=$1 AND active", [String(req.body.email || "").toLowerCase()]);
  const ok = await bcrypt.compare(String(req.body.password || ""), u?.password_hash || DUMMY);
  if (!u || !ok) return res.redirect("/admin/login?failed=1");
  req.session.regenerate((err) => {
    if (err) return next(err);
    req.session.user = { id: u.id };
    req.session.save(() => res.redirect("/admin"));
  });
}));

// Re-read the user on every request so role changes and deactivation apply at once.
r.use(wrap(async (req, res, next) => {
  const id = req.session.user?.id;
  const [u] = id ? await q("SELECT id,role FROM users WHERE id=$1 AND active", [id]) : [];
  if (!u) { delete req.session.user; return res.redirect("/admin/login"); }
  req.session.user = u;
  next();
}));
r.post("/logout", form, csrf, (req, res) => req.session.destroy(() => res.redirect("/admin/login")));
r.get("/", (req, res) => res.redirect(req.session.user.role === "editor" ? "/admin/services" : "/admin/leads"));

r.param("res", (req, res, next, name) => {
  if (!Object.hasOwn(R, name)) return res.status(404).send("Not found");
  if (!can(req.session.user, name)) return res.status(403).send("Forbidden");
  req.def = R[name];
  next();
});

r.get("/:res", wrap(async (req, res) => {
  const { res: t } = req.params;
  const page = Math.max(1, parseInt(req.query.page, 10) || 1);
  const rows = await q(`SELECT * FROM ${t} ORDER BY id DESC LIMIT 51 OFFSET $1`, [(page - 1) * 50]);
  const cell = (row) => `<tr><td><a href="/admin/${t}/${row.id}">${esc(row[req.def.title])}</a></td><td>${esc(row.status ?? row.slug ?? row.role ?? "")}</td><td>${"published" in row ? (row.published ? "Published" : "Draft") : esc(row.created_at?.toISOString().slice(0, 10) ?? "")}</td></tr>`;
  res.send(layout(req, t, `${req.def.noCreate ? "" : `<a class="btn" href="/admin/${t}/new">Add new</a>`}<div class="admin-table-scroll" role="region" aria-label="${esc(t)} list" tabindex="0"><table>${rows.slice(0, 50).map(cell).join("")}</table></div>${rows.length ? "" : "<p>Nothing here yet.</p>"}${page > 1 ? `<a href="?page=${page - 1}">Newer</a> ` : ""}${rows.length > 50 ? `<a href="?page=${page + 1}">Older</a>` : ""}`));
}));

async function render(req, row, error) {
  const t = req.params.res;
  const cats = t === "services" ? await q("SELECT id,name FROM categories ORDER BY position") : [];
  const input = (f) => {
    const v = row[f.name];
    const label = esc(f.label || f.name.replace(/_/g, " "));
    const req_ = f.required ? "required" : "";
    if (f.type === "check") return `<label class="check"><input type="checkbox" name="${f.name}" ${v ? "checked" : ""}> ${label}</label>`;
    if (f.type === "area") return `<label>${label}<textarea name="${f.name}" rows="${f.name === "body" ? 14 : 4}" ${req_}>${esc(v)}</textarea></label>`;
    if (f.type === "select") {
      const opts = f.name === "category_id" ? cats.map((c) => [c.id, c.name]) : f.options.map((o) => [o, o]);
      return `<label>${label}<select name="${f.name}">${opts.map(([val, n]) => `<option value="${esc(val)}" ${String(val) === String(v) ? "selected" : ""}>${esc(n)}</option>`).join("")}</select></label>`;
    }
    if (f.type === "image") return `<label>${label} (PNG, JPEG or WebP, up to 2 MB)<input type="file" name="image" accept="image/png,image/jpeg,image/webp"></label>${v ? `<p>Current: ${esc(v)}</p>` : ""}`;
    if (f.type === "password") return `<label>Password (12+ characters${row.id ? ", blank keeps current" : ""})<input type="password" name="password" autocomplete="new-password" minlength="12" maxlength="72"></label>`;
    return `<label>${label}<input name="${f.name}" value="${esc(v)}" maxlength="300" ${req_}></label>`;
  };
  const attachment = t === "leads" && row.id ? (await q("SELECT name FROM lead_attachments WHERE lead_id=$1",[row.id]))[0] : null;
  const attachmentLink = attachment ? `<p><a href="/admin/leads/${row.id}/attachment">Download attachment: ${esc(attachment.name)}</a></p>` : "";
  const details = req.def.show && row.id ? `<dl>${req.def.show.map((k) => `<dt>${k}</dt><dd>${esc(row[k])}</dd>`).join("")}</dl>` : "";
  const multipart = req.def.fields.some((f) => f.type === "image");
  // Multipart bodies are parsed after routing, so the CSRF token is checked after multer runs.
  const del = row.id && t !== "users" ? `<form method="post" action="/admin/${t}/${row.id}/delete">${token(req)}<label class="check"><input type="checkbox" required> Confirm deletion</label><button class="danger">Delete</button></form>` : "";
  return layout(req, `${row.id ? "Edit" : "New"} ${t}`, `${error ? `<p class="err">${esc(error)}</p>` : ""}${details}${attachmentLink}<form method="post" ${multipart ? 'enctype="multipart/form-data"' : ""}>${token(req)}${req.def.fields.map(input).join("")}<button>Save</button></form>${del}`);
}

const load = async (req) => req.params.id === "new" ? (req.def.noCreate ? null : { published: false, active: true }) : /^\d{1,9}$/.test(req.params.id) ? (await q(`SELECT * FROM ${req.params.res} WHERE id=$1`, [req.params.id]))[0] : null;

r.get("/leads/:id/attachment", wrap(async (req,res)=>{
  if(!can(req.session.user,"leads"))return res.status(403).send("Forbidden");
  if(!/^\d{1,9}$/.test(req.params.id))return res.status(404).send("Not found");
  const [file]=await q("SELECT name,content FROM lead_attachments WHERE lead_id=$1",[req.params.id]);
  if(!file)return res.status(404).send("Not found");
  res.attachment(file.name).type("application/octet-stream").send(file.content);
}));
r.get("/:res/:id", wrap(async (req, res) => {
  const row = await load(req);
  return row ? res.send(await render(req, row)) : res.status(404).send("Not found");
}));

const sniff = (b) => b.subarray(0, 8).equals(Buffer.from("89504e470d0a1a0a", "hex")) ? "png" : b.subarray(0, 3).equals(Buffer.from("ffd8ff", "hex")) ? "jpg" : b.subarray(0, 4).toString() === "RIFF" && b.subarray(8, 12).toString() === "WEBP" ? "webp" : null;
const parse = (req, res, next) => (req.is("multipart/form-data") ? upload.single("image") : form)(req, res, next);

r.post("/:res/:id", parse, csrf, wrap(async (req, res) => {
  const t = req.params.res;
  const row = await load(req);
  if (!row) return res.status(404).send("Not found");
  const data = {};
  const fail = async (msg) => res.status(422).send(await render(req, { ...row, ...req.body }, msg));
  for (const f of req.def.fields) {
    const v = String(req.body[f.name] ?? "").trim();
    if (f.type === "check") data[f.name] = f.name in req.body;
    else if (f.type === "password") {
      if (!v && !row.id) return fail("A password is required.");
      if (v && (v.length < 12 || Buffer.byteLength(v) > 72)) return fail("Password must be 12 to 72 characters.");
      if (v) data.password_hash = await bcrypt.hash(v, 12);
    } else if (f.type === "image") {
      if (!req.file) continue;
      const ext = sniff(req.file.buffer);
      if (!ext) return fail("That file is not a PNG, JPEG or WebP image.");
      data.image = req.file.buffer; // written only after all fields validate
      data._ext = ext;
    } else {
      if (f.required && !v) return fail(`${f.name} is required.`);
      if (f.pattern && !f.pattern.test(v)) return fail(`${f.name} has an invalid format.`);
      if (f.options && !f.options.includes(v)) return fail(`${f.name} is not a valid choice.`);
      data[f.name] = f.name === "email" ? v.toLowerCase() : v;
    }
  }
  if (t === "testimonials" && data.published && !data.consent) return fail("Confirm the client's consent before publishing.");
  if (t === "users" && row.id === req.session.user.id && (data.role !== "admin" || !data.active)) return fail("You cannot remove your own admin access.");
  if (data._ext) {
    const name = `${crypto.randomUUID()}.${data._ext}`;
    fs.writeFileSync(path.join(UPLOADS, name), data.image);
    data.image = `/uploads/${name}`;
    delete data._ext;
  }
  if (req.def.stamp) data.updated_at = new Date();
  const keys = Object.keys(data); // keys come from the field list above, never from the request
  try {
    if (row.id) await q(`UPDATE ${t} SET ${keys.map((k, i) => `${k}=$${i + 1}`)} WHERE id=$${keys.length + 1}`, [...Object.values(data), row.id]);
    else await q(`INSERT INTO ${t} (${keys}) VALUES (${keys.map((_, i) => `$${i + 1}`)})`, Object.values(data));
  } catch (e) {
    if (e.code === "23505") return fail("That slug, path or email is already in use.");
    throw e;
  }
  res.redirect(`/admin/${t}`);
}));

r.post("/:res/:id/delete", form, csrf, wrap(async (req, res) => {
  if (req.params.res === "users") return res.status(400).send("Deactivate users instead of deleting them.");
  if (!/^\d{1,9}$/.test(req.params.id)) return res.status(404).send("Not found");
  await q(`DELETE FROM ${req.params.res} WHERE id=$1`, [req.params.id]);
  res.redirect(`/admin/${req.params.res}`);
}));

module.exports = { router: r, UPLOADS };
