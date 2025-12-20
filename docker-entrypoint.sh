#!/bin/sh
set -e

envsubst < /etc/nginx/config.template.json > /usr/share/nginx/html/config.json

echo "Generated config.json:"
cat /usr/share/nginx/html/config.json

exec nginx -c /etc/nginx/nginx.conf -g 'daemon off;'