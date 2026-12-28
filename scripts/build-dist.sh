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
mkdir -p "$STAGE/bin" "$STAGE/deploy" "$STAGE/starter"
cp "$ROOT_DIR/target/release/nordik" "$STAGE/bin/nordik"
cp "$ROOT_DIR/Dockerfile" "$STAGE/Dockerfile"
cp -R "$ROOT_DIR/deploy/." "$STAGE/deploy/"
if [ -d "$ROOT_DIR/starter/cms" ]; then
  mkdir -p "$STAGE/starter/cms"
  cp -R "$ROOT_DIR/starter/cms/." "$STAGE/starter/cms/"
fi
if [ -d "$ROOT_DIR/starter/assets/js" ]; then
  mkdir -p "$STAGE/starter/assets/js"
  cp -R "$ROOT_DIR/starter/assets/js/." "$STAGE/starter/assets/js/"
fi
if [ -d "$ROOT_DIR/starter/assets/css" ]; then
  mkdir -p "$STAGE/starter/assets/css"
  cp -R "$ROOT_DIR/starter/assets/css/." "$STAGE/starter/assets/css/"
fi

echo "==> [3/4] Running Security Gate (no secrets, no control/, no .sqlite, no .pem)..."
if find "$STAGE" -type f \( -name "*.pem" -o -name "*.key" -o -name "*.sqlite" -o -name "*conflicted*" -o -path "*/control/*" \) | grep -q .; then
  echo "SECURITY GATE FAILED: Sensitive or forbidden files detected in $STAGE!" >&2
  exit 1
fi
echo "    Security Gate PASSED."

echo "==> [4/4] Creating tarball & SHA256SUMS.txt..."
(cd "$DIST_DIR" && tar -czf "${PKG_NAME}.tar.gz" "$PKG_NAME" && (sha256sum "${PKG_NAME}.tar.gz" > SHA256SUMS.txt 2>/dev/null || shasum -a 256 "${PKG_NAME}.tar.gz" > SHA256SUMS.txt))
ls -lh "$DIST_DIR/${PKG_NAME}.tar.gz" "$DIST_DIR/SHA256SUMS.txt"
cat "$DIST_DIR/SHA256SUMS.txt"
echo "Done: $DIST_DIR/${PKG_NAME}.tar.gz"
