const fs = require("node:fs");
const path = require("node:path");
const { Pool } = require("pg");
if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required");
const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const q = async (text, values) => (await pool.query(text, values)).rows;

async function migrate() {
  await pool.query(fs.readFileSync(path.join(__dirname, "schema.sql"), "utf8"));
}
// Inserts starter services only when missing, so admin edits are never overwritten.
async function seed() {
  const cats = require("../seed/services.json");
  for (const [i, c] of cats.entries()) {
    const [existing] = await q("SELECT id FROM categories WHERE slug=$1", [c.slug]);
    if (existing) continue;
    const [{ id }] = await q("INSERT INTO categories (slug,name,icon,intro,stack,deliverables,position) VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING id", [c.slug, c.name, c.icon, c.intro, c.stack, c.deliverables, i]);
    for (const s of c.services) await q("INSERT INTO services (category_id,slug,name,summary) VALUES ($1,$2,$3,$4)", [id, s.slug, s.name, s.summary]);
  }
}
module.exports = { pool, q, migrate, seed };
