#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
umask 077
mkdir -p backups
stamp=$(date -u +%Y%m%dT%H%M%SZ)
docker compose exec -T db pg_dump -U pyops -d pyops -Fc > "backups/$stamp.dump.tmp"
mv "backups/$stamp.dump.tmp" "backups/$stamp.dump"
docker compose exec -T api tar -czf - -C /app uploads > "backups/$stamp-uploads.tar.gz.tmp"
mv "backups/$stamp-uploads.tar.gz.tmp" "backups/$stamp-uploads.tar.gz"
echo "Backup created: $stamp; copy securely off-server."
