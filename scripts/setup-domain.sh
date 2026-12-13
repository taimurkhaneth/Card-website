#!/usr/bin/env bash
# Connects the domain in deploy/domain.conf to the site: Nginx server block + Let's Encrypt HTTPS.
# Safe to run every 30 seconds: it does nothing once the domain is set up, waits until DNS
# points at this server, and retries a failed certificate at most every 30 minutes.
# It only adds its own Nginx file; other sites on this server are not touched.

main() {
  set -euo pipefail
  APP_DIR="/opt/dawatnama"
  CONF="$APP_DIR/deploy/domain.conf"
  [ -f "$CONF" ] || return 0
  # shellcheck disable=SC1090
  source "$CONF"
  [ -n "${DOMAIN:-}" ] || return 0

  PORT=$(grep -E '^APP_PORT=' "$APP_DIR/.env" 2>/dev/null | cut -d= -f2 || true); PORT=${PORT:-3100}
  DONE="$APP_DIR/.domain-done-$DOMAIN"
  LAST_TRY="$APP_DIR/.domain-last-try"
  SITE="/etc/nginx/sites-available/noorerasm-$DOMAIN"
  NAMES="$DOMAIN"; [ "${INCLUDE_WWW:-no}" = "yes" ] && NAMES="$DOMAIN www.$DOMAIN"

  if [ -f "$DONE" ] && [ -f "$SITE" ] && [ -d "/etc/letsencrypt/live/$DOMAIN" ]; then return 0; fi

  # Wait until the domain resolves to this server.
  MY_IPS=$(hostname -I 2>/dev/null || true)
  DNS_IP=$(getent ahostsv4 "$DOMAIN" | awk 'NR==1{print $1}' || true)
  if [ -z "$DNS_IP" ] || ! grep -qw "$DNS_IP" <<<"$MY_IPS"; then return 0; fi

  # Do not hammer Let's Encrypt after a failure.
  if [ -f "$LAST_TRY" ] && [ $(( $(date +%s) - $(cat "$LAST_TRY") )) -lt 1800 ]; then return 0; fi

  exec > >(tee -a "$APP_DIR/deploy.log") 2>&1
  echo
  echo "=== Domain setup for $NAMES $(date -u '+%Y-%m-%d %H:%M:%S UTC') ==="
  date +%s > "$LAST_TRY"

  if ! command -v certbot >/dev/null || ! dpkg -s python3-certbot-nginx >/dev/null 2>&1; then
    echo "Installing certbot..."
    DEBIAN_FRONTEND=noninteractive apt-get update -qq
    DEBIAN_FRONTEND=noninteractive apt-get install -y -qq certbot python3-certbot-nginx
  fi

  if [ ! -f "$SITE" ]; then
    cat > "$SITE" <<NGINX
# Noor-e-Rasm ($DOMAIN). Managed by /opt/dawatnama/scripts/setup-domain.sh
server {
    listen 80;
    listen [::]:80;
    server_name $NAMES;
    client_max_body_size 15m;

    location / {
        proxy_pass http://127.0.0.1:$PORT;
        proxy_http_version 1.1;
        proxy_set_header Host \$http_host;
        proxy_set_header X-Forwarded-Host \$http_host;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection "upgrade";
    }
}
NGINX
    ln -sf "$SITE" "/etc/nginx/sites-enabled/noorerasm-$DOMAIN"
    if ! nginx -t; then
      echo "!!! Nginx rejected the new config. Removing it; other sites are unchanged."
      rm -f "/etc/nginx/sites-enabled/noorerasm-$DOMAIN" "$SITE"
      return 1
    fi
    systemctl reload nginx
    echo "Nginx now serves http://$DOMAIN"
  fi

  CERT_ARGS=(-d "$DOMAIN"); [ "${INCLUDE_WWW:-no}" = "yes" ] && CERT_ARGS+=(-d "www.$DOMAIN")
  if certbot --nginx "${CERT_ARGS[@]}" --non-interactive --agree-tos -m "$CERT_EMAIL" --redirect --keep-until-expiring; then
    # This server runs an Nginx "stream router" on 443 that hands web traffic to 4434
    # (the other sites listen on 4434). If so, move our HTTPS block to 4434 as well.
    if grep -RqsE "ssl_preread|listen[[:space:]]+4434" /etc/nginx/nginx.conf /etc/nginx/sites-enabled/ /etc/nginx/conf.d/ /etc/nginx/streams-enabled/ 2>/dev/null; then
      sed -i '/listen \[::\]:443 ssl ipv6only=on;/d; s/listen 443 ssl;/listen 4434 ssl;/' "$SITE"
      echo "Moved HTTPS to port 4434 behind the existing stream router on 443."
    fi
    nginx -t && systemctl reload nginx
    # The site now runs on HTTPS: update its address and turn on secure cookies.
    sed -i "s#^SITE_URL=.*#SITE_URL=https://$DOMAIN#" "$APP_DIR/.env"
    if grep -q '^COOKIE_SECURE=' "$APP_DIR/.env"; then sed -i 's#^COOKIE_SECURE=.*#COOKIE_SECURE=true#' "$APP_DIR/.env"; else echo "COOKIE_SECURE=true" >> "$APP_DIR/.env"; fi
    (cd "$APP_DIR" && docker compose up -d)
    touch "$DONE"; rm -f "$LAST_TRY"
    echo "=== https://$DOMAIN is live (certificate renews automatically) ==="
  else
    echo "!!! Certificate request failed. The site still works on http://$DOMAIN. Will retry in 30 minutes."
    return 1
  fi
}

main "$@"
exit $?
