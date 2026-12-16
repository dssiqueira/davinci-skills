#!/usr/bin/env bash
# Gera dist/<skill>.zip para cada skill, no formato aceito pelo claude.ai
# (uma pasta com o mesmo nome da skill, contendo SKILL.md).
set -euo pipefail
raiz="$(cd "$(dirname "$0")/.." && pwd)"
mkdir -p "$raiz/dist"
cd "$raiz/skills"
for d in */; do
  nome="${d%/}"
  rm -f "$raiz/dist/$nome.zip"
  zip -qr "$raiz/dist/$nome.zip" "$nome"
  echo "dist/$nome.zip"
done
