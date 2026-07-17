#!/usr/bin/env bash
# Deploy to Vercel with env vars from .env (Vite bakes these at build time).
set -euo pipefail
cd "$(dirname "$0")/.."

if [[ ! -f .env ]]; then
  echo "Missing .env — copy .env.example and fill in Firebase + Web3Forms keys."
  exit 1
fi

# shellcheck disable=SC1091
set -a && source .env && set +a

vercel deploy --prod --yes \
  -b "VITE_FIREBASE_API_KEY=${VITE_FIREBASE_API_KEY}" \
  -b "VITE_FIREBASE_AUTH_DOMAIN=${VITE_FIREBASE_AUTH_DOMAIN}" \
  -b "VITE_FIREBASE_PROJECT_ID=${VITE_FIREBASE_PROJECT_ID}" \
  -b "VITE_FIREBASE_STORAGE_BUCKET=${VITE_FIREBASE_STORAGE_BUCKET}" \
  -b "VITE_FIREBASE_MESSAGING_SENDER_ID=${VITE_FIREBASE_MESSAGING_SENDER_ID}" \
  -b "VITE_FIREBASE_APP_ID=${VITE_FIREBASE_APP_ID}" \
  -b "VITE_FIREBASE_MEASUREMENT_ID=${VITE_FIREBASE_MEASUREMENT_ID}" \
  -b "VITE_WEB3FORMS_ACCESS_KEY=${VITE_WEB3FORMS_ACCESS_KEY}"
