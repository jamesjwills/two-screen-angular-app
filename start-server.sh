#!/usr/bin/env bash
# Builds the app and starts the Express SSR server.
# Usage: ./start-server.sh
# Optional env vars: PORT (default 4000), CAT_API_KEY, NG_ALLOWED_HOSTS (default localhost)
set -euo pipefail

# Run from the project root, wherever the script is called from.
cd "$(dirname "$0")"

# Angular rejects page requests for hostnames that are not listed here.
export NG_ALLOWED_HOSTS="${NG_ALLOWED_HOSTS:-localhost}"

npm run build
exec npm run serve:ssr:two-screen-angular-app
