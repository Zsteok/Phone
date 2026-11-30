#!/bin/bash
set -e
D=/home/adroot/baohao-deploy
cp "$D/baohao.css" /var/www/html/keepnumber/baohao.css; chmod 644 /var/www/html/keepnumber/baohao.css
cp "$D/index-keep.html" /var/www/html/keepnumber/index.html; chmod 644 /var/www/html/keepnumber/index.html
cp "$D/styles.css" /var/www/html/styles.css; chmod 644 /var/www/html/styles.css
cp "$D/index-home.html" /var/www/html/index.html; chmod 644 /var/www/html/index.html
cp "$D/ynpye.apk" /var/www/html/downloads/ynpye.apk; chmod 644 /var/www/html/downloads/ynpye.apk
echo DEPLOY_OK
