#!/usr/bin/env bash
# Adds CONTACT_FORM_SECRET (contact-form spam guard) to server/.env, opens the
# file for review, then restarts the API so it takes effect.
#
#   cd ~/ikonexsystemswebsites/iko-network-computer-solutions
#   bash server/set-contact-secret.sh
set -euo pipefail

APP_NAME="ikonex-api"
ENV_FILE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)/.env"

[ -f "$ENV_FILE" ] || { echo "✘ $ENV_FILE not found"; exit 1; }

if grep -qE '^CONTACT_FORM_SECRET=.+' "$ENV_FILE"; then
  echo "✔ CONTACT_FORM_SECRET already set — keeping it"
else
  cp "$ENV_FILE" "$ENV_FILE.bak.$(date +%Y%m%d%H%M%S)"
  SECRET="$(openssl rand -base64 32 | tr -d '\n')"
  if grep -qE '^CONTACT_FORM_SECRET=' "$ENV_FILE"; then
    sed -i "s|^CONTACT_FORM_SECRET=.*|CONTACT_FORM_SECRET=$SECRET|" "$ENV_FILE"
  else
    printf '\n# Contact form spam guard (signs the one-time form token)\nCONTACT_FORM_SECRET=%s\n' "$SECRET" >> "$ENV_FILE"
  fi
  chmod 600 "$ENV_FILE"
  echo "✔ CONTACT_FORM_SECRET added (backup saved next to .env)"
fi

read -rp "Open server/.env in nano to review? [Y/n] " ans
[[ "${ans:-Y}" =~ ^[Nn] ]] || nano "$ENV_FILE"

if command -v pm2 >/dev/null 2>&1 && pm2 describe "$APP_NAME" >/dev/null 2>&1; then
  pm2 restart "$APP_NAME" --update-env >/dev/null
  echo "✔ $APP_NAME restarted"
  sleep 2
  curl -fsS "http://127.0.0.1:${PORT:-5050}/api/contact/token" >/dev/null \
    && echo "✔ Spam guard live (/api/contact/token responds)" \
    || echo "⚠ /api/contact/token not responding — deploy the latest code, then rerun"
else
  echo "⚠ pm2 app '$APP_NAME' not found — restart the API yourself"
fi
