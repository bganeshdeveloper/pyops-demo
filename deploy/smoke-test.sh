#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
site=$(sed -n 's/^SITE_URL=//p' .env)
admin=$(sed -n 's/^ADMIN_ORIGIN=//p' .env)
for path in / /services /about /contact /quote /robots.txt /sitemap.xml; do
 curl -fsSL --max-time 30 -o /dev/null "$site$path"
 echo "OK $path"
done
curl -fsSL --max-time 30 "$admin/health"
curl -fsSL --max-time 30 -o /dev/null "$admin/admin/login"
echo ' HTTP smoke checks passed; manually verify forms, login and responsive layouts.'
