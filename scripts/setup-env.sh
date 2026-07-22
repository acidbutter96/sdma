#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
echo "Setting up env files in repository: $ROOT_DIR"

for dir in "$ROOT_DIR" "$ROOT_DIR/frontend"; do
  if [ -f "$dir/.env.example" ]; then
    target="$dir/.env.local"
    if [ ! -f "$target" ]; then
      cp "$dir/.env.example" "$target"
      echo "Created $target"
    else
      echo "Skipped $target (already exists)"
    fi
  fi
done

echo "Environment setup complete. Edit the created .env.local files as needed."
