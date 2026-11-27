#!/bin/bash
set -e
STAGE=/home/adroot/baohao-deploy
TS=$(date +%Y%m%d-%H%M%S)
mkdir -p /home/adroot/site-backups
cp /opt/ttserd-auth/server.py /opt/ttserd-auth/server.py.$TS.bak
cp /var/www/html/index.html /home/adroot/site-backups/index.html.$TS.bak
cp /var/www/html/keepnumber/index.html /home/adroot/site-backups/keepnumber-index.html.$TS.bak
cp $STAGE/server.py /opt/ttserd-auth/server.py
cp $STAGE/auth-modal.js /var/www/html/auth-modal.js
cp $STAGE/home-index.html /var/www/html/index.html
cp $STAGE/keepnumber-index.html /var/www/html/keepnumber/index.html
cp $STAGE/app-only-index.html /var/www/html/app-only/index.html
cp $STAGE/admin-index.html /var/www/html/101/index.html
cp $STAGE/account-index.html /var/www/html/account/index.html
cp $STAGE/account.js /var/www/html/account/account.js
chmod 644 /var/www/html/auth-modal.js /var/www/html/index.html \
  /var/www/html/keepnumber/index.html /var/www/html/app-only/index.html \
  /var/www/html/101/index.html /var/www/html/account/index.html \
  /var/www/html/account/account.js
systemctl restart ttserd-auth
sleep 1
systemctl is-active ttserd-auth
echo USERNAME_DEPLOY_OK
