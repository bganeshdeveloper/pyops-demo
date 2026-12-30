# VPS deployment (Ubuntu 24.04 LTS)

Use a VPS with at least 2 vCPU and 4 GB RAM as a starting point. Install Docker Engine with the Compose v2 plugin using Docker's official Ubuntu instructions (https://docs.docker.com/engine/install/ubuntu/). Install nginx, certbot, python3-certbot-nginx, curl, openssl and unzip using apt. Configure SSH keys, security updates and firewall (allow SSH, 80, 443 only). Do not expose ports 3000, 4000 or 5432. Point public and admin DNS A records to the VPS; remove incorrect AAAA records.

Upload and extract the ZIP into /opt/pyops (or another dedicated directory). From that directory:

```sh
bash deploy/setup-env.sh
nano .env
sudo docker compose config --quiet
sudo docker compose up -d --build --wait
sudo docker compose ps
```

Set real company contact details and SMTP in .env before building. Use generated hex secrets; never commit .env. Public NEXT_PUBLIC values require a rebuild after changes. If the build fails, stop and inspect logs; do not launch.

```sh
sudo cp deploy/nginx.conf /etc/nginx/sites-available/pyops
sudo ln -s /etc/nginx/sites-available/pyops /etc/nginx/sites-enabled/pyops
sudo nginx -t && sudo systemctl reload nginx
sudo certbot --nginx -d YOUR_PUBLIC_HOST -d YOUR_ADMIN_HOST
sudo certbot renew --dry-run
```

Replace host placeholders with your DNS names. Create the initial administrator (run in Bash; password not echoed):

```sh
read -rp 'Admin email: ' ADMIN_EMAIL
read -rsp 'Admin password (12+ characters): ' ADMIN_PASSWORD; echo
sudo docker compose exec -e ADMIN_EMAIL="$ADMIN_EMAIL" -e ADMIN_PASSWORD="$ADMIN_PASSWORD" api node src/create-admin.js
unset ADMIN_PASSWORD ADMIN_EMAIL
bash deploy/smoke-test.sh
```

Before accepting traffic: test contact and quote forms with a real test enquiry, verify admin receipt and SMTP, login/logout, content changes, all navigation, and layouts at 320, 375, 768, 1024 and 1440 px. Check legal placeholders and company claims, real portfolio content and Lighthouse. The source package has not been built or browser-tested in the preparation environment. HTTP checks alone are not full acceptance tests.

Operations: `sudo docker compose logs --tail=100 web api`; `sudo bash deploy/backup.sh` (copy backups and secrets securely off-server, test restore on a separate instance). Never use `docker compose down -v` on production. Back up before updates; retain previous release and database backup for rollback. Database and uploads are persistent Docker volumes. Rebuild with `sudo docker compose up -d --build --wait` after code changes.

### Website Development testimonial and footer social profiles

Publish genuine, consented testimonials from the existing admin Testimonials module. All 12 service modules, service-detail pages and the Services directory display the latest published testimonial. Optional `WEB_TESTIMONIAL_VIDEO_URL` and `WEB_TESTIMONIAL_POSTER_URL` should point to the approved recording and poster for that displayed client (HTTPS URL or an absolute local site path). Leave them empty when no approved recording exists (the branded placeholder will display instead); update/remove them whenever the featured testimonial changes. For local video files place them under `web/public`. Direct video files such as MP4 are supported, not YouTube watch-page URLs.

Set `LINKEDIN`, `FACEBOOK`, `INSTAGRAM`, `YOUTUBE`, `GITHUB`, and `BEHANCE` in the root deployment .env to the company's actual public profile URLs. Unconfigured profiles are shown as inactive icons; no fictitious links are generated. Rebuild the web container when changing public profile URLs. The new enquiry form uses the existing authenticated Next.js-to-API lead submission flow, so `API_URL` and `INTERNAL_KEY` must be configured as described above.

### Ten-page PyOps reference redesign

The Services, Portfolio, Blog, Contact, Careers, Quote, Privacy Policy, Terms, Cookies Policy and Code of Conduct pages use their supplied reference layout and individual illustration crops. Shared header, footer, mobile actions and the existing viewport animation system remain in place. The service directory still links to the existing categories and provides expandable sub-service search.

When published projects, posts or jobs are available through the admin API, the public listing uses that content. With no published projects, the portfolio presents clearly labelled concept projects; with no published articles, the blog includes original starter articles. No published jobs means careers displays clearly labelled example role areas (not active job vacancies). Review draft policy text before production; cookie preference previews control analytics only when a GA ID is configured and the analytics settings are saved.

For this release, save the current deployment .env and take a database backup. Run `sudo docker compose up -d --build --wait` to apply the new idempotent PostgreSQL tables. The quote form supports an optional PDF, DOC, DOCX, PPT, PPTX or ZIP attachment (2 MB maximum). Files are held in a private database table; sales/admin users can download them from the corresponding lead in the existing admin panel. Treat submitted files as untrusted and scan before opening. The blog subscription form stores email sign-ups in Admin → newsletter; bulk email delivery/marketing tooling is not included. Ensure the existing public nginx configuration permits requests up to 3 MB for the site, e.g. `client_max_body_size 3m;`, then run `sudo nginx -t && sudo systemctl reload nginx`. Use the existing enquiry and SMTP configuration, and perform a test quote with a file and a newsletter signup on staging before live use.
