#!/bin/sh
set -e

# Log the start of the entrypoint script
echo "Starting entrypoint script..."

# Run database initialization
echo "Initializing database..."
pnpm run db:init

# Start the main application with the provided command
echo "Starting application..."
exec "$@"

