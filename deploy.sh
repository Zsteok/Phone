#!/bin/bash
# Run on the VPS with sudo: sudo bash ~/baohao-deploy/deploy.sh
set -e
TS=$(date +%Y%m%d-%H%M%S)
BK=/var/www/html/backup-$TS
mkdir -p "$BK"
cp /var/www/html/index.html /var/www/html/script.js "$BK"/
echo "backup: $BK"
mkdir -p /var/www/html/baohao
cp ~/baohao-deploy/baohao/index.html ~/baohao-deploy/baohao/baohao.css ~/baohao-deploy/baohao/core.js ~/baohao-deploy/baohao/app.js /var/www/html/baohao/
cp ~/baohao-deploy/baohao.apk /var/www/html/downloads/baohao.apk
cp ~/baohao-deploy/index.html /var/www/html/index.html
cp ~/baohao-deploy/script.js /var/www/html/script.js
chmod 644 /var/www/html/baohao/* /var/www/html/downloads/baohao.apk /var/www/html/index.html /var/www/html/script.js
echo DEPLOY_OK
ls -la /var/www/html/baohao/ /var/www/html/downloads/baohao.apk
