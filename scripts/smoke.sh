#!/usr/bin/env bash
# ruflo-perplexity smoke test
set -euo pipefail

echo "[1/3] Checking PERPLEXITY_API_KEY ..."
if [ -z "${PERPLEXITY_API_KEY:-}" ]; then
  echo "FAIL: PERPLEXITY_API_KEY not set"
  exit 1
fi
echo "  OK: env var present"

echo "[2/3] Running health check ..."
node "$(dirname "$0")/health.js"

echo "[3/3] Running minimal search query ..."
node "$(dirname "$0")/search.js" --query "What is Ruflo by ruvnet?" --model sonar --max-tokens 64

echo ""
echo "All smoke tests passed."
