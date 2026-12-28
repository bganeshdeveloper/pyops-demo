#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
[[ ! -e .env ]] || { echo '.env already exists; refusing to overwrite'; exit 1; }
read -rp 'Public hostname (e.g. example.com): ' site
read -rp 'Admin hostname (e.g. admin.example.com): ' admin
for host in "$site" "$admin"; do
 [[ "$host" =~ ^[a-zA-Z0-9]([a-zA-Z0-9.-]*[a-zA-Z0-9])?$ && "$host" == *.* ]] || { echo 'Invalid hostname'; exit 1; }
done
[[ "$site" != "$admin" ]] || exit 1
umask 077
sed -e "s/^DB_PASSWORD=.*/DB_PASSWORD=$(openssl rand -hex 32)/" -e "s/^SESSION_SECRET=.*/SESSION_SECRET=$(openssl rand -hex 32)/" -e "s/^INTERNAL_KEY=.*/INTERNAL_KEY=$(openssl rand -hex 32)/" -e "s|^SITE_URL=.*|SITE_URL=https://$site|" -e "s|^ADMIN_ORIGIN=.*|ADMIN_ORIGIN=https://$admin|" .env.example > .env
sed -e "s/www.example.com/$site/g" -e "s/admin.example.com/$admin/g" nginx.example.conf > deploy/nginx.conf
echo 'Created .env and deploy/nginx.conf. Fill company details and SMTP in .env before building.'
