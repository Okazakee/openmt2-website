#!/usr/bin/env bash
# Assemble a Cloudflare Pages / static-host upload directory for this site.
#
# The Docusaurus build uses baseUrl "/docs/" (GitHub Pages project site), so
# its files are served under /docs/ on any host. This script lays the build out
# at <dist>/docs/ and adds a root redirect, matching the GitHub Pages URL.
#
# Usage: tools/build-cf-dist.sh [dist-dir]   (default: ../cf-dist)
# Then:  wrangler pages deploy <dist-dir> --project-name=openmt2-website
set -euo pipefail

root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
dist="${1:-$root/../cf-dist}"

if [[ ! -f "$root/build/index.html" ]]; then
  echo "error: $root/build is missing; run npm run build first" >&2
  exit 1
fi

rm -rf "$dist"
mkdir -p "$dist/docs"
cp -a "$root/build/." "$dist/docs/"
cp "$root/build/404.html" "$dist/404.html" 2>/dev/null || true
cat > "$dist/index.html" <<'EOF'
<!doctype html><html lang="en"><head><meta charset="utf-8"><meta http-equiv="refresh" content="0; url=/docs/"><link rel="canonical" href="/docs/"><title>OpenMT2</title></head><body><p>Redirecting to <a href="/docs/">/docs/</a></p></body></html>
EOF

echo "wrote $dist (site at /docs/)"
