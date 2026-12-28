const express = require("express");
const helmet = require("helmet");
const session = require("express-session");
const PgStore = require("connect-pg-simple")(session);
const { pool } = require("./db");

for (const k of ["SESSION_SECRET", "INTERNAL_KEY"]) if ((process.env[k] || "").length < 32) throw new Error(`${k} must be at least 32 characters`);
const { router: admin, UPLOADS } = require("./admin");
const prod = process.env.NODE_ENV === "production";

const app = express();
if (process.env.TRUST_PROXY) app.set("trust proxy", Number(process.env.TRUST_PROXY));
app.use(helmet());
if (prod) app.use((req, res, next) => req.secure || req.path === "/health" || req.path.startsWith("/v1/") || req.path.startsWith("/uploads/") ? next() : res.redirect(308, `${process.env.ADMIN_ORIGIN}${req.originalUrl}`));
app.get("/health", async (_req, res) => {
  try { await pool.query("SELECT 1"); res.json({ ok: true }); }
  catch { res.status(503).json({ ok: false }); }
});
app.get("/admin.css", (_req, res) => res.sendFile(require("node:path").join(__dirname, "admin.css")));
app.use("/uploads", express.static(UPLOADS, { fallthrough: false, maxAge: "30d" }));
app.use("/v1", require("./public"));
app.use("/admin", session({
  store: new PgStore({ pool, createTableIfMissing: false }), secret: process.env.SESSION_SECRET, name: "pyops.sid",
  resave: false, saveUninitialized: false, rolling: true,
  cookie: { httpOnly: true, sameSite: "strict", secure: prod, maxAge: 60 * 60_000 },
}), admin);
app.use((err, _req, res, _next) => {
  const status = err.status || (err.code === "LIMIT_FILE_SIZE" ? 413 : 500);
  if (status === 500) console.error(err);
  res.status(status).json({ error: status === 500 ? "Server error" : "Invalid request" });
});
module.exports = app;
