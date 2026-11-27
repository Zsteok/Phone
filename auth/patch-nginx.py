import shutil, subprocess, sys, time

CONF = "/etc/nginx/sites-enabled/ttserd.duckdns.org"
src = open(CONF).read()
if "/auth-owner" in src:
    print("already patched")
    sys.exit(0)

blocks = """
\tlocation /api/ {
\t\tif ($request_method !~ ^(GET|HEAD|POST)$) { return 405; }
\t\tproxy_pass http://127.0.0.1:8791;
\t\tproxy_http_version 1.1;
\t\tproxy_set_header Host $host;
\t\tproxy_set_header X-Real-IP $remote_addr;
\t\tproxy_set_header Connection "";
\t\tlimit_req zone=ttserd_req burst=20 nodelay;
\t}

\tlocation = /auth-owner {
\t\tinternal;
\t\tproxy_pass http://127.0.0.1:8791;
\t\tproxy_http_version 1.1;
\t\tproxy_pass_request_body off;
\t\tproxy_set_header Content-Length "";
\t\tproxy_set_header Cookie $http_cookie;
\t\tproxy_set_header X-Real-IP $remote_addr;
\t}

\tlocation /keepnumber/ {
\t\tauth_request /auth-owner;
\t\terror_page 401 403 = @app_only;
\t\tlimit_req zone=ttserd_req burst=40 nodelay;
\t\ttry_files $uri $uri/ =404;
\t}

\tlocation @app_only {
\t\treturn 302 /app-only/;
\t}
"""
anchor = "\n\tlocation / {\n"
assert src.count(anchor) == 1, f"anchor count {src.count(anchor)}"
backup = "/home/adroot/nginx-backups/ttserd.bak-" + time.strftime("%Y%m%d-%H%M%S")
import os; os.makedirs("/home/adroot/nginx-backups", exist_ok=True); shutil.copy2(CONF, backup)
src = src.replace(anchor, "\n" + blocks + "\tlocation / {\n", 1)
open(CONF, "w").write(src)
r = subprocess.run(["nginx", "-t"], capture_output=True, text=True)
print(r.stdout, r.stderr)
if r.returncode != 0:
    shutil.copy2(backup, CONF)
    print("nginx -t FAILED, config restored from", backup)
    sys.exit(1)
subprocess.run(["systemctl", "reload", "nginx"], check=True)
print("NGINX_OK backup:", backup)
