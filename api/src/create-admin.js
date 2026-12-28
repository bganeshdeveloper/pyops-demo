const bcrypt = require("bcryptjs");
const { q, migrate, pool } = require("./db");
(async () => {
  const { ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
  if (!ADMIN_EMAIL || (ADMIN_PASSWORD || "").length < 12) throw new Error("Set ADMIN_EMAIL and ADMIN_PASSWORD (12+ characters)");
  await migrate();
  await q("INSERT INTO users (email,name,password_hash,role) VALUES ($1,'Administrator',$2,'admin') ON CONFLICT (email) DO UPDATE SET password_hash=$2, role='admin', active=true", [ADMIN_EMAIL.toLowerCase(), await bcrypt.hash(ADMIN_PASSWORD, 12)]);
  console.log("Admin ready");
  await pool.end();
})().catch((e) => { console.error(e.message); process.exit(1); });
