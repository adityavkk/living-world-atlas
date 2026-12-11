#!/usr/bin/env bash
set -euo pipefail
ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT_DIR"

npm run build

TMP_WT="$(mktemp -d /tmp/lwa-ghpages-XXXXXX)"
cleanup() {
  git worktree remove --force "$TMP_WT" 2>/dev/null || true
  rm -rf "$TMP_WT" 2>/dev/null || true
}
trap cleanup EXIT

if git show-ref --verify --quiet refs/remotes/origin/gh-pages; then
  git fetch origin gh-pages:gh-pages 2>/dev/null || true
fi

if git show-ref --verify --quiet refs/heads/gh-pages; then
  git worktree add "$TMP_WT" gh-pages
  find "$TMP_WT" -mindepth 1 -maxdepth 1 ! -name '.git' -exec rm -rf {} +
else
  git worktree add --orphan -b gh-pages "$TMP_WT"
fi

cp -R dist/. "$TMP_WT"/
touch "$TMP_WT/.nojekyll"

cd "$TMP_WT"
git add -A
if git diff --cached --quiet; then
  echo "gh-pages already up to date."
else
  MSG="${1:-Deploy Living World Atlas to GitHub Pages}"
  git commit -m "$MSG"
  git push origin gh-pages
fi
echo "Deployed to https://adityavkk.github.io/living-world-atlas/"
