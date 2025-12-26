#!/bin/sh
set -e

# Create config.json from template at container startup
envsubst < /etc/nginx/config.template.json > /usr/share/nginx/html/config.template.json

echo "Generated config.json:"
cat /usr/share/nginx/html/config.template.json

exec nginx -c /etc/nginx/nginx.conf -g 'daemon off;'