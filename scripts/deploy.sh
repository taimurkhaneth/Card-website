#!/usr/bin/env bash
# Deploys the latest commit on main, if it is not already running.
# Runs every 30 seconds from the systemd timer installed by scripts/install-autodeploy.sh,
# and can also be run by hand: bash scripts/deploy.sh
#
# - Quiet when there is nothing new.
# - If the build fails, the running site is left alone.
# - If the new version does not become healthy, the previous version is restored.
# - A commit that failed is not retried until a newer commit is pushed.
#
# Everything is inside main() so bash reads the whole file before running it,
# because "git reset" below can replace this very file mid-run.

main() {
  set -euo pipefail
  APP_DIR="/opt/dawatnama"
  BRANCH="main"
  CONTAINER="dawatnama-web"
  LOG="$APP_DIR/deploy.log"
  STAMP="$APP_DIR/.deployed-commit"
  FAILED="$APP_DIR/.failed-commit"

  cd "$APP_DIR"

  # One run at a time.
  exec 9>/tmp/dawatnama-deploy.lock
  flock -n 9 || return 0

  git fetch --quiet origin "$BRANCH"

  # Domain + HTTPS setup (quiet and instant once done). Uses the version on GitHub.
  mkdir -p "$APP_DIR/deploy"
  git show "origin/$BRANCH:scripts/setup-domain.sh" > /tmp/dawatnama-setup-domain.sh 2>/dev/null && \
    git show "origin/$BRANCH:deploy/domain.conf" > "$APP_DIR/deploy/domain.conf.new" 2>/dev/null && \
    mv -f "$APP_DIR/deploy/domain.conf.new" "$APP_DIR/deploy/domain.conf" && \
    bash /tmp/dawatnama-setup-domain.sh || true

  NEW_COMMIT=$(git rev-parse "origin/$BRANCH")
  DEPLOYED=$(cat "$STAMP" 2>/dev/null || echo none)
  LAST_FAILED=$(cat "$FAILED" 2>/dev/null || echo none)

  if [ "$DEPLOYED" = "$NEW_COMMIT" ] && docker ps --format '{{.Names}}' | grep -qx "$CONTAINER"; then
    return 0
  fi
  if [ "$LAST_FAILED" = "$NEW_COMMIT" ] && [ "${1:-}" != "--force" ]; then
    return 0
  fi

  exec > >(tee -a "$LOG") 2>&1
  echo
  echo "=== Deploy started $(date -u '+%Y-%m-%d %H:%M:%S UTC') ==="
  PREV_COMMIT=$(git rev-parse HEAD)
  echo "Updating $DEPLOYED -> $NEW_COMMIT"
  git log --oneline -5 "$NEW_COMMIT" || true

  if docker image inspect dawatnama:latest >/dev/null 2>&1; then
    docker tag dawatnama:latest dawatnama:previous
  fi

  # Only tracked files change. .env and data/ are never touched.
  git reset --hard --quiet "$NEW_COMMIT"

  if ! docker compose build --quiet; then
    echo "!!! Build failed. The site keeps running the previous version."
    echo "$NEW_COMMIT" > "$FAILED"
    git reset --hard --quiet "$PREV_COMMIT"
    return 1
  fi

  docker compose up -d --remove-orphans

  echo "Waiting for the new version to become healthy..."
  STATUS=starting
  for i in $(seq 1 40); do
    STATUS=$(docker inspect -f '{{if .State.Health}}{{.State.Health.Status}}{{else}}{{.State.Status}}{{end}}' "$CONTAINER" 2>/dev/null || echo missing)
    if [ "$STATUS" = "healthy" ]; then
      echo "$NEW_COMMIT" > "$STAMP"
      rm -f "$FAILED"
      docker image prune -f >/dev/null 2>&1 || true
      echo "=== Deploy finished: $NEW_COMMIT (healthy after $((i * 3))s) ==="
      return 0
    fi
    if [ "$STATUS" = "unhealthy" ] || [ "$STATUS" = "exited" ]; then break; fi
    sleep 3
  done

  echo "!!! New version did not become healthy (status: $STATUS). Rolling back."
  docker logs --tail 40 "$CONTAINER" || true
  echo "$NEW_COMMIT" > "$FAILED"
  git reset --hard --quiet "$PREV_COMMIT"
  if docker image inspect dawatnama:previous >/dev/null 2>&1; then
    docker tag dawatnama:previous dawatnama:latest
    docker compose up -d --no-build
    echo "Rolled back. The site runs the previous version."
  fi
  return 1
}

main "$@"
exit $?
