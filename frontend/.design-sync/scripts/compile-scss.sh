#!/usr/bin/env bash
# Compiles every *.module.scss under the scratch closure to a sibling
# *.module.css (esbuild's built-in local-css loader activates automatically
# on that filename convention, giving CSS Modules class-map support without
# any esbuild plugin). Also compiles the global stylesheet (tokens/base/
# themes) to scratch/global.css, wired via cfg.cssEntry.
set -euo pipefail
cd "$(dirname "$0")/../.."   # -> frontend/

find .design-sync/scratch/src -name "*.module.scss" | while IFS= read -r f; do
  out="${f%.scss}.css"
  npx sass --no-source-map --style=expanded --quiet-deps "$f" "$out"
done

npx sass --no-source-map --style=expanded --quiet-deps \
  .design-sync/scratch/src/styles/globals.scss .design-sync/scratch/global.css

echo "Compiled $(find .design-sync/scratch/src -name '*.module.css' | wc -l | tr -d ' ') module stylesheets + global.css"
