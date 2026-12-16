#!/usr/bin/env bash
# Build ethpandaops/spamoor at a pinned commit with the small local patch in spamoor/ (MIT, see spamoor/LICENSE-spamoor).
set -euo pipefail
cd "$(dirname "$0")/.."
COMMIT=e6bc9fb7deef1cdc728b9ece3b75bfb42b5c7f7b
[ -x bin/spamoor ] && [ -x bin/leanpk ] && [ -x bin/pqsab ] && exit 0
mkdir -p bin vendor-src
[ -d vendor-src/spamoor ] || git clone --quiet https://github.com/ethpandaops/spamoor vendor-src/spamoor
cd vendor-src/spamoor
git checkout --quiet "$COMMIT"
# apply the patch unless this checkout already has it
git apply --reverse --check ../../spamoor/spamoor-e6bc9fb.patch 2>/dev/null || git apply ../../spamoor/spamoor-e6bc9fb.patch
go build -o ../../bin/spamoor ./cmd/spamoor
go build -o ../../bin/leanpk ./cmd/leanpk
go build -o ../../bin/pqsab ./cmd/pqsab
echo "built bin/spamoor, bin/leanpk and bin/pqsab from spamoor $COMMIT + patch"
