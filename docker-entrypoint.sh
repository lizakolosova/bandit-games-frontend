#!/bin/sh
set -e

echo "=== Starting entrypoint script ==="
echo "Environment variables:"
echo "KEYCLOAK_URL: ${KEYCLOAK_URL}"
echo "KEYCLOAK_REALM: ${KEYCLOAK_REALM}"
echo "KEYCLOAK_CLIENT_ID: ${KEYCLOAK_CLIENT_ID}"
echo "API_URL: ${API_URL}"

# Check if envsubst exists, if not use sed
if command -v envsubst > /dev/null 2>&1; then
    echo "Using envsubst to generate config.json"
    envsubst < /etc/nginx/config.template.json > /usr/share/nginx/html/config.json
else
    echo "envsubst not found, using sed"
    sed -e "s|\${KEYCLOAK_URL}|${KEYCLOAK_URL}|g" \
        -e "s|\${KEYCLOAK_REALM}|${KEYCLOAK_REALM}|g" \
        -e "s|\${KEYCLOAK_CLIENT_ID}|${KEYCLOAK_CLIENT_ID}|g" \
        -e "s|\${API_URL}|${API_URL}|g" \
        /etc/nginx/config.template.json > /usr/share/nginx/html/config.json
fi

echo "Generated config.json:"
cat /usr/share/nginx/html/config.json

# Start nginx
echo "Starting nginx..."
exec nginx -g 'daemon off;'