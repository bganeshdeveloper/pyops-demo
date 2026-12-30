// Runs against a disposable database: DATABASE_URL must point to one you can write to.
const test = require("node:test");
const assert = require("node:assert");
process.env.SESSION_SECRET = "s".repeat(40);
process.env.INTERNAL_KEY = "k".repeat(40);
process.env.UPLOAD_DIR = require("node:fs").mkdtempSync(require("node:os").tmpdir() + "/up-");
const bcrypt = require("bcryptjs");
const { q, migrate, seed, pool } = require("../src/db");

test("api and admin", async (t) => {
  await migrate(); await seed(); await seed();
  const hash = await bcrypt.hash("correct-horse-battery", 4);
  for (const role of ["admin", "sales", "editor"]) await q("INSERT INTO users (email,name,password_hash,role) VALUES ($1,$1,$2,$3) ON CONFLICT (email) DO NOTHING", [`${role}@t.test`, hash, role]);
  const server = require("../src/app").listen(0);
  const base = `http://localhost:${server.address().port}`;
  t.after(async () => { server.close(); await pool.end(); });

  const lead = (body, key = "k".repeat(40), ip = "1.1.1.1") => fetch(`${base}/v1/leads`, { method: "POST", headers: { "Content-Type": "application/json", "X-Internal-Key": key, "X-Client-IP": ip }, body: JSON.stringify(body) });
  const good = { type: "quote", name: "Test <script>alert(1)</script>", email: "a@b.co", phone: "1234567890", service: "Website Development", budget: "10000", timeline: "4 weeks", message: "I need a website please", consent: "yes" };

  await t.test("services seeded once", async () => {
    const d = await (await fetch(`${base}/v1/services`)).json();
    assert.equal(d.length, 12);
    assert.equal(d.reduce((n, c) => n + c.services.length, 0), 115);
  });
  await t.test("lead validation, auth and rate limit", async () => {
    assert.equal((await lead(good, "wrong")).status, 401);
    assert.equal((await lead({ ...good, email: "no" }, undefined, "2.2.2.2")).status, 422);
    assert.equal((await lead({ ...good, budget: "   " }, undefined,"3.3.3.3")).status,422);
    assert.equal((await lead({ ...good, type:"contact", source:"service", phone:"", timeline:"", budget:"" }, undefined,"3.3.3.4")).status,422);
    assert.equal((await lead({ ...good, type:"contact", source:"service", phone:"", timeline:"" }, undefined,"3.3.3.5")).status,422);
    assert.equal((await lead({ ...good, type:"contact", source:"service", timeline:"" }, undefined,"3.3.3.7")).status,201);
    assert.equal((await lead({ ...good, budget:"1e5" }, undefined,"3.3.3.8")).status,422);
    assert.equal((await lead({ ...good, phone:"123abc7890" }, undefined,"3.3.3.9")).status,422);
    assert.equal((await lead({ ...good, phone:"12345678901" }, undefined,"3.3.3.11")).status,422);
    assert.equal((await lead({ ...good, phone:"123456789" }, undefined,"3.3.3.12")).status,422);
    assert.equal((await lead({ ...good, type:"contact", budget:"", service:"", timeline:"" }, undefined,"3.3.3.10")).status,201);
    assert.equal((await lead({ ...good, type:"contact", phone:"" }, undefined,"3.3.3.6")).status,422);
    assert.equal((await lead(good)).status, 201);
    for (let i = 0; i < 4; i++) await lead(good);
    assert.equal((await lead(good)).status, 429);
  });

  async function client(email) {
    let cookie = "";
    const call = async (path, body, multipart) => {
      const r = await fetch(base + path, { redirect: "manual", method: body ? "POST" : "GET", headers: { cookie, ...(body && !multipart && { "Content-Type": "application/x-www-form-urlencoded" }) }, body: body && (multipart ? body : new URLSearchParams(body)) });
      cookie = r.headers.get("set-cookie")?.split(";")[0] || cookie;
      return { status: r.status, location: r.headers.get("location"), text: await r.text() };
    };
    const csrf = async (p) => (await call(p)).text.match(/name="_csrf" value="(\w+)"/)[1];
    const login = await call("/admin/login", { _csrf: await csrf("/admin/login"), email, password: "correct-horse-battery" });
    assert.equal(login.location, "/admin");
    return { call, csrf };
  }

  await t.test("admin needs sign-in", async () => {
    const r = await fetch(`${base}/admin/leads`, { redirect: "manual" });
    assert.equal(r.headers.get("location"), "/admin/login");
  });
  await t.test("roles, escaping and CSRF", async () => {
    const sales = await client("sales@t.test");
    assert.equal((await sales.call("/admin/users")).status, 403);
    const list = await sales.call("/admin/leads");
    assert.ok(list.text.includes("&lt;script&gt;") && !list.text.includes("<script>alert"));
    const editor = await client("editor@t.test");
    assert.equal((await editor.call("/admin/leads")).status, 403);
    assert.equal((await editor.call("/admin/posts/new", { title: "x" })).status, 403);
  });
  await t.test("private quote attachments and newsletter signups",async()=>{
    const marker=`attachment-${Date.now()}@t.test`;
    const content=Buffer.from("%PDF-1.4\nTest quote attachment");
    const attached={...good,email:marker,attachment:{name:"brief.pdf",base64:content.toString("base64")}};
    assert.equal((await lead(attached,undefined,"5.5.5.1")).status,201);
    const [stored]=await q("SELECT l.id,a.name,a.content FROM leads l JOIN lead_attachments a ON a.lead_id=l.id WHERE l.email=$1",[marker]);
    assert.equal(stored.name,"brief.pdf");assert.deepEqual(stored.content,content);
    assert.equal((await lead({...attached,attachment:{name:"brief.pdf",base64:Buffer.from("not pdf").toString("base64")}},undefined,"5.5.5.2")).status,422);
    const a=await client("admin@t.test"),editor=await client("editor@t.test");
    assert.equal((await a.call(`/admin/leads/${stored.id}/attachment`)).status,200);
    assert.equal((await editor.call(`/admin/leads/${stored.id}/attachment`)).status,403);
    const subscribe=(key,email)=>fetch(`${base}/v1/newsletter`,{method:"POST",headers:{"Content-Type":"application/json","X-Internal-Key":key,"X-Client-IP":"6.6.6.1"},body:JSON.stringify({email})});
    assert.equal((await subscribe("wrong",marker)).status,401);
    assert.equal((await subscribe("k".repeat(40),"bad")).status,422);
    assert.equal((await subscribe("k".repeat(40),marker)).status,201);
    assert.equal((await subscribe("k".repeat(40),marker)).status,201);
    assert.equal((await q("SELECT email FROM newsletter WHERE email=$1",[marker])).length,1);
    assert.equal((await a.call("/admin/newsletter")).status,200);
    assert.equal((await editor.call("/admin/newsletter")).status,403);
  });
  await t.test("publishing content and upload validation", async () => {
    const a = await client("admin@t.test");
    const _csrf = await a.csrf("/admin/posts/new");
    const form = (slug, file) => { const f = new FormData(); for (const [k, v] of Object.entries({ _csrf, slug, title: "Hello", summary: "s", body: "b", published: "on" })) f.set(k, v); if (file) f.set("image", new Blob([file]), "x.png"); return f; };
    assert.equal((await a.call("/admin/posts/new", form("bad-file", "<?php echo 1;"), true)).status, 422);
    const slug = `hello-${Date.now()}`;
    assert.equal((await a.call("/admin/posts/new", form(slug, Buffer.from("89504e470d0a1a0a00", "hex")), true)).status, 302);
    const posts = await (await fetch(`${base}/v1/posts`)).json();
    const p = posts.find((x) => x.slug === slug);
    assert.equal((await fetch(base + p.image)).status, 200);
  });
  await t.test("testimonials need consent", async () => {
    const a = await client("admin@t.test");
    const _csrf = await a.csrf("/admin/testimonials/new");
    const r = await a.call("/admin/testimonials/new", { _csrf, client_name: "n", client_role: "r", quote: "q", published: "on" });
    assert.equal(r.status, 422);
    const marker=`unpublished-${Date.now()}`;
    await q("INSERT INTO testimonials (client_name,client_role,quote,consent,published) VALUES ($1,$2,$3,false,false)",[marker,"test","Draft not for publication"]);
    const rows=await (await fetch(`${base}/v1/testimonials`)).json();
    assert.ok(!rows.some(row=>row.client_name===marker));
  });
});
