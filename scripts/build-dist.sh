#!/usr/bin/env bash
set -euo pipefail

# Gamet Studios Nordik CMS v2 — Production Release Package Builder
# Erstellt ein sauberes, geprueftes Deployment-Archiv ohne Secrets, ohne control/ und ohne Konfliktkopien.

ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
DIST_DIR="$ROOT_DIR/dist"
PKG_NAME="nordik-cms-v2-release"
STAGE="$DIST_DIR/$PKG_NAME"

echo "==> [1/4] Building Rust release binary (nordik)..."
export PATH="$HOME/.cargo/bin:$PATH"
(cd "$ROOT_DIR" && cargo build --release)

echo "==> [2/4] Staging distribution files..."
rm -rf "$STAGE"
mkdir -p "$STAGE/bin" "$STAGE/deploy"
cp "$ROOT_DIR/target/release/nordik" "$STAGE/bin/nordik"
cp "$ROOT_DIR/Dockerfile" "$STAGE/Dockerfile"
cp -R "$ROOT_DIR/deploy/." "$STAGE/deploy/"

echo "==> [3/4] Running Security Gate (no secrets, no control/, no .sqlite, no .pem)..."
if find "$STAGE" -type f \( -name "*.pem" -o -name "*.key" -o -name "*.sqlite" -o -name "*conflicted*" -o -path "*/control/*" \) | grep -q .; then
  echo "SECURITY GATE FAILED: Sensitive or forbidden files detected in $STAGE!" >&2
  exit 1
fi
echo "    Security Gate PASSED."

echo "==> [4/4] Creating tarball..."
(cd "$DIST_DIR" && tar -czf "${PKG_NAME}.tar.gz" "$PKG_NAME")
ls -lh "$DIST_DIR/${PKG_NAME}.tar.gz"
echo "Done: $DIST_DIR/${PKG_NAME}.tar.gz"
