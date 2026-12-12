#!/usr/bin/env bash
# Pulls the latest main branch and redeploys the Docker container.
# If the new version fails its health check, the previous version is restored.
# Called by GitHub Actions over SSH (see .github/workflows/deploy.yml), or by hand.
#
# Everything is inside main() so bash reads the whole script before running it.
# That matters because "git reset" below can replace this very file mid-run.

main() {
  set -euo pipefail
  APP_DIR="/opt/dawatnama"
  BRANCH="main"
  CONTAINER="dawatnama-web"
  LOG="$APP_DIR/deploy.log"

  cd "$APP_DIR"
  exec > >(tee -a "$LOG") 2>&1

  # One deploy at a time. A second push waits for the first to finish.
  exec 9>/tmp/dawatnama-deploy.lock
  flock 9

  echo
  echo "=== Deploy started $(date -u '+%Y-%m-%d %H:%M:%S UTC') ==="

  # The commit that is actually running is recorded after every successful deploy.
  # (Comparing with git HEAD is not enough: someone may have run "git pull" by hand.)
  STAMP="$APP_DIR/.deployed-commit"
  PREV_COMMIT=$(git rev-parse HEAD)
  DEPLOYED=$(cat "$STAMP" 2>/dev/null || echo none)
  git fetch --quiet origin "$BRANCH"
  NEW_COMMIT=$(git rev-parse "origin/$BRANCH")

  if [ "$DEPLOYED" = "$NEW_COMMIT" ] && docker ps --format '{{.Names}}' | grep -qx "$CONTAINER"; then
    echo "Already on $NEW_COMMIT and running. Nothing to do."
    return 0
  fi

  echo "Updating $PREV_COMMIT -> $NEW_COMMIT"
  git log --oneline "$PREV_COMMIT..$NEW_COMMIT" 2>/dev/null | head -20 || true

  # Keep the image that is running now, so we can go back to it.
  if docker image inspect dawatnama:latest >/dev/null 2>&1; then
    docker tag dawatnama:latest dawatnama:previous
  fi

  # Only tracked files change. .env and data/ are never touched.
  git reset --hard "$NEW_COMMIT"

  # If the build fails, compose stops before replacing the running container.
  if ! docker compose build; then
    echo "!!! Build failed. The old version is still running."
    git reset --hard "$PREV_COMMIT"
    return 1
  fi

  docker compose up -d --remove-orphans

  echo "Waiting for the new version to become healthy..."
  for i in $(seq 1 30); do
    STATUS=$(docker inspect -f '{{if .State.Health}}{{.State.Health.Status}}{{else}}{{.State.Status}}{{end}}' "$CONTAINER" 2>/dev/null || echo missing)
    if [ "$STATUS" = "healthy" ]; then
      echo "Healthy after $((i * 3))s."
      echo "$NEW_COMMIT" > "$STAMP"
      docker image prune -f >/dev/null 2>&1 || true
      echo "=== Deploy finished: $NEW_COMMIT ==="
      return 0
    fi
    if [ "$STATUS" = "unhealthy" ] || [ "$STATUS" = "exited" ]; then break; fi
    sleep 3
  done

  echo "!!! New version did not become healthy (status: $STATUS). Rolling back."
  docker logs --tail 40 "$CONTAINER" || true
  git reset --hard "$PREV_COMMIT"
  if docker image inspect dawatnama:previous >/dev/null 2>&1; then
    docker tag dawatnama:previous dawatnama:latest
    docker compose up -d --no-build
    echo "Rolled back to $PREV_COMMIT."
  fi
  return 1
}

main "$@"
exit $?
