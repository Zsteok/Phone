#!/bin/bash
set -e
STAGE=/home/adroot/baohao-deploy
TS=$(date +%Y%m%d-%H%M%S)
mkdir -p /home/adroot/nginx-backups
cp /etc/nginx/sites-enabled/ttserd.duckdns.org /home/adroot/nginx-backups/ttserd.duckdns.org.$TS.bak
cp /opt/ttserd-auth/server.py /opt/ttserd-auth/server.py.$TS.bak
python3 $STAGE/patch-nginx3.py /etc/nginx/sites-enabled/ttserd.duckdns.org
mkdir -p /var/www/html/101
cp $STAGE/admin-index.html /var/www/html/101/index.html
chmod 755 /var/www/html/101
chmod 644 /var/www/html/101/index.html
cp $STAGE/server.py /opt/ttserd-auth/server.py
nginx -t
systemctl reload nginx
systemctl restart ttserd-auth
sleep 1
systemctl is-active ttserd-auth
echo DEPLOY_OK
