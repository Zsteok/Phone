#!/bin/bash
set -e
mkdir -p /opt/ttserd-auth /var/lib/ttserd-accounts
cp /home/adroot/baohao-deploy/server.py /opt/ttserd-auth/server.py
cp /home/adroot/baohao-deploy/ttserd-auth.service /etc/systemd/system/ttserd-auth.service
printf 'OWNER_EMAIL=oullll700@outlook.com\nDATA_DIR=/var/lib/ttserd-accounts\nPORT=8791\n' > /opt/ttserd-auth/env
chmod 600 /opt/ttserd-auth/env
chown -R adroot:adroot /opt/ttserd-auth /var/lib/ttserd-accounts
systemctl daemon-reload
echo SETUP_OK
