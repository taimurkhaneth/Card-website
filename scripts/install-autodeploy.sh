#!/usr/bin/env bash
# One-time setup: the server checks GitHub every 30 seconds and deploys new pushes to main.
set -euo pipefail
APP_DIR="/opt/dawatnama"
chmod +x "$APP_DIR/scripts/deploy.sh"

cat > /etc/systemd/system/dawatnama-deploy.service <<UNIT
[Unit]
Description=Noor-e-Rasm: deploy new commits from GitHub
After=network-online.target docker.service
Wants=network-online.target

[Service]
Type=oneshot
ExecStart=/bin/bash $APP_DIR/scripts/deploy.sh
TimeoutStartSec=20min
Nice=10
UNIT

cat > /etc/systemd/system/dawatnama-deploy.timer <<UNIT
[Unit]
Description=Noor-e-Rasm: check GitHub for new commits every 30 seconds

[Timer]
# Fixed wall-clock schedule: every 30 seconds, always (survives reboots and failed runs).
OnCalendar=*-*-* *:*:00,30
AccuracySec=1s
Persistent=false

[Install]
WantedBy=timers.target
UNIT

systemctl daemon-reload
systemctl enable dawatnama-deploy.timer
systemctl restart dawatnama-deploy.timer
echo "Auto-deploy is on. Running the first deploy now..."
systemctl start dawatnama-deploy.service || true
tail -n 20 "$APP_DIR/deploy.log" 2>/dev/null || true
echo
systemctl list-timers dawatnama-deploy.timer --no-pager
