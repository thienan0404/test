#!/usr/bin/env bash
set -e
cd "$(dirname "$0")"
if ! command -v node >/dev/null 2>&1; then
  echo "Chưa tìm thấy Node.js. Hãy cài Node.js LTS trước."
  exit 1
fi
if [ ! -d node_modules ]; then
  npm install
fi
npm start
