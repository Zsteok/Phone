import os, shutil, subprocess, sys, time

CONF = "/etc/nginx/sites-enabled/ttserd.duckdns.org"
src = open(CONF).read()
old = """\tif ($request_method !~ ^(GET|HEAD)$) {
\t\treturn 405;
\t}
"""
new = """\tset $ttserd_method_ok 0;
\tif ($request_method ~ ^(GET|HEAD)$) { set $ttserd_method_ok 1; }
\tif ($uri ~ ^/api/) { set $ttserd_method_ok 1; }
\tif ($ttserd_method_ok = 0) { return 405; }
"""
if "$ttserd_method_ok" in src:
    print("already patched")
    sys.exit(0)
assert src.count(old) == 1, f"anchor count {src.count(old)}"
os.makedirs("/home/adroot/nginx-backups", exist_ok=True)
backup = "/home/adroot/nginx-backups/ttserd.bak-" + time.strftime("%Y%m%d-%H%M%S")
shutil.copy2(CONF, backup)
open(CONF, "w").write(src.replace(old, new, 1))
r = subprocess.run(["nginx", "-t"], capture_output=True, text=True)
print(r.stdout, r.stderr)
if r.returncode != 0:
    shutil.copy2(backup, CONF)
    print("nginx -t FAILED, restored", backup)
    sys.exit(1)
subprocess.run(["systemctl", "reload", "nginx"], check=True)
print("NGINX2_OK backup:", backup)
