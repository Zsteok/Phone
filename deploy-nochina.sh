#!/bin/bash
set -e
D=/home/adroot/baohao-deploy
cp "$D/server.py" /opt/ttserd-auth/server.py
systemctl restart ttserd-auth
cp "$D/auth-modal.js" /var/www/html/auth-modal.js; chmod 644 /var/www/html/auth-modal.js
cp "$D/account.js" /var/www/html/account/account.js; chmod 644 /var/www/html/account/account.js
cp "$D/index-account.html" /var/www/html/account/index.html; chmod 644 /var/www/html/account/index.html
cp "$D/index-keep.html" /var/www/html/keepnumber/index.html; chmod 644 /var/www/html/keepnumber/index.html
cp "$D/app.js" /var/www/html/keepnumber/app.js; chmod 644 /var/www/html/keepnumber/app.js
cp "$D/index-home.html" /var/www/html/index.html; chmod 644 /var/www/html/index.html
cp "$D/index-apponly.html" /var/www/html/app-only/index.html; chmod 644 /var/www/html/app-only/index.html
sleep 1
systemctl is-active ttserd-auth
echo DEPLOY_OK
