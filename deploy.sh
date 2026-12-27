#!/usr/bin/env bash
# Redeploy cybersnail.dev in one command.
#
# Usage (from ~/portfolio):
#   ./deploy.sh frontend   -> rebuild + ship the React site
#   ./deploy.sh backend    -> rebuild + ship Django
#   ./deploy.sh            -> both
#
# Needs: Docker Desktop running, and logged in to Docker Hub.

set -euo pipefail   # stop at the first error instead of half-deploying

# ---- Fill these in once ----------------------------------------------
SSH_KEY="$HOME/.ssh/claim2away-key.pem"   # same key you use for Claim²Away
SERVER="ubuntu@claimsquaredaway.com"   # same server as Claim²Away
# ----------------------------------------------------------------------

DOCKER_USER="activedutymodel"
TARGET="${1:-all}"
ROOT="$(cd "$(dirname "$0")" && pwd)"   # the portfolio folder, wherever you run this from

build_and_push () {
  local part="$1"   # "frontend" or "backend"
  echo "🐌 Building $part..."
  docker build --platform linux/amd64 \
    -t "$DOCKER_USER/portfolio-$part:latest" "$ROOT/$part"
  echo "🐌 Pushing $part to Docker Hub..."
  docker push "$DOCKER_USER/portfolio-$part:latest"
}

case "$TARGET" in
  frontend|backend) build_and_push "$TARGET" ;;
  all)              build_and_push backend; build_and_push frontend ;;
  *) echo "Use: ./deploy.sh [frontend|backend]"; exit 1 ;;
esac

echo "🐌 Updating the server..."
# Pull the new images, restart only what changed, then delete old images
# so the small server's disk doesn't fill up.
ssh -i "$SSH_KEY" "$SERVER" \
  "cd ~/portfolio && docker compose pull && docker compose up -d && docker image prune -f"

echo "✅ Done! Check https://cybersnail.dev (hard-refresh: Ctrl+Shift+R)"