#!/bin/sh

set -e

node /app/apps/api/dist/server.js &
api_pid=$!

nginx -g "daemon off;" &
nginx_pid=$!

shutdown() {
    kill -TERM "$api_pid" "$nginx_pid" 2>/dev/null || true
    wait "$api_pid" 2>/dev/null || true
    wait "$nginx_pid" 2>/dev/null || true
}

trap shutdown TERM INT

wait "$nginx_pid"
