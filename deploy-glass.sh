#!/bin/bash
set -e
STAGE=/home/adroot/baohao-deploy
cp $STAGE/account.css /var/www/html/account/account.css
cp $STAGE/account-index.html /var/www/html/account/index.html
cp $STAGE/app-only-index.html /var/www/html/app-only/index.html
chmod 644 /var/www/html/account/account.css /var/www/html/account/index.html \
  /var/www/html/app-only/index.html
echo GLASS_DEPLOY_OK
