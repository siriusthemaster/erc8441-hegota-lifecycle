#!/usr/bin/env bash
# Build ethpandaops/spamoor at a pinned commit with the small local patch in spamoor/ (MIT, see spamoor/LICENSE-spamoor).
set -euo pipefail
cd "$(dirname "$0")/.."
COMMIT=e6bc9fb7deef1cdc728b9ece3b75bfb42b5c7f7b
PATCH=spamoor/spamoor-e6bc9fb.patch
# The binaries are reused only if they were built from this exact patch: bin/.patch-sha256
# holds the hash of the patch they were built from, so a changed patch forces a rebuild.
STAMP="$(shasum -a 256 "$PATCH" | cut -d' ' -f1)"
[ -x bin/spamoor ] && [ -x bin/leanpk ] && [ -x bin/pqsab ] && [ "$(cat bin/.patch-sha256 2>/dev/null)" = "$STAMP" ] && exit 0
mkdir -p bin vendor-src
[ -d vendor-src/spamoor ] || git clone --quiet https://github.com/ethpandaops/spamoor vendor-src/spamoor
cd vendor-src/spamoor
# vendor-src is a build folder: reset it to the pinned commit, then apply the current patch
git checkout --quiet --force "$COMMIT"
git clean --quiet -fd
git apply ../../"$PATCH"
go build -o ../../bin/spamoor ./cmd/spamoor
go build -o ../../bin/leanpk ./cmd/leanpk
go build -o ../../bin/pqsab ./cmd/pqsab
echo "$STAMP" > ../../bin/.patch-sha256
echo "built bin/spamoor, bin/leanpk and bin/pqsab from spamoor $COMMIT + patch"
