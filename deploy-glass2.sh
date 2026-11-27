#!/bin/bash
set -e
STAGE=/home/adroot/baohao-deploy
cp $STAGE/auth-modal.js /var/www/html/auth-modal.js
cp $STAGE/home-index.html /var/www/html/index.html
cp $STAGE/keepnumber-index.html /var/www/html/keepnumber/index.html
cp $STAGE/app-only-index.html /var/www/html/app-only/index.html
cp $STAGE/account.css /var/www/html/account/account.css
cp $STAGE/account-index.html /var/www/html/account/index.html
chmod 644 /var/www/html/auth-modal.js /var/www/html/index.html \
  /var/www/html/keepnumber/index.html /var/www/html/app-only/index.html \
  /var/www/html/account/account.css /var/www/html/account/index.html
echo GLASS2_DEPLOY_OK
