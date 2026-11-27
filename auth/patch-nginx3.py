import sys

path = sys.argv[1]
src = open(path).read()
if "/101/keepnumber/" in src:
    print("ALREADY_PATCHED")
    sys.exit(0)

block = (
    "\tlocation = /101 {\n"
    "\t\treturn 301 /101/;\n"
    "\t}\n"
    "\n"
    "\tlocation /101/keepnumber/ {\n"
    "\t\talias /var/www/html/keepnumber/;\n"
    "\t\tlimit_req zone=ttserd_req burst=40 nodelay;\n"
    "\t\ttry_files $uri $uri/ =404;\n"
    "\t}\n"
    "\n"
    "\tlocation /101/ {\n"
    "\t\tlimit_req zone=ttserd_req burst=40 nodelay;\n"
    "\t\ttry_files $uri $uri/ =404;\n"
    "\t}\n"
    "\n"
)

anchor = "\tlocation / {\n"
assert anchor in src, "anchor not found"
src = src.replace(anchor, block + anchor, 1)
open(path, "w").write(src)
print("PATCHED")
