#!/bin/bash
set -e
STAGE=/home/adroot/baohao-deploy
TS=$(date +%Y%m%d-%H%M%S)
cp /opt/ttserd-auth/server.py /opt/ttserd-auth/server.py.$TS.bak
cp $STAGE/server.py /opt/ttserd-auth/server.py
grep -q '^OWNER_IP=' /opt/ttserd-auth/env || echo 'OWNER_IP=38.181.81.197' >> /opt/ttserd-auth/env
systemctl restart ttserd-auth
sleep 1
systemctl is-active ttserd-auth
/opt/ttserd-auth/venv/bin/python $STAGE/patch-nginx5.py
cp $STAGE/keepnumber-index.html /var/www/html/keepnumber/index.html
cp $STAGE/app.js /var/www/html/keepnumber/app.js
chmod 644 /var/www/html/keepnumber/index.html /var/www/html/keepnumber/app.js
echo OPEN_DEPLOY_OK
