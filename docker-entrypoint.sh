#!/bin/sh
set -e

# Substitute environment variables into index.html
# This will replace placeholder values in the built files
export VITE_KEYCLOAK_URL="${KEYCLOAK_URL}"
export VITE_API_URL="${API_URL}"

# Replace the env vars in the index.html
envsubst '${VITE_KEYCLOAK_URL} ${VITE_API_URL}' < /usr/share/nginx/html/index.html > /usr/share/nginx/html/index.html.tmp
mv /usr/share/nginx/html/index.html.tmp /usr/share/nginx/html/index.html

echo "Configured with:"
echo "  KEYCLOAK_URL: ${KEYCLOAK_URL}"
echo "  API_URL: ${API_URL}"

# Start nginx
exec nginx -c /etc/nginx/nginx.conf -g 'daemon off;'