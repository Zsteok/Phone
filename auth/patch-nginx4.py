import sys

path = sys.argv[1]
owner_ip = sys.argv[2]
src = open(path).read()
if "/api/admin/" in src:
    print("ALREADY_PATCHED")
    sys.exit(0)

allow = (
    "\t\tallow %s;\n"
    "\t\tallow 127.0.0.1;\n"
    "\t\tdeny all;\n" % owner_ip
)

# Restrict the two /101 locations inserted by patch-nginx3.
for loc in ("\tlocation /101/keepnumber/ {\n", "\tlocation /101/ {\n"):
    assert loc in src, "missing " + loc
    src = src.replace(loc, loc + allow, 1)

# More specific than location /api/: admin API is owner-IP only.
admin_loc = (
    "\tlocation /api/admin/ {\n"
    + allow +
    "\t\tif ($request_method !~ ^(GET|HEAD|POST)$) { return 405; }\n"
    "\t\tproxy_pass http://127.0.0.1:8791;\n"
    "\t\tproxy_http_version 1.1;\n"
    "\t\tproxy_set_header Host $host;\n"
    "\t\tproxy_set_header X-Real-IP $remote_addr;\n"
    "\t\tproxy_set_header Connection \"\";\n"
    "\t\tlimit_req zone=ttserd_req burst=20 nodelay;\n"
    "\t}\n"
    "\n"
)
anchor = "\tlocation /api/ {\n"
assert anchor in src, "api anchor not found"
src = src.replace(anchor, admin_loc + anchor, 1)

open(path, "w").write(src)
print("PATCHED")
