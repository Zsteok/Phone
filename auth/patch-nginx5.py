import shutil, subprocess, sys, time, os

CONF = "/etc/nginx/sites-enabled/ttserd.duckdns.org"
src = open(CONF).read()
if "keepnumber-open" in src:
    print("already patched")
    sys.exit(0)

# 1) Open the keep-number page: drop the owner-only auth_request gate.
old_gate = "\t\tauth_request /auth-owner;\n\t\terror_page 401 403 = @app_only;\n"
assert src.count(old_gate) == 1, f"gate block count {src.count(old_gate)}"
src = src.replace(
    old_gate, "\t\t# keepnumber-open: viewing is public; editing is gated client-side via /api/access\n", 1)

# 2) /app-only/: never serve a stale cached copy (its texts are localized
# client-side from the site's saved language).
anchor = "\n\tlocation / {\n"
assert src.count(anchor) == 1, f"anchor count {src.count(anchor)}"
app_only = """
\tlocation /app-only/ {
\t\tadd_header Cache-Control "no-cache";
\t\ttry_files $uri $uri/ =404;
\t}
"""
src = src.replace(anchor, "\n" + app_only + "\tlocation / {\n", 1)

backup = "/home/adroot/nginx-backups/ttserd.bak-" + time.strftime("%Y%m%d-%H%M%S")
os.makedirs("/home/adroot/nginx-backups", exist_ok=True)
shutil.copy2(CONF, backup)
open(CONF, "w").write(src)
r = subprocess.run(["nginx", "-t"], capture_output=True, text=True)
print(r.stdout, r.stderr)
if r.returncode != 0:
    shutil.copy2(backup, CONF)
    print("nginx -t FAILED, config restored from", backup)
    sys.exit(1)
subprocess.run(["systemctl", "reload", "nginx"], check=True)
print("NGINX5_OK backup:", backup)
