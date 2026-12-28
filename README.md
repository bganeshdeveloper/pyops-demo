# PyOps Tech Solutions website

## Structure
    web/   Next.js 16, TypeScript, Tailwind 4: public website
      src/app/          pages and routes (api/lead forwards form submissions)
      src/components/   header, footer, forms, cards, shared UI
      src/lib/          company settings, API access, SEO helpers
      src/content/      starter service content, used if the API is unavailable
    api/   Node.js (Express) + PostgreSQL: REST API and admin
      src/public.js     /v1 content and lead endpoints
      src/admin.js      /admin: leads, services, projects, posts, testimonials, jobs, SEO, users
      src/schema.sql    database tables (created on start)
      seed/             12 categories, 115 services

## Run locally
Needs Node 22+ and PostgreSQL.

1. `cd api && npm ci && cp .env.example .env`, then set DATABASE_URL, SESSION_SECRET, INTERNAL_KEY.
2. `node --env-file=.env src/server.js`
3. Create the first admin (12+ character password):
   `ADMIN_EMAIL=you@example.com ADMIN_PASSWORD='...' node --env-file=.env src/create-admin.js`
4. `cd ../web && npm ci && cp .env.example .env.local`, set the same INTERNAL_KEY, then `npm run dev`.

Site: http://localhost:3000. Admin: http://localhost:4000/admin

## Deploy with Docker
`cp .env.example .env`, fill it in, `docker compose up -d --build`, then
`docker compose exec -e ADMIN_EMAIL=... -e ADMIN_PASSWORD=... api node src/create-admin.js`.
Put HTTPS in front using `nginx.example.conf`.

## Tests
`cd api && DATABASE_URL=<disposable database> npm test`
Use a throwaway database: the tests write test users and content into it.

## Roles
admin: everything. editor: content and SEO. sales: leads only.

## Before launch
- [ ] Company email, phone, WhatsApp, address, social links, domain
- [ ] Founding story on the About page (`web/src/app/about/page.tsx`)
- [ ] Review the Why Choose Us, pricing model and service wording so every claim is true for you
- [ ] Add real projects, posts, testimonials (with consent) and job openings in the admin
- [ ] Legal review of the Privacy Policy and Terms, and fill the bracketed items
- [ ] SMTP settings for lead email alerts, then send a test enquiry
- [ ] Database and uploads backups
- [ ] Submit /sitemap.xml to Google Search Console
- [ ] Run Lighthouse on the live site
- [ ] Monthly `npm outdated` / `npm audit` in both folders

## Known limits
- The Content-Security-Policy allows inline scripts, which keeps pages static. Use nonces for a stricter policy.
- Admin has no two-factor sign-in or password reset email. An admin resets passwords under Users.
- Post and project bodies are plain text (no rich formatting).
- Service categories are seeded, not editable in the admin; individual services are.
- Content changes appear on the site within about a minute.
