#!/bin/bash
cd "$(dirname "$0")"

if [ ! -f config.js ]; then
  cp config.example.js config.js
  echo "Created config.js from template — edit it with your Airtable credentials."
fi

PORT=8080
URL="http://localhost:${PORT}/index.html"

echo ""
echo "  Society of Thought"
echo "  ──────────────────"
echo "  Game:      ${URL}"
echo "  Dashboard: http://localhost:${PORT}/dashboard.html"
echo ""
echo "  Press Ctrl+C to stop the server."
echo ""

if command -v open >/dev/null 2>&1; then
  open "$URL"
fi

python3 -m http.server "$PORT"
