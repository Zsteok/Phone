#!/bin/bash
# Run on the VPS with sudo: sudo bash ~/baohao-deploy/deploy.sh
set -e
TS=$(date +%Y%m%d-%H%M%S)
BK=/var/www/html/backup-$TS
mkdir -p "$BK"
cp /var/www/html/index.html /var/www/html/script.js "$BK"/
echo "backup: $BK"
mkdir -p /var/www/html/keepnumber
cp ~/baohao-deploy/baohao/index.html ~/baohao-deploy/baohao/baohao.css ~/baohao-deploy/baohao/core.js ~/baohao-deploy/baohao/app.js /var/www/html/keepnumber/
cp ~/baohao-deploy/ynpye.apk /var/www/html/downloads/ynpye.apk
rm -f /var/www/html/downloads/baohao.apk
# Old /baohao/ path now redirects to /keepnumber/
rm -rf /var/www/html/baohao
mkdir -p /var/www/html/baohao
cat > /var/www/html/baohao/index.html <<'STUB'
<!DOCTYPE html><html><head><meta charset="utf-8"><meta http-equiv="refresh" content="0; url=/keepnumber/"><link rel="canonical" href="/keepnumber/"><title>Ynpye</title><script>location.replace('/keepnumber/')</script></head><body><a href="/keepnumber/">/keepnumber/</a></body></html>
STUB
chmod 644 /var/www/html/baohao/index.html
mkdir -p /var/www/html/keepnumber/fonts
cp ~/baohao-deploy/baohao/fonts/inter.woff2 /var/www/html/keepnumber/fonts/
cp ~/baohao-deploy/index.html /var/www/html/index.html
cp ~/baohao-deploy/script.js /var/www/html/script.js
chmod 755 /var/www/html/keepnumber/fonts
chmod 644 /var/www/html/keepnumber/* /var/www/html/keepnumber/fonts/* /var/www/html/downloads/ynpye.apk /var/www/html/index.html /var/www/html/script.js
echo DEPLOY_OK
ls -la /var/www/html/keepnumber/ /var/www/html/downloads/ynpye.apk
