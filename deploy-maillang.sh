#!/bin/bash
set -e
D=/home/adroot/baohao-deploy
# Backend: localized verification mail
cp "$D/server.py" /opt/ttserd-auth/server.py
systemctl restart ttserd-auth
# Shared auth modal + account page script
cp "$D/auth-modal.js" /var/www/html/auth-modal.js
chmod 644 /var/www/html/auth-modal.js
cp "$D/account.js" /var/www/html/account/account.js
chmod 644 /var/www/html/account/account.js
# Pages with bumped version refs
cp "$D/index-home.html" /var/www/html/index.html
chmod 644 /var/www/html/index.html
cp "$D/index-keep.html" /var/www/html/keepnumber/index.html
chmod 644 /var/www/html/keepnumber/index.html
cp "$D/index-apponly.html" /var/www/html/app-only/index.html
chmod 644 /var/www/html/app-only/index.html
cp "$D/index-account.html" /var/www/html/account/index.html
chmod 644 /var/www/html/account/index.html
sleep 1
systemctl is-active ttserd-auth
echo DEPLOY_OK
