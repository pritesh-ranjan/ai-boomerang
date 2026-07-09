#!/bin/bash

echo "Starting The AI Integration Index Dev Server..."

# Ensure we're using the correct Node path for this environment
export PATH="/Applications/Codex.app/Contents/Resources/cua_node/bin:$PATH"

# Clean up any existing process on port 3000 to prevent EADDRINUSE errors
echo "Checking port 3000..."
lsof -t -i:3000 | xargs kill -9 2>/dev/null || true

# Start the Next.js development server
echo "Starting Next.js server on http://localhost:3000..."
npx next dev -p 3000
